import { query } from "./_generated/server";
import { v } from "convex/values";

export const getVideoFeed = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const videos = await ctx.db
      .query("videos")
      .withIndex("by_views")
      .order("desc")
      .take(args.limit || 20);

    return Promise.all(
      videos.map(async (video) => {
        const contractor = await ctx.db.get(video.contractorId);
        return {
          ...video,
          videoUrl: await ctx.storage.getUrl(video.videoUrl),
          thumbnailUrl: video.thumbnailUrl
            ? await ctx.storage.getUrl(video.thumbnailUrl)
            : null,
          contractor: contractor ? {
            ...contractor,
            profileImageUrl: contractor.profileImage
              ? await ctx.storage.getUrl(contractor.profileImage)
              : null,
          } : null,
        };
      })
    );
  },
});

export const getVideosByContractor = query({
  args: { contractorId: v.id("contractors") },
  handler: async (ctx, args) => {
    const videos = await ctx.db
      .query("videos")
      .withIndex("by_contractor", (q) => q.eq("contractorId", args.contractorId))
      .collect();

    return Promise.all(
      videos.map(async (video) => ({
        ...video,
        videoUrl: await ctx.storage.getUrl(video.videoUrl),
        thumbnailUrl: video.thumbnailUrl
          ? await ctx.storage.getUrl(video.thumbnailUrl)
          : null,
      }))
    );
  },
});

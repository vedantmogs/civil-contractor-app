import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const getCurrentUser = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;

    const userProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (!userProfile) return null;

    return {
      ...userProfile,
      profileImageUrl: userProfile.profileImage
        ? await ctx.storage.getUrl(userProfile.profileImage)
        : null,
    };
  },
});

export const createUserProfile = mutation({
  args: {
    fullName: v.string(),
    phoneNumber: v.string(),
    city: v.string(),
    state: v.string(),
    pincode: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const existingProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (existingProfile) {
      throw new Error("Profile already exists");
    }

    return await ctx.db.insert("userProfiles", {
      userId,
      fullName: args.fullName,
      phoneNumber: args.phoneNumber,
      location: {
        city: args.city,
        state: args.state,
        pincode: args.pincode,
      },
      isContractor: false,
    });
  },
});

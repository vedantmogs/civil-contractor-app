import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getContractorsByTrade = query({
  args: { trade: v.string(), limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const contractors = await ctx.db
      .query("contractors")
      .withIndex("by_trade", (q) => q.eq("trade", args.trade))
      .order("desc")
      .take(args.limit || 20);

    return Promise.all(
      contractors.map(async (contractor) => ({
        ...contractor,
        profileImageUrl: contractor.profileImage
          ? await ctx.storage.getUrl(contractor.profileImage)
          : null,
      }))
    );
  },
});

export const searchContractors = query({
  args: { 
    query: v.string(),
    city: v.optional(v.string()),
    trade: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let contractors = await ctx.db.query("contractors").collect();

    // Filter by city if provided
    if (args.city) {
      contractors = contractors.filter(c => 
        c.location.city.toLowerCase().includes(args.city!.toLowerCase())
      );
    }

    // Filter by trade if provided
    if (args.trade) {
      contractors = contractors.filter(c => 
        c.trade.toLowerCase().includes(args.trade!.toLowerCase())
      );
    }

    // Filter by search query
    if (args.query) {
      contractors = contractors.filter(c => 
        c.businessName.toLowerCase().includes(args.query.toLowerCase()) ||
        c.description.toLowerCase().includes(args.query.toLowerCase()) ||
        c.trade.toLowerCase().includes(args.query.toLowerCase())
      );
    }

    // Sort by rating
    contractors.sort((a, b) => b.rating - a.rating);

    return Promise.all(
      contractors.slice(0, 20).map(async (contractor) => ({
        ...contractor,
        profileImageUrl: contractor.profileImage
          ? await ctx.storage.getUrl(contractor.profileImage)
          : null,
      }))
    );
  },
});

export const getContractorById = query({
  args: { contractorId: v.id("contractors") },
  handler: async (ctx, args) => {
    const contractor = await ctx.db.get(args.contractorId);
    if (!contractor) return null;

    return {
      ...contractor,
      profileImageUrl: contractor.profileImage
        ? await ctx.storage.getUrl(contractor.profileImage)
        : null,
    };
  },
});

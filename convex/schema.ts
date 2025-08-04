import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  contractors: defineTable({
    userId: v.id("users"),
    businessName: v.string(),
    trade: v.string(), // "painter", "tile_installer", "furniture_maker", etc.
    description: v.string(),
    location: v.object({
      city: v.string(),
      state: v.string(),
      pincode: v.string(),
      coordinates: v.optional(v.object({
        lat: v.number(),
        lng: v.number(),
      })),
    }),
    rating: v.number(),
    reviewCount: v.number(),
    phoneNumber: v.string(),
    profileImage: v.optional(v.id("_storage")),
    isVerified: v.boolean(),
    priceRange: v.string(), // "₹500-1000", "₹1000-2000", etc.
  })
    .index("by_trade", ["trade"])
    .index("by_location", ["location.city", "location.state"])
    .index("by_rating", ["rating"]),

  videos: defineTable({
    contractorId: v.id("contractors"),
    title: v.string(),
    description: v.string(),
    videoUrl: v.id("_storage"),
    thumbnailUrl: v.optional(v.id("_storage")),
    duration: v.number(), // in seconds
    views: v.number(),
    likes: v.number(),
    tags: v.array(v.string()),
  })
    .index("by_contractor", ["contractorId"])
    .index("by_views", ["views"]),

  chats: defineTable({
    userId: v.id("users"),
    contractorId: v.id("contractors"),
    lastMessage: v.string(),
    lastMessageTime: v.number(),
    unreadCount: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_contractor", ["contractorId"]),

  messages: defineTable({
    chatId: v.id("chats"),
    senderId: v.id("users"),
    content: v.string(),
    messageType: v.union(v.literal("text"), v.literal("image"), v.literal("location")),
    isRead: v.boolean(),
  })
    .index("by_chat", ["chatId"]),

  userProfiles: defineTable({
    userId: v.id("users"),
    fullName: v.string(),
    phoneNumber: v.string(),
    location: v.object({
      city: v.string(),
      state: v.string(),
      pincode: v.string(),
    }),
    profileImage: v.optional(v.id("_storage")),
    isContractor: v.boolean(),
  })
    .index("by_user", ["userId"]),

  bookings: defineTable({
    userId: v.id("users"),
    contractorId: v.id("contractors"),
    serviceType: v.string(),
    description: v.string(),
    scheduledDate: v.number(),
    status: v.union(
      v.literal("pending"),
      v.literal("confirmed"),
      v.literal("in_progress"),
      v.literal("completed"),
      v.literal("cancelled")
    ),
    estimatedCost: v.number(),
    actualCost: v.optional(v.number()),
  })
    .index("by_user", ["userId"])
    .index("by_contractor", ["contractorId"])
    .index("by_status", ["status"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});

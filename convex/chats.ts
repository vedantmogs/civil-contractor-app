import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const getUserChats = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];

    const chats = await ctx.db
      .query("chats")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .order("desc")
      .collect();

    return Promise.all(
      chats.map(async (chat) => {
        const contractor = await ctx.db.get(chat.contractorId);
        return {
          ...chat,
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

export const getChatMessages = query({
  args: { chatId: v.id("chats") },
  handler: async (ctx, args) => {
    const messages = await ctx.db
      .query("messages")
      .withIndex("by_chat", (q) => q.eq("chatId", args.chatId))
      .order("asc")
      .collect();

    return messages;
  },
});

export const sendMessage = mutation({
  args: {
    contractorId: v.id("contractors"),
    content: v.string(),
    messageType: v.union(v.literal("text"), v.literal("image"), v.literal("location")),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    // Find or create chat
    let chat = await ctx.db
      .query("chats")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .filter((q) => q.eq(q.field("contractorId"), args.contractorId))
      .first();

    if (!chat) {
      const chatId = await ctx.db.insert("chats", {
        userId,
        contractorId: args.contractorId,
        lastMessage: args.content,
        lastMessageTime: Date.now(),
        unreadCount: 0,
      });
      chat = await ctx.db.get(chatId);
    } else {
      await ctx.db.patch(chat._id, {
        lastMessage: args.content,
        lastMessageTime: Date.now(),
      });
    }

    // Add message
    await ctx.db.insert("messages", {
      chatId: chat!._id,
      senderId: userId,
      content: args.content,
      messageType: args.messageType,
      isRead: false,
    });

    return chat!._id;
  },
});

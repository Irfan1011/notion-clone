import { v } from "convex/values";

import { mutation, query } from "./_generated/server";
import { Id } from "./_generated/dataModel";

export const create = mutation({
  args: { title: v.string(), parentDocument: v.optional(v.id("documents")) },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity) throw new Error("Unauthenticated");

    const userId = identity.subject;
    const res = await ctx.db.insert("documents", {
      title: args.title,
      userId: userId,
      parentDocument: args.parentDocument,
      isArchived: false,
      isPublished: false,
    });

    return res;
  },
});

export const get = query({
  args: { parentId: v.optional(v.id("documents")) },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity) throw new Error("Unauthenticated");

    const userId = identity.subject;

    const res = await ctx.db
      .query("documents")
      .withIndex("by_user_parent", (q) =>
        q.eq("userId", userId).eq("parentDocument", args.parentId),
      )
      .filter((f) => f.eq(f.field("isArchived"), false))
      .order("desc")
      .collect();

    return res;
  },
});

export const archived = mutation({
  args: { id: v.id("documents") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity) throw new Error("Unauthenticated");

    const userId = identity.subject;

    const recursive = async (documentId: Id<"documents">) => {
      if (documentId === undefined) return;

      const children = await ctx.db
        .query("documents")
        .withIndex("by_user_parent", (q) =>
          q.eq("userId", userId).eq("parentDocument", documentId),
        )
        .collect();

      for (const child of children) {
        await ctx.db.patch("documents", child._id, { isArchived: true });

        await recursive(child._id);
      }
    };

    const document = await ctx.db.patch("documents", args.id, {
      isArchived: true,
    });

    await recursive(args.id);

    return document;
  },
});

export const getTrash = query({
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity) throw new Error("Unauthenticated");

    const userId = identity.subject;

    const documents = await ctx.db
      .query("documents")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .filter((q) => q.eq(q.field("isArchived"), true))
      .order("desc")
      .collect();

    return documents;
  },
});

export const restore = mutation({
  args: { id: v.id("documents") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity) throw new Error("Unauthenticated");

    const userId = identity.subject;

    const existingDocument = await ctx.db.get("documents", args.id);

    if (!existingDocument) throw new Error("Document Not Found");

    if (existingDocument.userId !== userId) throw new Error("Unauthorized");

    const recursive = async (documentId: Id<"documents">) => {
      if (documentId === undefined) return;

      const children = await ctx.db
        .query("documents")
        .withIndex("by_user_parent", (q) =>
          q.eq("userId", userId).eq("parentDocument", documentId),
        )
        .collect();

      for (const child of children) {
        await ctx.db.patch("documents", child._id, {
          isArchived: false,
          parentDocument: undefined,
        });

        await recursive(child._id);
      }
    };

    const document = await ctx.db.patch("documents", args.id, {
      isArchived: false,
      parentDocument: undefined,
    });

    await recursive(args.id);

    return document;
  },
});

export const remove = mutation({
  args: { id: v.id("documents") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity) throw new Error("Unauthenticated");

    const userId = identity.subject;

    const existingDocument = await ctx.db.get("documents", args.id);

    if (!existingDocument) throw new Error("Document Not Found");

    if (existingDocument.userId !== userId) throw new Error("Unauthorized");

    const document = await ctx.db.delete("documents", args.id);

    return document;
  },
});

export const getSearch = query({
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity) throw new Error("Unauthenticated");

    const userId = identity.subject;

    const documents = await ctx.db
      .query("documents")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .filter((q) => q.eq(q.field("isArchived"), false))
      .order("desc")
      .collect();

    return documents;
  },
});

export const getById = query({
  args: { documentId: v.id("documents") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();

    const document = await ctx.db.get(args.documentId);

    if (!document) throw new Error("Document Not Found");

    if (document.isPublished && !document.isArchived) return document;

    if (!identity) throw new Error("Unauthenticated");

    const userId = identity.subject;

    if (document.userId !== userId) throw new Error("Unauthorized");

    return document;
  },
});

export const update = mutation({
  args: {
    documentId: v.id("documents"),
    title: v.optional(v.string()),
    content: v.optional(v.string()),
    coverImage: v.optional(v.string()),
    icon: v.optional(v.string()),
    isPublished: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity) throw new Error("Unauthenticated");

    const userId = identity.subject;

    const existingDocument = await ctx.db.get(args.documentId);

    if (!existingDocument) throw new Error("Document Not Found");

    const { documentId, ...rest } = args;

    if (existingDocument.userId !== userId) throw new Error("Unauthorized");

    const document = await ctx.db.patch(args.documentId, {
      ...rest,
    });

    return document;
  },
});

import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  documents: defineTable({
    title: v.string(),
    content: v.optional(v.string()),
    userId: v.string(),
    coverImage: v.optional(v.string()),
    icon: v.optional(v.string()),
    parentDocument: v.optional(v.id("documents")),
    isPublished: v.boolean(),
    isArchived: v.boolean(),
  })
    .index("by_user", ["userId"])
    .index("by_user_parent", ["userId", "parentDocument"]),
});

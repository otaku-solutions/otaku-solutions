import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

/**
 * Convex Schema for Otaku Solutions
 * Migrated from Prisma/PostgreSQL
 *
 * Key differences from Prisma:
 * - References use v.id("tableName") instead of @relation
 * - Timestamps are numbers (milliseconds) not DateTime
 * - Files use v.id("_storage") for Convex file storage
 * - Optional fields use v.optional()
 */

export default defineSchema({
  // ============================================
  // Auth.js Required Tables
  // ============================================

  /**
   * User accounts - Core user identity
   * Maps to Prisma User model
   */
  users: defineTable({
    name: v.optional(v.string()),
    email: v.optional(v.string()),
    emailVerified: v.optional(v.number()), // Timestamp in ms
    image: v.optional(v.string()),
    role: v.string(), // "user" | "admin"
    password: v.optional(v.string()), // Hashed password (for admin users)
    createdAt: v.number(), // Timestamp in ms
    lastLoginAt: v.optional(v.number()), // Timestamp in ms
  })
    .index("by_email", ["email"]),

  /**
   * OAuth accounts linked to users
   * Maps to Prisma Account model
   */
  accounts: defineTable({
    userId: v.id("users"),
    type: v.string(),
    provider: v.string(),
    providerAccountId: v.string(),
    refresh_token: v.optional(v.string()),
    access_token: v.optional(v.string()),
    expires_at: v.optional(v.number()),
    token_type: v.optional(v.string()),
    scope: v.optional(v.string()),
    id_token: v.optional(v.string()),
    session_state: v.optional(v.string()),
  })
    .index("by_user", ["userId"])
    .index("by_provider_account", ["provider", "providerAccountId"]),

  /**
   * Database sessions (Auth.js fallback from JWT)
   * Maps to Prisma Session model
   */
  sessions: defineTable({
    sessionToken: v.string(),
    userId: v.id("users"),
    expires: v.number(), // Timestamp in ms
  })
    .index("by_session_token", ["sessionToken"])
    .index("by_user", ["userId"]),

  /**
   * Email verification tokens
   * Maps to Prisma VerificationToken model
   */
  verificationTokens: defineTable({
    identifier: v.string(),
    token: v.string(),
    expires: v.number(), // Timestamp in ms
  })
    .index("by_token", ["token"])
    .index("by_identifier_token", ["identifier", "token"]),

  // ============================================
  // Playground Tables (Lead Magnet)
  // ============================================

  /**
   * Playground sessions - 15-minute demo sessions
   * Maps to Prisma PlaygroundSession model
   */
  playgroundSessions: defineTable({
    userId: v.id("users"),
    startedAt: v.number(), // Timestamp in ms
    endedAt: v.optional(v.number()), // Timestamp in ms
    expiresAt: v.number(), // Timestamp in ms
    provider: v.string(), // OAuth provider used (google)
    mcpServers: v.array(v.string()), // MCP servers connected
    llmProvider: v.string(), // "openai" | "anthropic" | "google"
    messageCount: v.number(),
    toolCallCount: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_expires", ["expiresAt"])
    .index("by_user_active", ["userId", "endedAt"]),

  /**
   * Conversation checkpoints for restore functionality
   * Maps to Prisma PlaygroundCheckpoint model
   */
  playgroundCheckpoints: defineTable({
    sessionId: v.id("playgroundSessions"),
    title: v.string(),
    messageIndex: v.number(),
    messageCount: v.number(),
    provider: v.string(),
    isAutoSaved: v.boolean(),
    createdAt: v.number(), // Timestamp in ms
  })
    .index("by_session", ["sessionId"]),

  /**
   * Chat messages within playground sessions
   * Maps to Prisma PlaygroundMessage model
   */
  playgroundMessages: defineTable({
    sessionId: v.id("playgroundSessions"),
    role: v.string(), // "user" | "assistant" | "system"
    content: v.string(),
    toolsUsed: v.optional(v.any()), // Array of tool calls (JSON)
    createdAt: v.number(), // Timestamp in ms
  })
    .index("by_session", ["sessionId"])
    .index("by_session_created", ["sessionId", "createdAt"]),

  /**
   * File attachments for playground messages
   * Maps to Prisma PlaygroundAttachment model
   * NOTE: Files stored in Convex storage, not inline
   */
  playgroundAttachments: defineTable({
    messageId: v.optional(v.id("playgroundMessages")),
    sessionId: v.id("playgroundSessions"),
    filename: v.string(), // Original filename
    mimeType: v.string(), // MIME type (e.g., "image/png")
    size: v.number(), // File size in bytes
    storageId: v.id("_storage"), // Reference to Convex file storage
    sendToAI: v.boolean(), // Whether to include in AI context
    createdAt: v.number(), // Timestamp in ms
  })
    .index("by_session", ["sessionId"])
    .index("by_message", ["messageId"]),

  /**
   * Analytics tracking for playground usage
   * Maps to Prisma PlaygroundAnalytics model
   */
  playgroundAnalytics: defineTable({
    sessionId: v.string(), // String ID for flexibility
    userId: v.string(), // String ID for flexibility
    event: v.string(), // "session_start", "session_end", "message", etc.
    metadata: v.optional(v.any()), // JSON metadata
    createdAt: v.number(), // Timestamp in ms
  })
    .index("by_user", ["userId"])
    .index("by_event", ["event"])
    .index("by_created", ["createdAt"]),

  // ============================================
  // Tool Confirmation Tables
  // ============================================

  /**
   * User preferences for tool auto-approval
   * Maps to Prisma ToolConfirmationPreference model
   */
  toolConfirmationPreferences: defineTable({
    userId: v.string(),
    toolName: v.optional(v.string()), // Specific tool name
    category: v.optional(v.string()), // Tool category
    decision: v.string(), // "always_approve" | "always_deny"
    createdAt: v.number(), // Timestamp in ms
    updatedAt: v.number(), // Timestamp in ms
  })
    .index("by_user", ["userId"])
    .index("by_user_tool", ["userId", "toolName"]),

  /**
   * Individual tool confirmation events for analytics
   * Maps to Prisma ToolConfirmationEvent model
   */
  toolConfirmationEvents: defineTable({
    sessionId: v.string(),
    userId: v.string(),
    toolName: v.string(),
    args: v.optional(v.any()), // JSON args
    decision: v.string(), // "approved" | "denied" | "always_approve" | "always_deny"
    responseTime: v.optional(v.number()), // milliseconds
    createdAt: v.number(), // Timestamp in ms
  })
    .index("by_user", ["userId"])
    .index("by_session", ["sessionId"]),

  // ============================================
  // Mastra Integration Tables
  // ============================================

  /**
   * Mastra conversation threads
   * Replaces mastra_threads from PostgreSQL
   */
  mastraThreads: defineTable({
    resourceId: v.optional(v.string()),
    title: v.optional(v.string()),
    metadata: v.optional(v.any()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_resource", ["resourceId"]),

  /**
   * Mastra messages with vector embeddings
   * Replaces mastra_messages from PostgreSQL
   */
  mastraMessages: defineTable({
    threadId: v.id("mastraThreads"),
    role: v.string(),
    content: v.string(),
    embedding: v.optional(v.array(v.float64())), // Vector for semantic search
    metadata: v.optional(v.any()),
    createdAt: v.number(),
  })
    .index("by_thread", ["threadId"])
    .index("by_thread_created", ["threadId", "createdAt"]),
  // Vector index will be added when Mastra integration is implemented:
  // .vectorIndex("by_embedding", { vectorField: "embedding", dimensions: 1536 })

  /**
   * Mastra resources storage
   * Replaces mastra_resources from PostgreSQL
   */
  mastraResources: defineTable({
    type: v.string(),
    data: v.any(),
    metadata: v.optional(v.any()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_type", ["type"]),

  // ============================================
  // Tutorial Engagement Tables
  // ============================================

  /**
   * Individual votes on tutorials (anonymous)
   * Uses visitorId from localStorage for deduplication
   */
  tutorialVotes: defineTable({
    slug: v.string(), // Tutorial slug
    visitorId: v.string(), // Anonymous visitor ID from localStorage
    voteType: v.string(), // "like" | "dislike"
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_slug", ["slug"])
    .index("by_visitor", ["visitorId"])
    .index("by_slug_visitor", ["slug", "visitorId"]),

  /**
   * Aggregated metrics for tutorials
   * Updated via Convex mutations when votes change
   */
  tutorialMetrics: defineTable({
    slug: v.string(), // Tutorial slug (unique)
    likes: v.number(),
    dislikes: v.number(),
  })
    .index("by_slug", ["slug"]),

  // ============================================
  // Ideas Tables (Feature Requests)
  // ============================================

  /**
   * Ideas submitted by visitors
   * "Want us to build something?" feature
   */
  ideas: defineTable({
    title: v.string(),
    description: v.string(),
    category: v.string(), // "automation", "ai-agent", "integration", "data-pipeline", "other"
    email: v.string(), // Contact email
    visitorId: v.string(), // From localStorage
    status: v.string(), // "pending" | "approved" | "rejected" | "implemented"
    createdAt: v.number(),
  })
    .index("by_status", ["status"])
    .index("by_created", ["createdAt"]),

  /**
   * Votes on ideas (mirrors tutorialVotes pattern)
   * Anonymous voting using visitorId
   */
  ideaVotes: defineTable({
    ideaId: v.id("ideas"),
    visitorId: v.string(),
    voteType: v.string(), // "like" | "dislike"
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_idea", ["ideaId"])
    .index("by_visitor", ["visitorId"])
    .index("by_idea_visitor", ["ideaId", "visitorId"]),

  /**
   * Aggregated metrics for ideas
   * Updated via Convex mutations when votes change
   */
  ideaMetrics: defineTable({
    ideaId: v.id("ideas"),
    likes: v.number(),
    dislikes: v.number(),
  })
    .index("by_idea", ["ideaId"]),

  // ============================================
  // Testimonial Tables
  // ============================================

  /**
   * Email invites sent to users to provide a testimonial
   * Uses unique token for public submission page access
   */
  testimonialInvites: defineTable({
    email: v.string(),
    name: v.optional(v.string()), // Recipient name (if known)
    token: v.string(), // Unique nanoid token for URL
    status: v.string(), // "pending" | "opened" | "completed" | "expired"
    sentAt: v.number(), // Timestamp when email was sent
    openedAt: v.optional(v.number()), // Timestamp when link was clicked
    completedAt: v.optional(v.number()), // Timestamp when submission received
    expiresAt: v.number(), // Token expiration (30 days from sent)
    sentBy: v.string(), // Admin user ID who sent invite
    notes: v.optional(v.string()), // Admin notes about this invite
  })
    .index("by_token", ["token"])
    .index("by_email", ["email"])
    .index("by_status", ["status"]),

  /**
   * Submitted testimonials (video or text)
   * Linked to mode system for homepage filtering
   */
  testimonials: defineTable({
    inviteId: v.optional(v.id("testimonialInvites")), // Link to invite (null for manual)
    name: v.string(), // Submitter name
    email: v.string(), // Submitter email
    role: v.string(), // Job title / company
    quote: v.optional(v.string()), // Text testimonial content
    rating: v.number(), // 1-5 star rating
    modes: v.array(v.string()), // ["educate", "consult", "build"]
    videoStorageId: v.optional(v.id("_storage")), // Video file in Convex storage
    videoMimeType: v.optional(v.string()), // Video MIME type
    videoDuration: v.optional(v.number()), // Video duration in seconds
    status: v.string(), // "pending" | "approved" | "rejected"
    featured: v.boolean(), // Show on homepage
    reviewedBy: v.optional(v.string()), // Admin who reviewed
    reviewedAt: v.optional(v.number()), // Review timestamp
    submittedAt: v.number(), // Submission timestamp
  })
    .index("by_status", ["status"])
    .index("by_featured", ["featured"])
    .index("by_invite", ["inviteId"]),
});

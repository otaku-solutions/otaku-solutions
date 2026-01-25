import { PostgresStore, PgVector } from "@mastra/pg";
import { Memory } from "@mastra/memory";
import { createGateway } from "@ai-sdk/gateway";

// Create gateway with explicit API key configuration
const gateway = createGateway({
  apiKey: process.env.AI_GATEWAY_API_KEY || "",
});

// Singleton instances
let postgresStore: PostgresStore | null = null;
let pgVector: PgVector | null = null;
let memory: Memory | null = null;
let initPromise: Promise<void> | null = null;

/**
 * Get the database connection string
 */
function getConnectionString(): string {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL environment variable is required for Mastra storage");
  }
  return connectionString;
}

/**
 * Get or create the PostgresStore singleton
 * Uses the same DATABASE_URL as Prisma but creates Mastra-specific tables:
 * - mastra_threads
 * - mastra_messages
 * - mastra_resources
 * - etc.
 */
export function getPostgresStore(): PostgresStore {
  if (!postgresStore) {
    postgresStore = new PostgresStore({
      id: "mastra-playground",
      connectionString: getConnectionString(),
    });
  }
  return postgresStore;
}

/**
 * Get or create the PgVector singleton for semantic search
 * Uses pgvector extension for vector similarity search
 */
export function getPgVector(): PgVector {
  if (!pgVector) {
    pgVector = new PgVector({
      id: "mastra-playground-vector",
      connectionString: getConnectionString(),
    });
  }
  return pgVector;
}

/**
 * Get or create the Memory singleton with PostgresStore backend
 *
 * Features:
 * - lastMessages: 20 recent messages for context
 * - workingMemory: enabled for persistent agent state
 * - semanticRecall: enabled via Vercel AI Gateway + PgVector
 */
export function getMemory(): Memory {
  if (!memory) {
    const store = getPostgresStore();
    const vector = getPgVector();

    // Use OpenAI embeddings through Vercel AI Gateway
    const embedder = gateway("openai/text-embedding-3-small");

    memory = new Memory({
      storage: store,
      vector,
      embedder,
      options: {
        // Keep last 20 messages in context
        lastMessages: 20,
        // Semantic recall - find relevant past messages
        semanticRecall: {
          topK: 3, // Return top 3 semantically similar messages
          messageRange: { before: 2, after: 1 }, // Include context around matches
        },
        // Working memory for persistent agent state across sessions
        workingMemory: { enabled: true },
      },
    });
  }
  return memory;
}

/**
 * Initialize the Mastra storage (creates tables if they don't exist)
 * Safe to call multiple times - will only initialize once
 *
 * Note: Your PostgreSQL database needs the pgvector extension for semantic search:
 * CREATE EXTENSION IF NOT EXISTS vector;
 */
export async function initializeMastraStorage(): Promise<void> {
  if (initPromise) {
    return initPromise;
  }

  initPromise = (async () => {
    const store = getPostgresStore();
    await store.init();
    console.log("Mastra PostgresStore initialized - tables created/verified");

    // Note: PgVector will create its index on first use
    // The pgvector extension must be enabled in your database
  })();

  return initPromise;
}

/**
 * Cleanup Mastra storage connections
 */
export async function closeMastraStorage(): Promise<void> {
  if (postgresStore) {
    await postgresStore.close();
    postgresStore = null;
    pgVector = null;
    memory = null;
    initPromise = null;
    console.log("Mastra PostgresStore connections closed");
  }
}

// Export types and classes
export { PostgresStore, PgVector, Memory };

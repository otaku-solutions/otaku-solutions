import { nanoid } from "nanoid";

/**
 * Represents a conversation in the chat system
 */
export interface Conversation {
  id: string;
  title: string;
  userId: string;
  sessionId: string;
  lastMessage: string;
  category: "today" | "yesterday" | "7days" | "older";
  messageCount: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * In-memory storage for conversations
 * Key: userId, Value: array of conversations
 */
const conversationsMap = new Map<string, Conversation[]>();

/**
 * Categorizes a date into time-based categories
 * @param date - The date to categorize
 * @returns Category string: 'today', 'yesterday', '7days', or 'older'
 */
export function categorizeDate(
  date: Date
): "today" | "yesterday" | "7days" | "older" {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "today";
  if (diffDays === 1) return "yesterday";
  if (diffDays <= 7) return "7days";
  return "older";
}

/**
 * Retrieves all conversations for a specific user
 * @param userId - The user's unique identifier
 * @returns Array of conversations sorted by updatedAt (most recent first)
 */
export function getUserConversations(userId: string): Conversation[] {
  const conversations = conversationsMap.get(userId) || [];

  // Re-categorize all conversations based on current date
  const updatedConversations = conversations.map((conv) => ({
    ...conv,
    category: categorizeDate(conv.updatedAt),
  }));

  // Sort by updatedAt descending (most recent first)
  return updatedConversations.sort(
    (a, b) => b.updatedAt.getTime() - a.updatedAt.getTime()
  );
}

/**
 * Retrieves a single conversation by ID
 * @param id - The conversation's unique identifier
 * @returns The conversation if found, undefined otherwise
 */
export function getConversation(id: string): Conversation | undefined {
  const allConversations = Array.from(conversationsMap.values());
  for (const conversations of allConversations) {
    const conversation = conversations.find((conv) => conv.id === id);
    if (conversation) {
      return {
        ...conversation,
        category: categorizeDate(conversation.updatedAt),
      };
    }
  }
  return undefined;
}

/**
 * Creates a new conversation for a user
 * @param userId - The user's unique identifier
 * @param data - Partial conversation data (title, sessionId, etc.)
 * @returns The newly created conversation
 */
export function createConversation(
  userId: string,
  data: Partial<Conversation>
): Conversation {
  const now = new Date();
  const conversation: Conversation = {
    id: nanoid(),
    title: data.title || "New Conversation",
    userId,
    sessionId: data.sessionId || "",
    lastMessage: data.lastMessage || "",
    category: categorizeDate(now),
    messageCount: data.messageCount || 0,
    createdAt: data.createdAt || now,
    updatedAt: data.updatedAt || now,
  };

  const userConversations = conversationsMap.get(userId) || [];
  conversationsMap.set(userId, [...userConversations, conversation]);

  return conversation;
}

/**
 * Updates an existing conversation
 * @param id - The conversation's unique identifier
 * @param data - Partial conversation data to update
 * @returns The updated conversation if found, undefined otherwise
 */
export function updateConversation(
  id: string,
  data: Partial<Conversation>
): Conversation | undefined {
  const allEntries = Array.from(conversationsMap.entries());
  for (const [userId, conversations] of allEntries) {
    const index = conversations.findIndex((conv) => conv.id === id);
    if (index !== -1) {
      const conversation = conversations[index];
      const updatedConversation: Conversation = {
        ...conversation,
        ...data,
        id: conversation.id, // Prevent ID from being changed
        userId: conversation.userId, // Prevent userId from being changed
        updatedAt: new Date(),
        category: categorizeDate(data.updatedAt || new Date()),
      };

      conversations[index] = updatedConversation;
      conversationsMap.set(userId, conversations);

      return updatedConversation;
    }
  }
  return undefined;
}

/**
 * Deletes a conversation by ID
 * @param id - The conversation's unique identifier
 * @returns true if deleted successfully, false if not found
 */
export function deleteConversation(id: string): boolean {
  const allEntries = Array.from(conversationsMap.entries());
  for (const [userId, conversations] of allEntries) {
    const index = conversations.findIndex((conv) => conv.id === id);
    if (index !== -1) {
      conversations.splice(index, 1);
      conversationsMap.set(userId, conversations);
      return true;
    }
  }
  return false;
}

/**
 * Clears all conversations for a specific user (utility for testing)
 * @param userId - The user's unique identifier
 */
export function clearUserConversations(userId: string): void {
  conversationsMap.delete(userId);
}

/**
 * Clears all conversations from storage (utility for testing)
 */
export function clearAllConversations(): void {
  conversationsMap.clear();
}

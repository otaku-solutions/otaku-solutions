"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  Plus,
  Search,
  MoreVertical,
  Pencil,
  Trash,
  MessageSquare,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

/**
 * Conversation interface matching the conversation-storage.ts structure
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
 * Props for the ChatSidebar component
 */
export interface ChatSidebarProps {
  userId: string;
  activeConversationId?: string;
  onConversationSelect: (conversationId: string) => void;
  onNewChat: () => void;
  isMobile?: boolean;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/**
 * Groups conversations by their time-based category
 */
const groupConversationsByCategory = (conversations: Conversation[]) => {
  const groups: Record<
    string,
    { title: string; conversations: Conversation[] }
  > = {
    today: { title: "Today", conversations: [] },
    yesterday: { title: "Yesterday", conversations: [] },
    "7days": { title: "Last 7 Days", conversations: [] },
    older: { title: "Older", conversations: [] },
  };

  conversations.forEach((conv) => {
    groups[conv.category].conversations.push(conv);
  });

  return Object.entries(groups)
    .filter(([_, group]) => group.conversations.length > 0)
    .map(([key, group]) => ({ key, ...group }));
};

/**
 * Main sidebar content component
 */
const SidebarContent: React.FC<
  Omit<ChatSidebarProps, "isMobile" | "isOpen" | "onOpenChange">
> = ({
  userId,
  activeConversationId,
  onConversationSelect,
  onNewChat,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [filteredConversations, setFilteredConversations] = useState<
    Conversation[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Rename dialog state
  const [renameDialogOpen, setRenameDialogOpen] = useState(false);
  const [renameConversationId, setRenameConversationId] = useState<
    string | null
  >(null);
  const [renameValue, setRenameValue] = useState("");

  // Delete confirmation dialog state
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteConversationId, setDeleteConversationId] = useState<
    string | null
  >(null);

  /**
   * Fetches conversations from the API
   */
  const fetchConversations = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        `/api/playground/conversations?userId=${userId}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch conversations");
      }

      const data = await response.json();

      // Convert date strings back to Date objects
      const conversationsWithDates = data.conversations.map((conv: Omit<Conversation, 'createdAt' | 'updatedAt'> & { createdAt: string; updatedAt: string }) => ({
        ...conv,
        createdAt: new Date(conv.createdAt),
        updatedAt: new Date(conv.updatedAt),
      }));

      setConversations(conversationsWithDates);
      setFilteredConversations(conversationsWithDates);
    } catch (err) {
      console.error("Error fetching conversations:", err);
      setError("Failed to load conversations");
    } finally {
      setLoading(false);
    }
  };

  /**
   * Initial fetch on mount
   */
  useEffect(() => {
    fetchConversations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  /**
   * Filter conversations based on search query
   */
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredConversations(conversations);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = conversations.filter(
      (conv) =>
        conv.title.toLowerCase().includes(query) ||
        conv.lastMessage.toLowerCase().includes(query)
    );
    setFilteredConversations(filtered);
  }, [searchQuery, conversations]);

  /**
   * Opens the rename dialog for a conversation
   */
  const handleRenameClick = (conversationId: string, currentTitle: string) => {
    setRenameConversationId(conversationId);
    setRenameValue(currentTitle);
    setRenameDialogOpen(true);
  };

  /**
   * Submits the rename request to the API
   */
  const handleRenameSubmit = async () => {
    if (!renameConversationId || !renameValue.trim()) return;

    try {
      const response = await fetch(
        `/api/playground/conversations/${renameConversationId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ title: renameValue.trim() }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to rename conversation");
      }

      // Refresh conversations
      await fetchConversations();

      // Close dialog
      setRenameDialogOpen(false);
      setRenameConversationId(null);
      setRenameValue("");
    } catch (err) {
      console.error("Error renaming conversation:", err);
      alert("Failed to rename conversation. Please try again.");
    }
  };

  /**
   * Opens the delete confirmation dialog
   */
  const handleDeleteClick = (conversationId: string) => {
    setDeleteConversationId(conversationId);
    setDeleteDialogOpen(true);
  };

  /**
   * Submits the delete request to the API
   */
  const handleDeleteSubmit = async () => {
    if (!deleteConversationId) return;

    try {
      const response = await fetch(
        `/api/playground/conversations/${deleteConversationId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete conversation");
      }

      // Refresh conversations
      await fetchConversations();

      // If the deleted conversation was active, trigger new chat
      if (deleteConversationId === activeConversationId) {
        onNewChat();
      }

      // Close dialog
      setDeleteDialogOpen(false);
      setDeleteConversationId(null);
    } catch (err) {
      console.error("Error deleting conversation:", err);
      alert("Failed to delete conversation. Please try again.");
    }
  };

  const conversationGroups = groupConversationsByCategory(filteredConversations);

  return (
    <>
      <div className="flex h-full flex-col bg-surface">
        {/* Search Input */}
        <div className="border-b border-border/50 px-4 py-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search conversations..."
              className="pl-9 text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Conversation List */}
        <div className="flex-1 overflow-y-auto p-4">
          {loading && (
            <div className="flex items-center justify-center py-8">
              <div className="text-sm text-muted-foreground">
                Loading conversations...
              </div>
            </div>
          )}

          {error && (
            <div className="flex items-center justify-center py-8">
              <div className="text-sm text-red-500">{error}</div>
            </div>
          )}

          {!loading && !error && filteredConversations.length === 0 && (
            <div className="flex flex-col items-center justify-center py-8">
              <MessageSquare className="mb-2 h-8 w-8 text-muted-foreground" />
              <div className="text-sm text-muted-foreground">
                {searchQuery
                  ? "No conversations found"
                  : "No conversations yet"}
              </div>
              {!searchQuery && (
                <Button
                  variant="link"
                  size="sm"
                  className="mt-2"
                  onClick={onNewChat}
                >
                  Start your first chat
                </Button>
              )}
            </div>
          )}

          {!loading && !error && conversationGroups.length > 0 && (
            <div className="space-y-6">
              {conversationGroups.map((group) => (
                <div key={group.key}>
                  <h3 className="mb-3 text-xs font-medium text-muted-foreground">
                    {group.title}
                  </h3>
                  <div className="space-y-1">
                    {group.conversations.map((conversation) => (
                      <div
                        key={conversation.id}
                        className="group flex items-center gap-1"
                      >
                        <button
                          onClick={() => onConversationSelect(conversation.id)}
                          className={cn(
                            "flex min-w-0 flex-1 flex-col items-start gap-1 rounded-lg p-3 text-left transition-colors",
                            "hover:bg-muted/50",
                            activeConversationId === conversation.id &&
                              "bg-primary/10 border border-primary/20"
                          )}
                        >
                          <div className="flex w-full items-center justify-between gap-2">
                            <span
                              className="truncate text-sm font-medium"
                              title={conversation.title}
                            >
                              {conversation.title}
                            </span>
                            {conversation.messageCount > 0 && (
                              <span className="flex-shrink-0 rounded-full bg-primary/20 px-2 py-0.5 text-xs font-medium text-primary">
                                {conversation.messageCount}
                              </span>
                            )}
                          </div>
                          {conversation.lastMessage && (
                            <span className="line-clamp-1 w-full text-xs text-muted-foreground">
                              {conversation.lastMessage}
                            </span>
                          )}
                        </button>

                        {/* Context Menu - Fixed: larger touch target */}
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-9 w-9 flex-shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                              aria-label="Conversation options"
                            >
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() =>
                                handleRenameClick(
                                  conversation.id,
                                  conversation.title
                                )
                              }
                            >
                              <Pencil className="mr-2 h-4 w-4" />
                              Rename
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-destructive focus:text-destructive"
                              onClick={() => handleDeleteClick(conversation.id)}
                            >
                              <Trash className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer with New Chat button */}
        <div className="border-t border-border/50 p-4">
          <Button className="w-full" onClick={onNewChat}>
            <Plus className="h-4 w-4" />
            New Chat
          </Button>
        </div>
      </div>

      {/* Rename Dialog */}
      <Dialog open={renameDialogOpen} onOpenChange={setRenameDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rename Conversation</DialogTitle>
            <DialogDescription>
              Enter a new title for this conversation.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="rename-input">Title</Label>
              <Input
                id="rename-input"
                value={renameValue}
                onChange={(e) => setRenameValue(e.target.value)}
                placeholder="Enter conversation title"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleRenameSubmit();
                  }
                }}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setRenameDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleRenameSubmit} disabled={!renameValue.trim()}>
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Conversation</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this conversation? This action
              cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteSubmit}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

/**
 * Main ChatSidebar component with responsive mobile/desktop support
 */
export function ChatSidebar(props: ChatSidebarProps) {
  const { isMobile, isOpen, onOpenChange } = props;

  // Desktop: Fixed sidebar with rounded floating design
  if (!isMobile) {
    return (
      <div className="hidden md:block md:w-72 h-full relative">
        <div className="absolute inset-3 right-0 rounded-2xl border border-border/50 bg-surface overflow-hidden">
          <SidebarContent {...props} />
        </div>
      </div>
    );
  }

  // Mobile: Sheet overlay
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-72 p-0 bg-surface">
        <SidebarContent {...props} />
      </SheetContent>
    </Sheet>
  );
}

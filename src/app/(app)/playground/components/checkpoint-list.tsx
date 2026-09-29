"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Checkpoint,
  CheckpointIcon,
  CheckpointContent,
  CheckpointTitle,
  CheckpointMeta,
  CheckpointTimestamp,
  CheckpointMessageCount,
  CheckpointActions,
  CheckpointRestoreButton,
} from "@/components/ai-elements/checkpoint";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  ChevronDown,
  ChevronRight,
  Trash2,
  Bookmark,
  History,
} from "lucide-react";
import type { LLMProvider } from "./llm-selector";

export interface ConversationCheckpoint {
  id: string;
  title: string;
  date: Date;
  messageCount: number;
  messageIndex: number;
  provider: LLMProvider;
  isAutoSaved: boolean;
}

interface CheckpointListProps {
  checkpoints: ConversationCheckpoint[];
  onRestore: (checkpointId: string) => void;
  onDelete: (checkpointId: string) => void;
  className?: string;
}

export function CheckpointList({
  checkpoints,
  onRestore,
  onDelete,
  className,
}: CheckpointListProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await onDelete(id);
    } finally {
      setDeletingId(null);
    }
  };

  if (checkpoints.length === 0) {
    return null;
  }

  const manualCheckpoints = checkpoints.filter((cp) => !cp.isAutoSaved);
  const autoCheckpoints = checkpoints.filter((cp) => cp.isAutoSaved);

  return (
    <Collapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      className={cn("w-full", className)}
    >
      <CollapsibleTrigger asChild>
        <Button
          variant="ghost"
          className="w-full flex items-center justify-between gap-2 px-4 py-3 h-auto text-left hover:bg-muted/50"
        >
          <div className="flex items-center gap-2">
            <History className="size-4 text-muted-foreground" />
            <span className="font-medium text-sm">Checkpoints</span>
            <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
              {checkpoints.length}
            </span>
          </div>
          {isOpen ? (
            <ChevronDown className="size-4 text-muted-foreground" />
          ) : (
            <ChevronRight className="size-4 text-muted-foreground" />
          )}
        </Button>
      </CollapsibleTrigger>

      <CollapsibleContent className="px-2 pb-2 space-y-2">
        {/* Manual Checkpoints */}
        {manualCheckpoints.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 px-2 pt-2">
              <Bookmark className="size-3 text-primary" />
              <span className="text-xs font-medium text-muted-foreground">
                Saved Checkpoints
              </span>
            </div>
            {manualCheckpoints.map((checkpoint) => (
              <CheckpointItem
                key={checkpoint.id}
                checkpoint={checkpoint}
                onRestore={onRestore}
                onDelete={handleDelete}
                isDeleting={deletingId === checkpoint.id}
              />
            ))}
          </div>
        )}

        {/* Auto Checkpoints */}
        {autoCheckpoints.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 px-2 pt-2">
              <History className="size-3 text-muted-foreground" />
              <span className="text-xs font-medium text-muted-foreground">
                Auto-saved
              </span>
            </div>
            {autoCheckpoints.map((checkpoint) => (
              <CheckpointItem
                key={checkpoint.id}
                checkpoint={checkpoint}
                onRestore={onRestore}
                onDelete={handleDelete}
                isDeleting={deletingId === checkpoint.id}
                isAuto
              />
            ))}
          </div>
        )}
      </CollapsibleContent>
    </Collapsible>
  );
}

interface CheckpointItemProps {
  checkpoint: ConversationCheckpoint;
  onRestore: (id: string) => void;
  onDelete: (id: string) => void;
  isDeleting?: boolean;
  isAuto?: boolean;
}

function CheckpointItem({
  checkpoint,
  onRestore,
  onDelete,
  isDeleting,
  isAuto,
}: CheckpointItemProps) {
  return (
    <Checkpoint className={cn(isAuto && "opacity-75")}>
      <CheckpointIcon />
      <CheckpointContent>
        <CheckpointTitle>{checkpoint.title}</CheckpointTitle>
        <CheckpointMeta>
          <CheckpointTimestamp date={checkpoint.date} />
          <span className="text-muted-foreground">|</span>
          <CheckpointMessageCount count={checkpoint.messageCount} />
        </CheckpointMeta>
      </CheckpointContent>
      <CheckpointActions>
        <CheckpointRestoreButton onRestore={() => onRestore(checkpoint.id)} />
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
          onClick={() => onDelete(checkpoint.id)}
          disabled={isDeleting}
          aria-label="Delete checkpoint"
        >
          <Trash2 className="size-3.5" />
        </Button>
      </CheckpointActions>
    </Checkpoint>
  );
}

export default CheckpointList;

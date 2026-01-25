"use client";

import { useState } from "react";
import { Lightbulb, Loader2, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useVisitorId } from "@/hooks/useVisitorId";

const CATEGORIES = [
  { value: "automation", label: "Automation Workflow" },
  { value: "ai-agent", label: "AI Agent" },
  { value: "integration", label: "Integration" },
  { value: "data-pipeline", label: "Data Pipeline" },
  { value: "other", label: "Other" },
];

interface IdeaDialogProps {
  trigger?: React.ReactNode;
}

export function IdeaDialog({ trigger }: IdeaDialogProps) {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [email, setEmail] = useState("");

  const visitorId = useVisitorId();
  const createIdea = useMutation(api.ideas.create);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setCategory("");
    setEmail("");
    setError(null);
    setIsSubmitted(false);
  };

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
    if (!newOpen) {
      // Reset after close animation
      setTimeout(resetForm, 200);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!title.trim()) {
      setError("Please enter a title for your idea");
      return;
    }
    if (!description.trim()) {
      setError("Please describe your idea");
      return;
    }
    if (!category) {
      setError("Please select a category");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }
    if (!visitorId) {
      setError("Unable to submit. Please try again.");
      return;
    }

    setIsSubmitting(true);

    try {
      await createIdea({
        title: title.trim(),
        description: description.trim(),
        category,
        email: email.trim(),
        visitorId,
      });

      setIsSubmitted(true);
    } catch (err) {
      setError("Failed to submit idea. Please try again.");
      console.error("Failed to submit idea:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {trigger || (
          <Button
            variant="outline"
            className="gap-2 bg-muted text-foreground border-border hover:bg-zinc-800 hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-200"
          >
            <Lightbulb
              className="w-4 h-4"
              style={{
                animation: 'pulse-glow 2s ease-in-out infinite'
              }}
            />
            Want us to build something?
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        {isSubmitted ? (
          // Success state
          <div className="py-8 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-500/10 flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-emerald-500" />
            </div>
            <DialogTitle className="text-xl mb-2">
              Thanks for your idea!
            </DialogTitle>
            <DialogDescription className="mb-6">
              We&apos;ll review your submission and get back to you if we decide
              to build it. You can also vote on other ideas in the community.
            </DialogDescription>
            <Button onClick={() => handleOpenChange(false)}>Close</Button>
          </div>
        ) : (
          // Form state
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-primary" />
                Share Your Idea
              </DialogTitle>
              <DialogDescription>
                Tell us what you&apos;d like us to build. The best ideas get
                implemented!
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4 py-4">
              {error && (
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium text-text-primary">
                  Title <span className="text-red-400">*</span>
                </label>
                <Input
                  placeholder="e.g., Slack to Notion Integration"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  disabled={isSubmitting}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-text-primary">
                  Description <span className="text-red-400">*</span>
                </label>
                <Textarea
                  placeholder="Describe what you'd like us to build and how it would help you..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  disabled={isSubmitting}
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-text-primary">
                  Category <span className="text-red-400">*</span>
                </label>
                <Select
                  value={category}
                  onValueChange={setCategory}
                  disabled={isSubmitting}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-text-primary">
                  Email <span className="text-red-400">*</span>
                </label>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubmitting}
                />
                <p className="text-xs text-text-muted">
                  We&apos;ll notify you if we build your idea
                </p>
              </div>

              <DialogFooter className="pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleOpenChange(false)}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Idea"
                  )}
                </Button>
              </DialogFooter>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

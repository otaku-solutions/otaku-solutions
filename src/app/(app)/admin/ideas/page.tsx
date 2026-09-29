"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import {
  Lightbulb,
  Clock,
  CheckCircle,
  XCircle,
  Trash2,
  Eye,
  ThumbsUp,
  ThumbsDown,
  Rocket,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { AdminGuard } from "../components/admin-guard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { api } from "../../../../../convex/_generated/api";
import type { Id } from "../../../../../convex/_generated/dataModel";

const CATEGORY_LABELS: Record<string, string> = {
  automation: "Automation Workflow",
  "ai-agent": "AI Agent",
  integration: "Integration",
  "data-pipeline": "Data Pipeline",
  other: "Other",
};

const CATEGORY_COLORS: Record<string, string> = {
  automation: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  "ai-agent": "bg-purple-500/10 text-purple-400 border-purple-500/20",
  integration: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "data-pipeline": "bg-orange-500/10 text-orange-400 border-orange-500/20",
  other: "bg-neutral-500/10 text-neutral-300 border-neutral-500/20",
};

interface Idea {
  _id: Id<"ideas">;
  title: string;
  description: string;
  category: string;
  email: string;
  status: string;
  likes: number;
  dislikes: number;
  createdAt: number;
}

export default function IdeasPage() {
  const [previewDialogOpen, setPreviewDialogOpen] = useState(false);
  const [selectedIdea, setSelectedIdea] = useState<Idea | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  // Queries
  const stats = useQuery(api.ideas.getStats);
  const ideas = useQuery(api.ideas.listAll, {
    status: statusFilter === "all" ? undefined : statusFilter,
    category: categoryFilter === "all" ? undefined : categoryFilter,
  });

  // Mutations
  const updateStatus = useMutation(api.ideas.updateStatus);
  const deleteIdea = useMutation(api.ideas.deleteIdea);

  const handleApprove = async (id: Id<"ideas">) => {
    await updateStatus({ id, status: "approved" });
  };

  const handleReject = async (id: Id<"ideas">) => {
    await updateStatus({ id, status: "rejected" });
  };

  const handleImplement = async (idea: Idea) => {
    // Update status in database
    await updateStatus({ id: idea._id, status: "implemented" });

    // Send notification email to creator
    try {
      const response = await fetch("/api/admin/ideas/implemented", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: idea.email,
          ideaTitle: idea.title,
        }),
      });

      if (!response.ok) {
        console.error("Failed to send notification email");
      }
    } catch (error) {
      console.error("Error sending notification:", error);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <Badge variant="secondary" className="gap-1">
            <Clock className="h-3 w-3" /> Pending
          </Badge>
        );
      case "approved":
        return (
          <Badge variant="default" className="gap-1 bg-green-600">
            <CheckCircle className="h-3 w-3" /> Approved
          </Badge>
        );
      case "rejected":
        return (
          <Badge variant="destructive" className="gap-1">
            <XCircle className="h-3 w-3" /> Rejected
          </Badge>
        );
      case "implemented":
        return (
          <Badge variant="default" className="gap-1 bg-purple-600">
            <Rocket className="h-3 w-3" /> Implemented
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <AdminGuard>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold">Community Ideas</h1>
          <p className="text-muted-foreground">
            Manage feature ideas submitted by the community
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid auto-rows-min gap-4 md:grid-cols-4">
          <Card className="p-6 py-6 gap-0">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Lightbulb className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats?.total ?? 0}</p>
                <p className="text-sm text-muted-foreground">Total Ideas</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 py-6 gap-0">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-500/10">
                <Clock className="h-6 w-6 text-yellow-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats?.pending ?? 0}</p>
                <p className="text-sm text-muted-foreground">Pending Review</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 py-6 gap-0">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-500/10">
                <CheckCircle className="h-6 w-6 text-green-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats?.approved ?? 0}</p>
                <p className="text-sm text-muted-foreground">Approved</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 py-6 gap-0">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-500/10">
                <Rocket className="h-6 w-6 text-purple-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats?.implemented ?? 0}</p>
                <p className="text-sm text-muted-foreground">Implemented</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex gap-4">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
              <SelectItem value="implemented">Implemented</SelectItem>
            </SelectContent>
          </Select>

          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="automation">Automation Workflow</SelectItem>
              <SelectItem value="ai-agent">AI Agent</SelectItem>
              <SelectItem value="integration">Integration</SelectItem>
              <SelectItem value="data-pipeline">Data Pipeline</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Ideas Table */}
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Votes</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ideas?.map((idea) => (
                <TableRow key={idea._id}>
                  <TableCell>
                    <div className="font-medium max-w-[200px] truncate">
                      {idea.title}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={CATEGORY_COLORS[idea.category] || ""}
                    >
                      {CATEGORY_LABELS[idea.category] || idea.category}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {idea.email}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="flex items-center gap-1 text-emerald-500">
                        <ThumbsUp className="h-3.5 w-3.5" /> {idea.likes}
                      </span>
                      <span className="flex items-center gap-1 text-red-500">
                        <ThumbsDown className="h-3.5 w-3.5" /> {idea.dislikes}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(idea.status)}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(idea.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setSelectedIdea(idea);
                          setPreviewDialogOpen(true);
                        }}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      {idea.status === "pending" && (
                        <>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleApprove(idea._id)}
                            title="Approve"
                          >
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleReject(idea._id)}
                            title="Reject"
                          >
                            <XCircle className="h-4 w-4 text-red-500" />
                          </Button>
                        </>
                      )}
                      {idea.status === "approved" && (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleImplement(idea)}
                          title="Mark as Implemented"
                        >
                          <Rocket className="h-4 w-4 text-purple-500" />
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteIdea({ id: idea._id })}
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {!ideas?.length && (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="text-center text-muted-foreground py-8"
                  >
                    No ideas found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Preview Dialog */}
      <Dialog open={previewDialogOpen} onOpenChange={setPreviewDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Idea Details</DialogTitle>
            <DialogDescription>
              Review the submitted idea details
            </DialogDescription>
          </DialogHeader>
          {selectedIdea && (
            <div className="space-y-4">
              {/* Title */}
              <div>
                <p className="text-sm text-muted-foreground mb-1">Title</p>
                <p className="font-medium text-lg">{selectedIdea.title}</p>
              </div>

              {/* Description */}
              <div>
                <p className="text-sm text-muted-foreground mb-1">Description</p>
                <div className="bg-muted rounded-lg p-4">
                  <p className="whitespace-pre-wrap">{selectedIdea.description}</p>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Category</p>
                  <Badge
                    variant="outline"
                    className={CATEGORY_COLORS[selectedIdea.category] || ""}
                  >
                    {CATEGORY_LABELS[selectedIdea.category] || selectedIdea.category}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Contact Email</p>
                  <p className="font-medium">{selectedIdea.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Votes</p>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-emerald-500">
                      <ThumbsUp className="h-4 w-4" /> {selectedIdea.likes}
                    </span>
                    <span className="flex items-center gap-1 text-red-500">
                      <ThumbsDown className="h-4 w-4" /> {selectedIdea.dislikes}
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  {getStatusBadge(selectedIdea.status)}
                </div>
              </div>

              {/* Actions */}
              <DialogFooter>
                {selectedIdea.status === "pending" && (
                  <>
                    <Button
                      onClick={() => {
                        handleApprove(selectedIdea._id);
                        setPreviewDialogOpen(false);
                      }}
                      className="gap-2"
                    >
                      <CheckCircle className="h-4 w-4" />
                      Approve
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={() => {
                        handleReject(selectedIdea._id);
                        setPreviewDialogOpen(false);
                      }}
                      className="gap-2"
                    >
                      <XCircle className="h-4 w-4" />
                      Reject
                    </Button>
                  </>
                )}
                {selectedIdea.status === "approved" && (
                  <Button
                    onClick={() => {
                      handleImplement(selectedIdea);
                      setPreviewDialogOpen(false);
                    }}
                    className="gap-2 bg-purple-600 hover:bg-purple-700"
                  >
                    <Rocket className="h-4 w-4" />
                    Mark as Implemented
                  </Button>
                )}
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AdminGuard>
  );
}

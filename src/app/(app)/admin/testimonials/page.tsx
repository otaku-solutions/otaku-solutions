"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { nanoid } from "nanoid";
import {
  MessageSquare,
  Send,
  Star,
  Video,
  FileText,
  Copy,
  Trash2,
  Eye,
  Mail,
  Plus,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AdminGuard } from "../components/admin-guard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { api } from "../../../../../convex/_generated/api";
import type { Id } from "../../../../../convex/_generated/dataModel";
import { MODE_LABELS } from "./constants";
import {
  getStatusBadge,
  StatsGrid,
  SendInviteDialog,
  PreviewDialog,
  CreateDialog,
  type CreateTestimonialData,
} from "./components";

export default function TestimonialsPage() {
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
  const [previewDialogOpen, setPreviewDialogOpen] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [selectedTestimonial, setSelectedTestimonial] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [modeFilter, setModeFilter] = useState<string>("all");

  // Queries
  const testimonialStats = useQuery(api.testimonials.getStats);
  const inviteStats = useQuery(api.testimonialInvites.getStats);
  const testimonials = useQuery(api.testimonials.listAll, {
    status: statusFilter === "all" ? undefined : statusFilter,
    mode: modeFilter === "all" ? undefined : modeFilter,
  });
  const invites = useQuery(api.testimonialInvites.listAll, {});
  const selectedTestimonialData = useQuery(
    api.testimonials.getById,
    selectedTestimonial
      ? { id: selectedTestimonial as Id<"testimonials"> }
      : "skip"
  );

  // Mutations
  const createInvite = useMutation(api.testimonialInvites.create);
  const deleteInvite = useMutation(api.testimonialInvites.deleteInvite);
  const updateStatus = useMutation(api.testimonials.updateStatus);
  const toggleFeatured = useMutation(api.testimonials.toggleFeatured);
  const deleteTestimonial = useMutation(api.testimonials.deleteTestimonial);
  const createFromAdmin = useMutation(api.testimonials.createFromAdmin);
  const generateUploadUrl = useMutation(api.testimonials.generateUploadUrl);

  // Handlers
  const handleSendInvite = async (email: string, name: string, notes: string) => {
    const token = nanoid(21);

    // Create invite in database
    await createInvite({
      email,
      name: name || undefined,
      token,
      sentBy: "admin",
      notes: notes || undefined,
    });

    // Send email via API
    const res = await fetch("/api/admin/testimonials/invites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, name, token }),
    });

    if (!res.ok) {
      throw new Error("Failed to send email");
    }
  };

  const copyInviteLink = (token: string) => {
    const url = `${window.location.origin}/testimonial/${token}`;
    navigator.clipboard.writeText(url);
  };

  const handleCreateTestimonial = async (data: CreateTestimonialData) => {
    let videoStorageId: Id<"_storage"> | undefined;
    let videoMimeType: string | undefined;
    let videoDuration: number | undefined;

    // Upload video if present
    if (data.videoFile) {
      const uploadUrl = await generateUploadUrl();
      const uploadRes = await fetch(uploadUrl, {
        method: "POST",
        headers: { "Content-Type": data.videoFile.type },
        body: data.videoFile,
      });
      if (!uploadRes.ok) {
        throw new Error("Failed to upload video");
      }
      const { storageId } = await uploadRes.json();
      videoStorageId = storageId;
      videoMimeType = data.videoFile.type;

      // Get video duration
      const video = document.createElement("video");
      video.preload = "metadata";
      await new Promise<void>((resolve) => {
        video.onloadedmetadata = () => {
          videoDuration = Math.round(video.duration);
          resolve();
        };
        video.src = URL.createObjectURL(data.videoFile!);
      });
    }

    await createFromAdmin({
      name: data.name,
      email: data.email,
      role: data.role,
      quote: data.quote,
      rating: data.rating,
      modes: data.modes,
      videoStorageId,
      videoMimeType,
      videoDuration,
      status: data.status,
      featured: data.featured,
    });
  };

  const handleApprove = async (id: string) => {
    await updateStatus({ id: id as Id<"testimonials">, status: "approved", reviewedBy: "admin" });
  };

  const handleReject = async (id: string) => {
    await updateStatus({ id: id as Id<"testimonials">, status: "rejected", reviewedBy: "admin" });
  };

  return (
    <AdminGuard>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Testimonials</h1>
            <p className="text-muted-foreground">
              Manage testimonial invites and submissions
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <StatsGrid testimonialStats={testimonialStats} inviteStats={inviteStats} />

        {/* Tabs */}
        <Tabs defaultValue="testimonials" className="space-y-4">
          <TabsList>
            <TabsTrigger value="testimonials" className="gap-2">
              <MessageSquare className="h-4 w-4" />
              Testimonials
            </TabsTrigger>
            <TabsTrigger value="invites" className="gap-2">
              <Send className="h-4 w-4" />
              Invites
            </TabsTrigger>
          </TabsList>

          {/* Testimonials Tab */}
          <TabsContent value="testimonials" className="space-y-4">
            {/* Filters and Create Button */}
            <div className="flex items-center justify-between">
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
                  </SelectContent>
                </Select>

                <Select value={modeFilter} onValueChange={setModeFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Mode" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Modes</SelectItem>
                    <SelectItem value="educate">Education</SelectItem>
                    <SelectItem value="consult">Consulting</SelectItem>
                    <SelectItem value="build">Development</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={() => setCreateDialogOpen(true)} className="gap-2">
                <Plus className="h-4 w-4" />
                Create Testimonial
              </Button>
            </div>

            {/* Testimonials Table */}
            <div className="rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Modes</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Featured</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {testimonials?.map((t) => (
                    <TableRow key={t._id}>
                      <TableCell>
                        <div className="font-medium">{t.name}</div>
                        <div className="text-xs text-muted-foreground">{t.role}</div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {t.modes.map((mode) => (
                            <Badge key={mode} variant="outline" className="text-xs">
                              {MODE_LABELS[mode] || mode}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        {t.videoStorageId ? (
                          <div className="flex items-center gap-1 text-blue-500">
                            <Video className="h-4 w-4" /> Video
                          </div>
                        ) : (
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <FileText className="h-4 w-4" /> Text
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                          {t.rating}
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(t.status)}</TableCell>
                      <TableCell>
                        <Button
                          variant={t.featured ? "default" : "outline"}
                          size="sm"
                          onClick={() => toggleFeatured({ id: t._id as Id<"testimonials"> })}
                        >
                          {t.featured ? "Featured" : "Feature"}
                        </Button>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(t.submittedAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              setSelectedTestimonial(t._id);
                              setPreviewDialogOpen(true);
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          {t.status !== "approved" && (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleApprove(t._id)}
                            >
                              <CheckCircle className="h-4 w-4 text-green-500" />
                            </Button>
                          )}
                          {t.status !== "rejected" && (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleReject(t._id)}
                            >
                              <XCircle className="h-4 w-4 text-red-500" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => deleteTestimonial({ id: t._id as Id<"testimonials"> })}
                          >
                            <Trash2 className="h-4 w-4 text-muted-foreground" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                  {!testimonials?.length && (
                    <TableRow>
                      <TableCell colSpan={8} className="text-center text-muted-foreground py-8">
                        No testimonials found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* Invites Tab */}
          <TabsContent value="invites" className="space-y-4">
            <div className="flex justify-end">
              <Button onClick={() => setInviteDialogOpen(true)} className="gap-2">
                <Mail className="h-4 w-4" />
                Send Invite
              </Button>
            </div>

            {/* Invites Table */}
            <div className="rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Email</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Sent</TableHead>
                    <TableHead>Expires</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invites?.map((invite) => (
                    <TableRow key={invite._id}>
                      <TableCell className="font-medium">{invite.email}</TableCell>
                      <TableCell>{invite.name || "-"}</TableCell>
                      <TableCell>{getStatusBadge(invite.status)}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(invite.sentAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(invite.expiresAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => copyInviteLink(invite.token)}
                            title="Copy link"
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() =>
                              deleteInvite({ inviteId: invite._id as Id<"testimonialInvites"> })
                            }
                          >
                            <Trash2 className="h-4 w-4 text-muted-foreground" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                  {!invites?.length && (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                        No invites sent yet
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Dialogs */}
      <SendInviteDialog
        open={inviteDialogOpen}
        onOpenChange={setInviteDialogOpen}
        onSend={handleSendInvite}
      />

      <PreviewDialog
        open={previewDialogOpen}
        onOpenChange={setPreviewDialogOpen}
        testimonial={selectedTestimonialData}
        onApprove={handleApprove}
        onReject={handleReject}
      />

      <CreateDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
        onCreate={handleCreateTestimonial}
      />
    </AdminGuard>
  );
}

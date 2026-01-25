/**
 * Create Testimonial Dialog Component
 */

import { useState } from "react";
import { Loader2, Video, FileText, Upload } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { StarRating } from "@/components/ui/star-rating";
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
import { MODE_OPTIONS } from "../constants";

interface CreateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (data: CreateTestimonialData) => Promise<void>;
}

export interface CreateTestimonialData {
  name: string;
  email: string;
  role: string;
  quote?: string;
  rating: number;
  modes: string[];
  videoFile?: File;
  status: "pending" | "approved";
  featured: boolean;
}

export function CreateDialog({
  open,
  onOpenChange,
  onCreate,
}: CreateDialogProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [quote, setQuote] = useState("");
  const [rating, setRating] = useState(5);
  const [modes, setModes] = useState<string[]>([]);
  const [type, setType] = useState<"text" | "video">("text");
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"pending" | "approved">("approved");
  const [featured, setFeatured] = useState(false);

  const toggleMode = (mode: string) => {
    setModes((prev) =>
      prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]
    );
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setRole("");
    setQuote("");
    setRating(5);
    setModes([]);
    setType("text");
    setVideoFile(null);
    setStatus("approved");
    setFeatured(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !role || modes.length === 0) {
      alert("Please fill in all required fields");
      return;
    }
    if (type === "text" && !quote) {
      alert("Please enter the testimonial quote");
      return;
    }
    if (type === "video" && !videoFile) {
      alert("Please upload a video file");
      return;
    }

    setIsCreating(true);
    try {
      await onCreate({
        name,
        email,
        role,
        quote: type === "text" ? quote : undefined,
        rating,
        modes,
        videoFile: videoFile || undefined,
        status,
        featured,
      });
      resetForm();
      onOpenChange(false);
    } catch {
      alert("Failed to create testimonial. Please try again.");
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create Testimonial</DialogTitle>
          <DialogDescription>
            Manually add a testimonial (e.g., from an existing video or written
            quote)
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Personal Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Name *</label>
                <Input
                  placeholder="John Smith"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Email *</label>
                <Input
                  type="email"
                  placeholder="john@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">
                Role / Company *
              </label>
              <Input
                placeholder="CTO at TechCorp"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Experience Modes */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Experience Modes *</h3>
            <div className="flex gap-4">
              {MODE_OPTIONS.map((mode) => (
                <label
                  key={mode.value}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <Checkbox
                    checked={modes.includes(mode.value)}
                    onCheckedChange={() => toggleMode(mode.value)}
                  />
                  <span className="text-sm">{mode.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Rating */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Rating</h3>
            <StarRating value={rating} onChange={setRating} size="md" />
          </div>

          {/* Testimonial Type */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Testimonial Content *</h3>
            <div className="flex gap-2">
              <Button
                type="button"
                variant={type === "text" ? "default" : "outline"}
                onClick={() => setType("text")}
                className="gap-2"
              >
                <FileText className="h-4 w-4" />
                Text Quote
              </Button>
              <Button
                type="button"
                variant={type === "video" ? "default" : "outline"}
                onClick={() => setType("video")}
                className="gap-2"
              >
                <Video className="h-4 w-4" />
                Video Upload
              </Button>
            </div>

            {type === "text" ? (
              <Textarea
                placeholder="Enter the testimonial quote..."
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                rows={4}
              />
            ) : (
              <div className="space-y-2">
                <Card
                  className="p-8 text-center cursor-pointer hover:border-primary/50 transition-colors border-dashed"
                  onClick={() =>
                    document.getElementById("video-upload-create")?.click()
                  }
                >
                  {videoFile ? (
                    <div className="space-y-2">
                      <Video className="h-8 w-8 mx-auto text-primary" />
                      <p className="font-medium">{videoFile.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {(videoFile.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setVideoFile(null);
                        }}
                      >
                        Remove
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Upload className="h-8 w-8 mx-auto text-muted-foreground" />
                      <p className="text-muted-foreground">
                        Click to upload video
                      </p>
                      <p className="text-xs text-muted-foreground">
                        MP4, WebM, MOV (max 50MB)
                      </p>
                    </div>
                  )}
                </Card>
                <input
                  id="video-upload-create"
                  type="file"
                  accept="video/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      if (file.size > 50 * 1024 * 1024) {
                        alert("Video must be under 50MB");
                        return;
                      }
                      setVideoFile(file);
                    }
                  }}
                />
              </div>
            )}
          </div>

          {/* Status and Featured */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Publishing Options</h3>
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <label className="text-sm">Status</label>
                <Select
                  value={status}
                  onValueChange={(v) => setStatus(v as "pending" | "approved")}
                >
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="pending">Pending Review</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-3">
                <label className="text-sm">Featured on Homepage</label>
                <Switch checked={featured} onCheckedChange={setFeatured} />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isCreating}>
              {isCreating && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Create Testimonial
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

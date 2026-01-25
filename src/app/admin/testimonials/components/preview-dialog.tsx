/**
 * Preview Dialog Component
 */

import { CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/ui/star-rating";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { MODE_LABELS } from "../constants";

interface TestimonialData {
  _id: string;
  name: string;
  role: string;
  email: string;
  quote?: string;
  rating: number;
  modes: string[];
  status: string;
  videoUrl?: string | null;
}

interface PreviewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  testimonial: TestimonialData | null | undefined;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

export function PreviewDialog({
  open,
  onOpenChange,
  testimonial,
  onApprove,
  onReject,
}: PreviewDialogProps) {
  if (!testimonial) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Testimonial Preview</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {/* Video or Quote */}
          {testimonial.videoUrl ? (
            <video
              src={testimonial.videoUrl}
              controls
              className="w-full rounded-lg"
            />
          ) : (
            <div className="bg-muted rounded-lg p-4">
              <p className="text-lg italic">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
            </div>
          )}

          {/* Details */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Name</p>
              <p className="font-medium">{testimonial.name}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Role</p>
              <p className="font-medium">{testimonial.role}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{testimonial.email}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Rating</p>
              <StarRating value={testimonial.rating} readonly size="sm" />
            </div>
          </div>

          {/* Modes */}
          <div>
            <p className="text-sm text-muted-foreground mb-2">
              Experience Modes
            </p>
            <div className="flex gap-2">
              {testimonial.modes.map((mode) => (
                <Badge key={mode}>{MODE_LABELS[mode] || mode}</Badge>
              ))}
            </div>
          </div>

          {/* Actions */}
          <DialogFooter>
            {testimonial.status !== "approved" && (
              <Button
                onClick={() => {
                  onApprove(testimonial._id);
                  onOpenChange(false);
                }}
                className="gap-2"
              >
                <CheckCircle className="h-4 w-4" />
                Approve
              </Button>
            )}
            {testimonial.status !== "rejected" && (
              <Button
                variant="destructive"
                onClick={() => {
                  onReject(testimonial._id);
                  onOpenChange(false);
                }}
                className="gap-2"
              >
                <XCircle className="h-4 w-4" />
                Reject
              </Button>
            )}
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}

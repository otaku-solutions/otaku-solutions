/**
 * Status Badge Component
 */

import { Clock, CheckCircle, XCircle, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function getStatusBadge(status: string) {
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
    case "opened":
      return (
        <Badge variant="secondary" className="gap-1 bg-blue-600 text-white">
          <Eye className="h-3 w-3" /> Opened
        </Badge>
      );
    case "completed":
      return (
        <Badge variant="default" className="gap-1 bg-green-600">
          <CheckCircle className="h-3 w-3" /> Completed
        </Badge>
      );
    case "expired":
      return (
        <Badge variant="outline" className="gap-1 text-muted-foreground">
          <Clock className="h-3 w-3" /> Expired
        </Badge>
      );
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}

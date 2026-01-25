import { NextRequest, NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { auth } from "@/auth";
import { api } from "../../../../../convex/_generated/api";
import type { Id } from "../../../../../convex/_generated/dataModel";

// Convex client singleton
let convexClient: ConvexHttpClient | null = null;

function getConvexClient(): ConvexHttpClient {
  if (!convexClient) {
    const url = process.env.NEXT_PUBLIC_CONVEX_URL;
    if (!url) {
      throw new Error("NEXT_PUBLIC_CONVEX_URL is not set");
    }
    convexClient = new ConvexHttpClient(url);
  }
  return convexClient;
}

// Maximum file size: 10MB
const MAX_FILE_SIZE = 10 * 1024 * 1024;

// Allowed file types (extensible)
const ALLOWED_TYPES = [
  // Images
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "image/svg+xml",
  // Documents
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  // Text
  "text/plain",
  "text/markdown",
  "text/csv",
  "text/html",
  "text/css",
  "text/javascript",
  "application/json",
  "application/xml",
  // Code
  "application/x-python",
  "application/typescript",
  // Archives
  "application/zip",
  "application/x-tar",
  "application/gzip",
];

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Parse FormData
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const sessionId = formData.get("sessionId") as string | null;
    const sendToAI = formData.get("sendToAI") === "true";

    if (!file) {
      return NextResponse.json(
        { success: false, error: "No file provided" },
        { status: 400 }
      );
    }

    if (!sessionId) {
      return NextResponse.json(
        { success: false, error: "Session ID is required" },
        { status: 400 }
      );
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        {
          success: false,
          error: `File too large. Maximum size is ${MAX_FILE_SIZE / 1024 / 1024}MB`,
        },
        { status: 400 }
      );
    }

    // Validate file type (allow any type, but warn for unknown types)
    const isKnownType = ALLOWED_TYPES.includes(file.type);
    if (!isKnownType && !file.type) {
      console.warn(`Unknown file type for: ${file.name}`);
    }

    const client = getConvexClient();

    // Verify session exists and belongs to user
    const playgroundSession = await client.query(api.playgroundSessions.getSession, {
      sessionId: sessionId as Id<"playgroundSessions">,
    });

    if (!playgroundSession || playgroundSession.userId !== session.user.id) {
      return NextResponse.json(
        { success: false, error: "Invalid session" },
        { status: 404 }
      );
    }

    // Step 1: Get upload URL from Convex
    const uploadUrl = await client.mutation(api.playgroundAttachments.generateUploadUrl, {});

    // Step 2: Upload file to Convex storage
    const uploadResponse = await fetch(uploadUrl, {
      method: "POST",
      headers: {
        "Content-Type": file.type || "application/octet-stream",
      },
      body: file,
    });

    if (!uploadResponse.ok) {
      throw new Error(`Upload failed: ${uploadResponse.statusText}`);
    }

    const { storageId } = await uploadResponse.json() as { storageId: Id<"_storage"> };

    // Step 3: Save attachment metadata with storage reference
    const result = await client.mutation(api.playgroundAttachments.saveAttachment, {
      sessionId: sessionId as Id<"playgroundSessions">,
      storageId,
      filename: sanitizeFilename(file.name),
      mimeType: file.type || "application/octet-stream",
      size: file.size,
      sendToAI,
    });

    // Return attachment metadata
    return NextResponse.json({
      success: true,
      attachment: {
        id: result.attachmentId,
        filename: sanitizeFilename(file.name),
        mimeType: file.type || "application/octet-stream",
        size: file.size,
        sendToAI,
        url: result.url,
        createdAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("File upload error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to upload file" },
      { status: 500 }
    );
  }
}

// Get attachments for a session
export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get("sessionId");
    const attachmentId = searchParams.get("attachmentId");

    const client = getConvexClient();

    if (attachmentId) {
      // Get single attachment with URL (for download/preview)
      const attachment = await client.query(api.playgroundAttachments.getAttachment, {
        attachmentId: attachmentId as Id<"playgroundAttachments">,
      });

      if (!attachment) {
        return NextResponse.json(
          { success: false, error: "Attachment not found" },
          { status: 404 }
        );
      }

      // Verify ownership via session
      const playgroundSession = await client.query(api.playgroundSessions.getSession, {
        sessionId: attachment.sessionId,
      });

      if (!playgroundSession || playgroundSession.userId !== session.user.id) {
        return NextResponse.json(
          { success: false, error: "Attachment not found" },
          { status: 404 }
        );
      }

      // Redirect to Convex storage URL for binary download
      if (attachment.url) {
        return NextResponse.redirect(attachment.url);
      }

      return NextResponse.json(
        { success: false, error: "File not available" },
        { status: 404 }
      );
    }

    if (!sessionId) {
      return NextResponse.json(
        { success: false, error: "Session ID is required" },
        { status: 400 }
      );
    }

    // Verify session ownership
    const playgroundSession = await client.query(api.playgroundSessions.getSession, {
      sessionId: sessionId as Id<"playgroundSessions">,
    });

    if (!playgroundSession || playgroundSession.userId !== session.user.id) {
      return NextResponse.json(
        { success: false, error: "Session not found" },
        { status: 404 }
      );
    }

    // Get all attachments for session
    const attachments = await client.query(api.playgroundAttachments.getSessionAttachments, {
      sessionId: sessionId as Id<"playgroundSessions">,
    });

    return NextResponse.json({
      success: true,
      attachments: attachments.map((a) => ({
        id: a._id,
        filename: a.filename,
        mimeType: a.mimeType,
        size: a.size,
        sendToAI: a.sendToAI,
        messageId: a.messageId,
        url: a.url,
        createdAt: new Date(a.createdAt).toISOString(),
      })),
    });
  } catch (error) {
    console.error("Get attachments error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to get attachments" },
      { status: 500 }
    );
  }
}

// Delete an attachment
export async function DELETE(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const attachmentId = searchParams.get("attachmentId");

    if (!attachmentId) {
      return NextResponse.json(
        { success: false, error: "Attachment ID is required" },
        { status: 400 }
      );
    }

    const client = getConvexClient();

    try {
      await client.mutation(api.playgroundAttachments.deleteAttachment, {
        attachmentId: attachmentId as Id<"playgroundAttachments">,
        userId: session.user.id,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      if (errorMessage.includes("not found")) {
        return NextResponse.json(
          { success: false, error: "Attachment not found" },
          { status: 404 }
        );
      }
      if (errorMessage.includes("Not authorized")) {
        return NextResponse.json(
          { success: false, error: "Access denied" },
          { status: 403 }
        );
      }
      throw error;
    }

    return NextResponse.json({
      success: true,
      message: "Attachment deleted",
    });
  } catch (error) {
    console.error("Delete attachment error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete attachment" },
      { status: 500 }
    );
  }
}

// Update attachment (e.g., toggle sendToAI)
export async function PATCH(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { attachmentId, sendToAI, messageId } = body;

    if (!attachmentId) {
      return NextResponse.json(
        { success: false, error: "Attachment ID is required" },
        { status: 400 }
      );
    }

    const client = getConvexClient();

    // Verify ownership via attachment -> session
    const attachment = await client.query(api.playgroundAttachments.getAttachment, {
      attachmentId: attachmentId as Id<"playgroundAttachments">,
    });

    if (!attachment) {
      return NextResponse.json(
        { success: false, error: "Attachment not found" },
        { status: 404 }
      );
    }

    const playgroundSession = await client.query(api.playgroundSessions.getSession, {
      sessionId: attachment.sessionId,
    });

    if (!playgroundSession || playgroundSession.userId !== session.user.id) {
      return NextResponse.json(
        { success: false, error: "Attachment not found" },
        { status: 404 }
      );
    }

    // Update sendToAI if provided
    if (sendToAI !== undefined) {
      await client.mutation(api.playgroundAttachments.toggleSendToAI, {
        attachmentId: attachmentId as Id<"playgroundAttachments">,
        sendToAI,
      });
    }

    // Link to message if provided
    if (messageId !== undefined) {
      await client.mutation(api.playgroundAttachments.linkToMessage, {
        attachmentId: attachmentId as Id<"playgroundAttachments">,
        messageId: messageId as Id<"playgroundMessages">,
      });
    }

    // Get updated attachment
    const updated = await client.query(api.playgroundAttachments.getAttachment, {
      attachmentId: attachmentId as Id<"playgroundAttachments">,
    });

    return NextResponse.json({
      success: true,
      attachment: updated
        ? {
            id: updated._id,
            filename: updated.filename,
            mimeType: updated.mimeType,
            size: updated.size,
            sendToAI: updated.sendToAI,
            messageId: updated.messageId,
            url: updated.url,
            createdAt: new Date(updated.createdAt).toISOString(),
          }
        : null,
    });
  } catch (error) {
    console.error("Update attachment error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update attachment" },
      { status: 500 }
    );
  }
}

/**
 * Sanitize filename to prevent path traversal and other issues
 */
function sanitizeFilename(filename: string): string {
  // Remove path separators and null bytes
  let sanitized = filename.replace(/[/\\:\0]/g, "_");

  // Remove leading/trailing whitespace and dots
  sanitized = sanitized.trim().replace(/^\.+|\.+$/g, "");

  // Limit length
  if (sanitized.length > 255) {
    const ext = sanitized.split(".").pop() || "";
    const name = sanitized.slice(0, 250 - ext.length);
    sanitized = `${name}.${ext}`;
  }

  // Fallback for empty filenames
  if (!sanitized) {
    sanitized = "unnamed_file";
  }

  return sanitized;
}

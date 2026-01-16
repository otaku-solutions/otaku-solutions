import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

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
      // Try to infer from extension if no MIME type
      console.warn(`Unknown file type for: ${file.name}`);
    }

    // Verify session exists and belongs to user
    const playgroundSession = await prisma.playgroundSession.findFirst({
      where: {
        id: sessionId,
        userId: session.user.id,
      },
    });

    if (!playgroundSession) {
      return NextResponse.json(
        { success: false, error: "Invalid session" },
        { status: 404 }
      );
    }

    // Read file as buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Create attachment record
    const attachment = await prisma.playgroundAttachment.create({
      data: {
        sessionId,
        filename: sanitizeFilename(file.name),
        mimeType: file.type || "application/octet-stream",
        size: file.size,
        data: buffer,
        sendToAI,
      },
    });

    // Return attachment metadata (without the binary data)
    return NextResponse.json({
      success: true,
      attachment: {
        id: attachment.id,
        filename: attachment.filename,
        mimeType: attachment.mimeType,
        size: attachment.size,
        sendToAI: attachment.sendToAI,
        createdAt: attachment.createdAt,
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

    if (attachmentId) {
      // Get single attachment with data (for download/preview)
      const attachment = await prisma.playgroundAttachment.findFirst({
        where: {
          id: attachmentId,
          session: {
            userId: session.user.id,
          },
        },
      });

      if (!attachment) {
        return NextResponse.json(
          { success: false, error: "Attachment not found" },
          { status: 404 }
        );
      }

      // Return file as binary response
      return new NextResponse(attachment.data, {
        headers: {
          "Content-Type": attachment.mimeType,
          "Content-Disposition": `inline; filename="${attachment.filename}"`,
          "Content-Length": attachment.size.toString(),
        },
      });
    }

    if (!sessionId) {
      return NextResponse.json(
        { success: false, error: "Session ID is required" },
        { status: 400 }
      );
    }

    // Get all attachments for session (metadata only)
    const attachments = await prisma.playgroundAttachment.findMany({
      where: {
        sessionId,
        session: {
          userId: session.user.id,
        },
      },
      select: {
        id: true,
        filename: true,
        mimeType: true,
        size: true,
        sendToAI: true,
        messageId: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      success: true,
      attachments,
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

    // Verify ownership before deletion
    const attachment = await prisma.playgroundAttachment.findFirst({
      where: {
        id: attachmentId,
        session: {
          userId: session.user.id,
        },
      },
    });

    if (!attachment) {
      return NextResponse.json(
        { success: false, error: "Attachment not found" },
        { status: 404 }
      );
    }

    await prisma.playgroundAttachment.delete({
      where: { id: attachmentId },
    });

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

    // Verify ownership
    const attachment = await prisma.playgroundAttachment.findFirst({
      where: {
        id: attachmentId,
        session: {
          userId: session.user.id,
        },
      },
    });

    if (!attachment) {
      return NextResponse.json(
        { success: false, error: "Attachment not found" },
        { status: 404 }
      );
    }

    // Update attachment
    const updated = await prisma.playgroundAttachment.update({
      where: { id: attachmentId },
      data: {
        ...(sendToAI !== undefined && { sendToAI }),
        ...(messageId !== undefined && { messageId }),
      },
      select: {
        id: true,
        filename: true,
        mimeType: true,
        size: true,
        sendToAI: true,
        messageId: true,
        createdAt: true,
      },
    });

    return NextResponse.json({
      success: true,
      attachment: updated,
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

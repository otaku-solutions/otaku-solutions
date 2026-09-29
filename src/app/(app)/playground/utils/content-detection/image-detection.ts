/**
 * Image detection utilities
 * Detects images in markdown, URLs, and base64 data
 */

import type { DetectedImage } from "./types";

// Detection patterns
const MARKDOWN_IMAGE_PATTERN = /!\[([^\]]*)\]\(([^)]+)\)/g;
const IMAGE_URL_PATTERN =
  /https?:\/\/[^\s<>"]+\.(?:png|jpg|jpeg|gif|webp|svg)(?:\?[^\s<>"]*)?/gi;
const DATA_URL_PATTERN = /data:image\/([a-z]+);base64,([A-Za-z0-9+/=]+)/g;

/**
 * Generate a unique ID for detected images
 */
function generateImageId(index: number, source: string): string {
  return `img-${source}-${index}-${Date.now()}`;
}

/**
 * Extract media type from URL or base64 data
 */
function getMediaTypeFromUrl(url: string): string {
  const extension = url.match(/\.([a-z]+)(?:\?|$)/i)?.[1]?.toLowerCase();
  const mediaTypeMap: Record<string, string> = {
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    gif: "image/gif",
    webp: "image/webp",
    svg: "image/svg+xml",
  };
  return mediaTypeMap[extension || ""] || "image/png";
}

/**
 * Detect images in content string
 * Supports markdown images, direct image URLs, and base64 data URLs
 */
export function detectImages(content: string): DetectedImage[] {
  const images: DetectedImage[] = [];
  const seenUrls = new Set<string>();
  let imageIndex = 0;

  // 1. Detect markdown images: ![alt](url)
  let match: RegExpExecArray | null;
  const markdownPattern = new RegExp(MARKDOWN_IMAGE_PATTERN.source, "g");
  while ((match = markdownPattern.exec(content)) !== null) {
    const alt = match[1] || "Generated image";
    const url = match[2];

    if (!seenUrls.has(url)) {
      seenUrls.add(url);

      // Check if it's a data URL
      const dataMatch = url.match(/^data:image\/([a-z]+);base64,(.+)$/i);
      if (dataMatch) {
        images.push({
          id: generateImageId(imageIndex++, "md-base64"),
          base64: dataMatch[2],
          mediaType: `image/${dataMatch[1]}`,
          alt,
        });
      } else {
        images.push({
          id: generateImageId(imageIndex++, "md-url"),
          url,
          mediaType: getMediaTypeFromUrl(url),
          alt,
        });
      }
    }
  }

  // 2. Detect standalone base64 data URLs (not in markdown)
  const dataUrlPattern = new RegExp(DATA_URL_PATTERN.source, "g");
  while ((match = dataUrlPattern.exec(content)) !== null) {
    const fullMatch = match[0];
    // Skip if already captured via markdown
    if (!seenUrls.has(fullMatch)) {
      seenUrls.add(fullMatch);
      images.push({
        id: generateImageId(imageIndex++, "base64"),
        base64: match[2],
        mediaType: `image/${match[1]}`,
        alt: "Generated image",
      });
    }
  }

  // 3. Detect standalone image URLs (not in markdown)
  const urlPattern = new RegExp(IMAGE_URL_PATTERN.source, "gi");
  while ((match = urlPattern.exec(content)) !== null) {
    const url = match[0];
    // Skip if already captured via markdown
    if (!seenUrls.has(url)) {
      seenUrls.add(url);
      images.push({
        id: generateImageId(imageIndex++, "url"),
        url,
        mediaType: getMediaTypeFromUrl(url),
        alt: "Image",
      });
    }
  }

  return images;
}

/**
 * Check if content contains any images
 */
export function hasImages(content: string): boolean {
  return (
    MARKDOWN_IMAGE_PATTERN.test(content) ||
    IMAGE_URL_PATTERN.test(content) ||
    DATA_URL_PATTERN.test(content)
  );
}

/**
 * Content Types for Multi-Mode Homepage
 *
 * These types define the structure for mode-specific content across the homepage.
 * Each piece of content can be customized per mode (educate/consult/build).
 */

export type ViewMode = "educate" | "consult" | "build";

/**
 * Generic type for content that varies by mode
 */
export interface ModeContent<T> {
  educate: T;
  consult: T;
  build: T;
}

/**
 * Hero Section Content
 */
export interface HeroContent {
  headline: string;
  description: string;
  cta: string;
  ctaLink: string;
}

/**
 * Service Highlight (stats displayed in services section)
 */
export interface ServiceHighlight {
  stat: string;
  label: string;
}

/**
 * Testimonial Content
 */
export interface TestimonialContent {
  quote: string;
  author: string;
  role: string;
  rating: number;
  avatar: string; // Two-letter initials for avatar display
  mode: ViewMode;
}

/**
 * Helper function to get mode-specific content
 */
export function getContentForMode<T>(
  content: ModeContent<T>,
  mode: ViewMode
): T {
  return content[mode];
}

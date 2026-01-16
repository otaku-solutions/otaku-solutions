/**
 * Content Module - Multi-Mode Homepage Content
 *
 * This module provides mode-specific content for the homepage.
 * Import content and types from this barrel export.
 *
 * @example
 * ```tsx
 * import { heroContent, getContentForMode } from '@/lib/content';
 * import { useMode } from '@/contexts/mode-context';
 *
 * const { mode } = useMode();
 * const hero = getContentForMode(heroContent, mode);
 * ```
 */

export * from "./types";
export * from "./hero-content";
export * from "./services-content";
export * from "./testimonials-content";

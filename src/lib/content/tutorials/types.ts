/**
 * Tutorial Types
 */

export type TutorialCategory =
  | "automation-basics"
  | "ai-agents"
  | "make"
  | "ai-api"
  | "zapier"
  | "n8n"
  | "airtable"
  | "notion"
  | "youtube"
  | "linkedin"
  | "google-sheets"
  | "perplexity"
  | "chatgpt";

export interface TutorialSection {
  title: string;
  content: string;
  image?: string;
  code?: { language: string; code: string };
}

export interface TutorialContent {
  intro: string;
  sections: TutorialSection[];
  conclusion?: string;
}

export interface Tutorial {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: TutorialCategory;
  tags: string[];
  thumbnail?: string;
  views: number;
  likes: number;
  duration: string;
  content: TutorialContent;
  relatedTutorials?: string[];
}

export type SortOption = "popular" | "newest" | "alphabetical";

export interface TutorialCategoryItem {
  id: TutorialCategory | "all";
  label: string;
  icon: string;
}

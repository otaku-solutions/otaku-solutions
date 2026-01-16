import type { ModeContent, HeroContent } from "./types";

/**
 * Hero Section Content - Mode-Specific
 *
 * Guidelines for writing hero content:
 * - Headline: 6-12 words, benefit-driven, includes target audience
 * - Description: 20-35 words, expands on headline, includes outcome/transformation
 * - CTA: 2-4 words, action-oriented verb
 * - Keep tone aligned with mode (see README.md)
 */

export const heroContent: ModeContent<HeroContent> = {
  educate: {
    headline:
      "[PLACEHOLDER: Write headline targeting individuals/teams wanting to learn AI/automation. Example: 'Master AI & Automation Skills That Transform Your Career']",
    description:
      "[PLACEHOLDER: Describe the learning journey, outcomes, and accessibility. Focus on skill development and career growth. Example: 'From beginner to builder—our hands-on courses teach you practical AI and automation skills used by leading companies. Start learning today, no prior experience required.']",
    cta: "Start Learning",
    ctaLink: "/individual",
  },
  consult: {
    headline:
      "[PLACEHOLDER: Write headline targeting companies seeking AI/automation consulting. Example: 'Transform Your Business with AI-Powered Solutions']",
    description:
      "[PLACEHOLDER: Describe consulting services, benefits, and expertise. Focus on business outcomes and ROI. Example: 'We help companies identify AI opportunities, design automation workflows, and implement solutions that save time and reduce costs. Get expert guidance from strategy to execution.']",
    cta: "Get Expert Help",
    ctaLink: "/companies",
  },
  build: {
    headline:
      "[PLACEHOLDER: Write headline targeting companies ready to implement AI/automation. Example: 'We Build AI Agents & Automations That Work']",
    description:
      "[PLACEHOLDER: Describe implementation services, process, and deliverables. Focus on speed, quality, and results. Example: 'Skip the learning curve—our team builds production-ready AI agents and automation systems tailored to your business. From prototype to production in weeks, not months.']",
    cta: "Start Building",
    ctaLink: "/companies",
  },
};

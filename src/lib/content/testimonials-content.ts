import type { TestimonialContent } from "./types";

/**
 * Testimonials - Mode-Specific Social Proof
 *
 * Guidelines for writing testimonials:
 * - Quote: 20-40 words, specific outcome or transformation, authentic voice
 * - Author: Full name (real or anonymized with permission)
 * - Role: Job title + Company or just role for individuals
 * - Rating: 4-5 stars only (we showcase best testimonials)
 * - Avatar: Two-letter initials (e.g., "JD" for John Doe)
 * - Include concrete results, emotions, and specific benefits
 * - Ensure you have permission to use real testimonials
 * - Can use case study quotes if direct testimonials unavailable
 */

export const testimonials: TestimonialContent[] = [
  // EDUCATE MODE TESTIMONIALS (2)
  {
    quote:
      "[PLACEHOLDER: Add testimonial from a student or team that completed training. Focus on learning outcomes and career impact. Example: 'The AI Starter course gave me the confidence to automate repetitive tasks at work. Within two weeks, I built my first workflow that saves our team 10 hours weekly.']",
    author: "[Student/Team Member Name]",
    role: "[Role at Company]",
    rating: 5,
    avatar: "XX",
    mode: "educate",
  },
  {
    quote:
      "[PLACEHOLDER: Add testimonial from another student/team. Highlight skill development or career advancement. Example: 'I went from zero coding knowledge to building AI chatbots for our customer service team. The hands-on approach made complex concepts easy to understand.']",
    author: "[Student/Team Member Name]",
    role: "[Role at Company]",
    rating: 5,
    avatar: "YY",
    mode: "educate",
  },

  // CONSULT MODE TESTIMONIALS (2)
  {
    quote:
      "[PLACEHOLDER: Add testimonial from a company/leader who received consulting. Focus on strategic insights and business value. Example: 'The AI strategy workshop helped us identify $500K in automation opportunities we hadn't considered. Their roadmap gave us clarity on where to start and how to scale.']",
    author: "[Executive/Leader Name]",
    role: "[Title, Company]",
    rating: 5,
    avatar: "ZZ",
    mode: "consult",
  },
  {
    quote:
      "[PLACEHOLDER: Add testimonial from another company/leader. Highlight process improvement or ROI. Example: 'Working with their consultants, we redesigned our approval workflows and cut processing time by 60%. They understood our business and delivered practical solutions.']",
    author: "[Executive/Leader Name]",
    role: "[Title, Company]",
    rating: 5,
    avatar: "AA",
    mode: "consult",
  },

  // BUILD MODE TESTIMONIALS (2)
  {
    quote:
      "[PLACEHOLDER: Add testimonial from a company that had systems built. Focus on implementation quality and results. Example: 'They built a custom AI agent that handles 80% of our customer inquiries. The system has been running flawlessly for 6 months and our support team loves it.']",
    author: "[Executive/Leader Name]",
    role: "[Title, Company]",
    rating: 5,
    avatar: "BB",
    mode: "build",
  },
  {
    quote:
      "[PLACEHOLDER: Add testimonial from another company. Highlight speed, quality, or business impact. Example: 'From kickoff to production in 5 weeks—faster than we thought possible. The automation they built saves us 200 hours monthly and pays for itself every quarter.']",
    author: "[Executive/Leader Name]",
    role: "[Title, Company]",
    rating: 5,
    avatar: "CC",
    mode: "build",
  },
];

/**
 * Helper function to get testimonials for a specific mode
 */
export function getTestimonialsForMode(mode: "educate" | "consult" | "build") {
  return testimonials.filter((t) => t.mode === mode);
}

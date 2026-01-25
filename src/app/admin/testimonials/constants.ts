/**
 * Testimonials Constants
 */

export const MODE_LABELS: Record<string, string> = {
  educate: "Education",
  consult: "Consulting",
  build: "Development",
};

export const MODE_OPTIONS = [
  { value: "educate", label: "Education" },
  { value: "consult", label: "Consulting" },
  { value: "build", label: "Development" },
] as const;

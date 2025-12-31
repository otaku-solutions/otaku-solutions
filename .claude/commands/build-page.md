# Build Page

Build a complete new page for the application. Use this when creating a new route/page.

## Instructions

1. **Check if route exists** in `src/app/`
2. **Read similar pages** to understand patterns (e.g., `src/app/resources/page.tsx`)
3. **Check `.claude/docs/`** for any relevant page documentation
4. **Follow the standard page structure**

## Standard Page Structure

```tsx
"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";

export default function PageName() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    anime({
      targets: pageRef.current?.querySelectorAll(".animate-item"),
      opacity: [0, 1],
      translateY: [30, 0],
      delay: anime.stagger(100),
      duration: 800,
      easing: "easeOutExpo",
    });
  }, []);

  return (
    <>
      <Navigation />
      <main ref={pageRef}>
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <Container className="relative z-10">
            {/* Hero content */}
          </Container>
        </section>

        {/* Content Sections */}
        <section className="py-24">
          <Container>
            {/* Section content */}
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
```

## SEO Metadata (for Server Components)

If the page can be a server component, add metadata:

```tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Title | Otaku Solutions",
  description: "Page description for SEO",
};
```

## Checklist

- [ ] Page file created at correct route path
- [ ] Uses Navigation and Footer components
- [ ] Has hero section with proper background effects
- [ ] Includes anime.js entrance animations
- [ ] Responsive design (mobile-first)
- [ ] Uses Container for layout consistency
- [ ] Follows design system colors and typography

## User Input Required

Please provide:
1. **Page route**: Where should this page live? (e.g., `/resources/prompting`)
2. **Page title**: Main heading for the page
3. **Page description**: Brief description for hero section
4. **Sections needed**: List of content sections to include
5. **Any reference docs**: Point to `.claude/docs/` files if relevant

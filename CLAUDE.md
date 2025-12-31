# Otaku Solutions - Project Guide

## Project Overview

Otaku Solutions is a modern agency website built for automation and AI training services. The site features a dark-first tech aesthetic with premium visual effects.

**Tech Stack:**
- Next.js 15 (App Router)
- React 19
- Tailwind CSS v4
- shadcn/ui components
- anime.js for animations
- TypeScript

## Directory Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Homepage
│   ├── individual/        # Individual courses
│   ├── companies/         # Company solutions
│   ├── resources/         # Resources & learning hub
│   └── api/               # API routes
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── sections/          # Page sections (hero, services, etc.)
│   ├── navigation.tsx     # Site navigation
│   └── footer.tsx         # Site footer
├── hooks/                 # Custom React hooks
└── lib/
    └── utils.ts           # Utility functions (cn helper)
public/
└── integrations/          # Integration logos/images
scripts/
└── capture.ts             # Screenshot capture utility
```

## Common Commands

```bash
npm run dev          # Start dev server (localhost:3000)
npm run build        # Production build
npm run lint         # Run ESLint
npm run capture      # Run screenshot capture script
```

## Design System

### Color Variables (CSS)
```css
--primary: #6366f1        /* Purple - buttons, accents */
--accent: #22d3ee         /* Cyan - highlights, gradients */
--surface: #12121a        /* Dark cards/surfaces */
--text-primary: #f8fafc   /* Main text */
--text-secondary: #94a3b8 /* Secondary text */
--border: #1e293b         /* Borders */
```

### Key Utility Classes
- `text-gradient` - Primary to accent gradient text
- `glass` - Glassmorphism effect
- `card-lift` - Hover lift animation
- `glow-primary` / `glow-accent` - Glow effects
- `animate-fade-in` / `animate-blur-reveal` - Entrance animations

### Typography
- Headings: `text-4xl sm:text-5xl lg:text-6xl font-bold`
- Subheadings: `text-2xl font-bold`
- Body: `text-base text-text-secondary`
- Gradient: Use `text-gradient` class

## Page Structure Pattern

All pages follow this structure:
```tsx
<Navigation />
<main>
  {/* Hero section */}
  {/* Content sections */}
</main>
<Footer />
```

Use `<Container>` component for consistent max-width and padding.

## Animation Pattern (anime.js)

```tsx
useEffect(() => {
  anime({
    targets: ref.current?.querySelectorAll(".animate-item"),
    opacity: [0, 1],
    translateY: [30, 0],
    delay: anime.stagger(100),
    duration: 800,
    easing: "easeOutExpo",
  });
}, []);
```

Add `animate-item opacity-0` to elements for staggered entrance.

## Coding Standards

- Use TypeScript with strict types
- Prefer functional components with hooks
- Use `cn()` utility for conditional classes
- Follow existing component patterns
- Keep components focused and single-purpose
- Use shadcn/ui components from `@/components/ui/`

## Development Workflow

Before implementing a feature:
1. Check existing components in `src/components/`
2. Review similar pages for patterns
3. Use existing UI components from `src/components/ui/`
4. Follow the design system colors and spacing

## Documentation

Detailed guides are in `.claude/docs/`:
- `prompting-guide.md` - Tips for Prompting page guide
- `typography-section.md` - Typography section details
- `animation-section.md` - Animation techniques guide
- `layout-examples.md` - Layout patterns guide

## Slash Commands

Available commands in `.claude/commands/`:
- `/build-section` - Build a new page section
- `/build-page` - Build a complete new page
- `/add-component` - Add a new UI component

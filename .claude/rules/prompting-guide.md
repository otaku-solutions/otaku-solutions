# Tips for Prompting Page - Complete Guide

This document provides the complete specification for building the "Tips for Prompting" resources page at `/resources/prompting`.

## Page Overview

A comprehensive guide teaching users how to craft effective prompts for HTML generation and AI-powered design tools.

**Route**: `/resources/prompting`
**File**: `src/app/resources/prompting/page.tsx`

## Page Sections

1. Hero Section
2. HTML Generation Tips
3. Component Prompts
4. Responsive Design Strategies
5. Device Framing
6. Styling & Frameworks
7. Typography & Fonts
8. Animation Techniques
9. JavaScript Visualization Libraries
10. Tailwind Design System
11. Layout Examples
12. Advanced Techniques

---

## Section 1: Hero Section

Standard hero with badge, headline, description.

```tsx
<section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
  <div className="absolute inset-0 grid-pattern opacity-20" />
  <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[150px]" />

  <Container className="relative z-10">
    <div className="max-w-3xl mx-auto text-center">
      <div className="animate-item opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-border mb-6">
        <Lightbulb className="w-4 h-4 text-accent" />
        <span className="text-sm text-text-secondary">Prompting Guide</span>
      </div>

      <h1 className="animate-item opacity-0 text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
        Tips for <span className="text-gradient">Prompting</span>
      </h1>

      <p className="animate-item opacity-0 text-xl text-text-secondary">
        Learn how to craft effective prompts for HTML generation and get better
        results with AI-powered design tools.
      </p>
    </div>
  </Container>
</section>
```

---

## Section 2: HTML Generation Tips

Six numbered tips with example prompts.

### Data Structure

```tsx
const htmlTips = [
  {
    number: 1,
    title: "Specify the framework or library",
    description: "Mention whether you want vanilla HTML/CSS or a specific framework like Tailwind CSS, Bootstrap, or Material UI.",
    example: "Generate a contact form using Tailwind CSS with responsive design and form validation."
  },
  {
    number: 2,
    title: "Define the component structure",
    description: "Outline the key elements you need.",
    example: "Create a product card with image at the top, product title, price, short description, and an 'Add to Cart' button."
  },
  {
    number: 3,
    title: "Include responsive behavior requirements",
    description: "Specify how your design should adapt to different screen sizes.",
    example: "Create a navbar that collapses into a hamburger menu on mobile devices under 768px width."
  },
  {
    number: 4,
    title: "Reference a style guide or brand colors",
    description: "Provide color codes or style information.",
    example: "Use the color palette #3A86FF (primary), #FF006E (accent), and #FFFFFF (background) with rounded corners (8px radius)."
  },
  {
    number: 5,
    title: "Mention interactive elements",
    description: "Describe any animations or effects.",
    example: "Include a hover effect that scales the card by 1.05x and adds a subtle shadow when users hover over the product."
  },
  {
    number: 6,
    title: "Provide a reference or inspiration",
    description: "Point to existing designs.",
    example: "Create a testimonial section similar to those on Airbnb's homepage with avatar, quote, and customer name."
  }
];
```

### Card Component

```tsx
function TipCard({ tip }: { tip: typeof htmlTips[0] }) {
  return (
    <div className="animate-item opacity-0 p-6 rounded-2xl bg-surface border border-border card-lift">
      <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
        <span className="text-primary font-bold">{tip.number}</span>
      </div>
      <h3 className="text-lg font-semibold text-text-primary mb-2">{tip.title}</h3>
      <p className="text-text-secondary text-sm mb-4">{tip.description}</p>
      <div className="p-4 rounded-lg bg-surface-light border border-border">
        <code className="text-sm text-accent font-mono">{tip.example}</code>
      </div>
    </div>
  );
}
```

---

## Section 3: Component Prompts

Tabbed interface showing prompts for common components.

### Data Structure

```tsx
const componentPrompts = [
  {
    id: "hero",
    title: "Hero Section",
    prompt: "Generate a modern hero section for a SaaS product with Tailwind CSS. Include a headline, subheading, CTA button, and a floating mockup image on the right side. Make it fully responsive."
  },
  {
    id: "pricing",
    title: "Pricing Table",
    prompt: "Create a 3-tier pricing table with Tailwind CSS. Each card should have a plan name, price, feature list with checkmarks, and a signup button. Highlight the recommended plan and make it responsive."
  },
  {
    id: "navbar",
    title: "Navigation Bar",
    prompt: "Design a sticky navigation bar with logo on left, navigation links in center, and login/signup buttons on right. Make it collapse to a hamburger menu on mobile, with a smooth slide-in animation."
  },
  {
    id: "testimonials",
    title: "Testimonial Cards",
    prompt: "Create a testimonial section with 3 cards in a row. Each card should have a customer image, quote, name, and position. Use a clean design with subtle shadows and rounded corners. Add a star rating at the top of each card."
  }
];
```

### Implementation

Use shadcn Tabs component:

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

<Tabs defaultValue="hero" className="w-full">
  <TabsList className="grid grid-cols-2 md:grid-cols-4 gap-2 bg-surface p-1 rounded-xl">
    {componentPrompts.map((item) => (
      <TabsTrigger
        key={item.id}
        value={item.id}
        className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg"
      >
        {item.title}
      </TabsTrigger>
    ))}
  </TabsList>

  {componentPrompts.map((item) => (
    <TabsContent key={item.id} value={item.id} className="mt-6">
      <div className="p-6 rounded-2xl bg-surface border border-border">
        <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
        <div className="p-4 rounded-lg bg-surface-light border border-border font-mono text-sm text-text-secondary">
          {item.prompt}
        </div>
        <CopyButton text={item.prompt} />
      </div>
    </TabsContent>
  ))}
</Tabs>
```

---

## Section 4: Responsive Design Strategies

See `.claude/docs/responsive-strategies.md` for full details.

---

## Section 5: Device Framing

See `.claude/docs/device-framing.md` for full details.

---

## Section 6: Styling & Frameworks

See `.claude/docs/styling-frameworks.md` for full details.

---

## Section 7: Typography & Fonts

See `.claude/docs/typography-section.md` for full details.

---

## Section 8: Animation Techniques

See `.claude/docs/animation-section.md` for full details.

---

## Section 9: JS Visualization Libraries

Four cards showcasing popular libraries.

```tsx
const jsLibraries = [
  {
    name: "Three.js",
    description: "Create 3D scenes, models, and animations directly in the browser.",
    example: "Create a landing page with a Three.js background featuring a slow-rotating 3D model of our product."
  },
  {
    name: "COBE.js",
    description: "Lightweight library for creating interactive 3D globes.",
    example: "Add a COBE.js globe to our 'Global Presence' section that highlights our office locations with markers."
  },
  {
    name: "Vanta.js",
    description: "Animated backgrounds with minimal configuration.",
    example: "Use Vanta.js BIRDS effect as a subtle animated background for our newsletter signup section."
  },
  {
    name: "GSAP",
    description: "Professional-grade animation library for modern websites.",
    example: "Implement a staggered fade-in animation using GSAP for the features list as users scroll down the page."
  }
];
```

---

## Section 10: Tailwind Design System

Four educational cards about Tailwind concepts.

```tsx
const tailwindConcepts = [
  {
    title: "Color System",
    description: "Tailwind uses a numeric scale for color intensity, from 50 (lightest) to 900 (darkest).",
    example: "Create a button with a blue-600 background that changes to blue-700 on hover, with white text."
  },
  {
    title: "Spacing System",
    description: "Tailwind uses a consistent spacing scale where 1 unit equals 0.25rem (4px by default).",
    example: "Add p-4 for padding, mt-6 for margin-top, and gap-2 between flex items."
  },
  {
    title: "Typography Scale",
    description: "Tailwind's font sizes range from text-xs to text-9xl, with standardized line heights.",
    example: "Use text-xl font-medium for headings and text-sm text-gray-600 for descriptions."
  },
  {
    title: "Responsive Design Patterns",
    description: "Learn Tailwind's breakpoint prefixes: sm, md, lg, xl, and 2xl.",
    example: "Create a grid with grid-cols-1 on mobile, md:grid-cols-2 on tablets, and lg:grid-cols-3 on desktop."
  }
];
```

---

## Section 11: Layout Examples

See `.claude/docs/layout-examples.md` for full details.

---

## Section 12: Advanced Techniques

Final section with expert strategies.

```tsx
const advancedStrategies = [
  {
    title: "Chain your requests",
    description: 'Start with a basic structure, then refine in subsequent prompts: "Now add form validation to the contact form with appropriate error messages."'
  },
  {
    title: "Provide example code snippets",
    description: 'Share a code snippet you like and ask: "Create a product listing page following this component structure but styled with Tailwind CSS."'
  },
  {
    title: "Use persona-based prompting",
    description: '"Create HTML/CSS for a pricing section as if you were an experienced UI designer specializing in SaaS products."'
  },
  {
    title: "Request accessibility features",
    description: '"Create a form with WCAG 2.1 AA compliance, including proper aria labels, keyboard navigation, and focus states."'
  }
];
```

---

## Required Imports

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import {
  Lightbulb, Code, Layers, Package, FileCode,
  Smartphone, Monitor, Tablet, Type, Sparkles,
  Play, Copy, Check, ChevronDown
} from "lucide-react";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
```

---

## Copy Button Utility

```tsx
function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="p-2 rounded-lg hover:bg-surface-light transition-colors"
      title="Copy to clipboard"
    >
      {copied ? (
        <Check className="w-4 h-4 text-success" />
      ) : (
        <Copy className="w-4 h-4 text-text-muted" />
      )}
    </button>
  );
}
```

# Tips for Prompting Page

Build the "Tips for Prompting" resources page at this route (`/resources/prompting`).

## Page Overview

A comprehensive guide teaching users how to craft effective prompts for HTML generation and AI-powered design tools.

## Page Structure

```tsx
<Navigation />
<main>
  {/* 12 sections below */}
</main>
<Footer />
```

Use `"use client"` directive and anime.js for entrance animations.

---

## Section 1: Hero

Badge with Lightbulb icon, headline "Tips for Prompting" (gradient text), description paragraph.

---

## Section 2: HTML Generation Tips

Six numbered tip cards in a grid.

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

---

## Section 3: Component Prompts

Tabbed interface with 4 component examples. Use shadcn Tabs.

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

---

## Section 4: Responsive Design Strategies

Four numbered strategy cards.

```tsx
const responsiveStrategies = [
  {
    number: 1,
    title: "Specify breakpoints",
    description: "Define exactly when layouts should change.",
    example: "Create a layout that switches from 3 columns on desktop (1024px+) to 2 columns on tablet (768px to 1023px) and 1 column on mobile (below 768px)."
  },
  {
    number: 2,
    title: "Describe mobile-specific behaviors",
    description: "Detail how elements should adapt.",
    example: "On mobile, the navigation menu should collapse into a hamburger icon that, when clicked, reveals a full-screen overlay menu with a close button in the top-right corner."
  },
  {
    number: 3,
    title: "Prioritize content for mobile",
    description: "Explain what content is most important.",
    example: "On mobile, prioritize the sign-up form by placing it above the feature list. On desktop, display them side-by-side."
  },
  {
    number: 4,
    title: "Specify touch-friendly elements",
    description: "Request appropriate sizing for touch interfaces.",
    example: "Make all buttons at least 44px tall on mobile for better touch targets, with 16px spacing between interactive elements."
  }
];
```

---

## Section 5: Device Framing

Three device frame cards (Browser, iPhone, iPad) plus a Pro Tip box and accordion with 4 implementation tips.

```tsx
const deviceFrames = [
  {
    title: "Desktop Browser Frame",
    description: "Frame your design in a browser window with traffic lights (close, minimize, maximize buttons).",
    example: "Create a landing page and frame it within a modern browser window with macOS-style traffic light buttons (red, yellow, green) in the top-left corner."
  },
  {
    title: "iPhone Frame",
    description: "Showcase mobile designs within an iPhone frame with notch and buttons.",
    example: "Design a mobile app screen for a fitness tracker, and place it inside a modern iPhone frame with the notch/Dynamic Island at the top."
  },
  {
    title: "iPad Frame",
    description: "Present tablet designs in an iPad frame with characteristic bezels.",
    example: "Create a tablet version of our dashboard and display it within an iPad Pro frame with thin bezels and rounded corners."
  }
];

const framingTips = [
  { title: "Specify exact device models", content: '"Frame this design in an iPhone 14 Pro" is better than "put this in a phone frame."' },
  { title: "Request contextual elements", content: "Include URL bars for browser frames or status bars with realistic time/battery indicators for mobile frames." },
  { title: "Add environmental context", content: '"Show the iPhone on a wooden desk with soft lighting" creates more realistic mockups.' },
  { title: "Consider angle and perspective", content: '"Show the iPad at a slight angle (15°) with a subtle shadow beneath it" adds depth to presentations.' }
];
```

---

## Section 6: Styling & Frameworks

Five tip cards about CSS frameworks and styling.

```tsx
const stylingTips = [
  { title: "Framework Selection", description: "Be explicit about CSS frameworks", example: '"Generate a contact form using Bootstrap 5 with form validation and floating labels"' },
  { title: "Class Patterns", description: "Include specific class patterns", example: '"Use Tailwind\'s container class with mx-auto and px-4 for proper spacing"' },
  { title: "Component Libraries", description: "Specify design system or component library", example: '"Create a dashboard layout using Material UI components"' },
  { title: "CSS Architecture", description: "Mention CSS architecture", example: '"Use BEM methodology for CSS class naming"' },
  { title: "Reference Known Styles", description: "Reference your favorite apps", example: '"Design a settings page in the style of Apple\'s iOS interface"' }
];
```

---

## Section 7: Typography & Fonts

See @.claude/docs/typography-section.md for full specification including:
- Font showcase with tabs (Sans-Serif, Monospace, Serif, Display)
- Typography scale reference
- Font weights guide
- Letter spacing guide
- Interactive Typography Prompt Builder
- Live preview

---

## Section 8: Animation Techniques

See @.claude/docs/animation-section.md for full specification including:
- Four technique cards (Fade-in, Slide-in, Blur, Sequenced)
- Eight interactive animation demos
- Timing & delays section
- Best practices note

---

## Section 9: JavaScript Visualization Libraries

Four library cards.

```tsx
const jsLibraries = [
  { name: "Three.js", description: "Create 3D scenes, models, and animations directly in the browser.", example: "Create a landing page with a Three.js background featuring a slow-rotating 3D model of our product." },
  { name: "COBE.js", description: "Lightweight library for creating interactive 3D globes.", example: "Add a COBE.js globe to our 'Global Presence' section that highlights our office locations with markers." },
  { name: "Vanta.js", description: "Animated backgrounds with minimal configuration.", example: "Use Vanta.js BIRDS effect as a subtle animated background for our newsletter signup section." },
  { name: "GSAP", description: "Professional-grade animation library for modern websites.", example: "Implement a staggered fade-in animation using GSAP for the features list as users scroll down the page." }
];
```

---

## Section 10: Learning Tailwind's Design System

Four educational cards.

```tsx
const tailwindConcepts = [
  { title: "Color System", description: "Tailwind uses a numeric scale for color intensity, from 50 (lightest) to 900 (darkest).", example: "Create a button with a blue-600 background that changes to blue-700 on hover, with white text." },
  { title: "Spacing System", description: "Tailwind uses a consistent spacing scale where 1 unit equals 0.25rem (4px by default).", example: "Add p-4 for padding, mt-6 for margin-top, and gap-2 between flex items." },
  { title: "Typography Scale", description: "Tailwind's font sizes range from text-xs to text-9xl, with standardized line heights.", example: "Use text-xl font-medium for headings and text-sm text-gray-600 for descriptions." },
  { title: "Responsive Design Patterns", description: "Learn Tailwind's breakpoint prefixes: sm, md, lg, xl, and 2xl.", example: "Create a grid with grid-cols-1 on mobile, md:grid-cols-2 on tablets, and lg:grid-cols-3 on desktop." }
];
```

---

## Section 11: Layout Examples

See @.claude/docs/layout-examples.md for full specification including 8 layout patterns:
- Bento Grid
- Modal Dialog
- List Layout
- Alerts
- Sidebar Navigation
- Advanced Grid Layout
- Action Bar / Toolbar
- Top Navigation Bar

---

## Section 12: Advanced Techniques

Four expert strategy cards.

```tsx
const advancedStrategies = [
  { title: "Chain your requests", description: 'Start with a basic structure, then refine: "Now add form validation to the contact form with appropriate error messages."' },
  { title: "Provide example code snippets", description: 'Share a code snippet you like: "Create a product listing page following this component structure but styled with Tailwind CSS."' },
  { title: "Use persona-based prompting", description: '"Create HTML/CSS for a pricing section as if you were an experienced UI designer specializing in SaaS products."' },
  { title: "Request accessibility features", description: '"Create a form with WCAG 2.1 AA compliance, including proper aria labels, keyboard navigation, and focus states."' }
];
```

---

## Utility Components Needed

### CopyButton
```tsx
function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button onClick={handleCopy} className="p-2 rounded-lg hover:bg-surface-light transition-colors">
      {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4 text-text-muted" />}
    </button>
  );
}
```

---

## Required Imports

```tsx
"use client";
import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { Lightbulb, Code, Layers, Package, FileCode, Smartphone, Monitor, Tablet, Copy, Check, ChevronDown } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
```

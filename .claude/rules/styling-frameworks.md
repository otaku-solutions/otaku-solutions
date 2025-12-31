# Styling & Frameworks Guide

Specification for the Styling & Frameworks section of the prompting guide page.

## Overview

Tips for specifying styling preferences, CSS frameworks, and design systems in prompts.

---

## Styling Tips Data

```tsx
interface StylingTip {
  icon: string;
  title: string;
  description: string;
  example: string;
}

const stylingTips: StylingTip[] = [
  {
    icon: "framework",
    title: "Framework Selection",
    description: "Be explicit about CSS frameworks",
    example: '"Generate a contact form using Bootstrap 5 with form validation and floating labels" is better than just "Create a contact form."'
  },
  {
    icon: "class",
    title: "Class Patterns",
    description: "Include specific class patterns",
    example: 'For Tailwind users: "Use Tailwind\'s container class with mx-auto and px-4 for proper spacing and centering."'
  },
  {
    icon: "component",
    title: "Component Libraries",
    description: "Specify design system or component library",
    example: '"Create a dashboard layout using Material UI components with a sidebar, header, and main content area."'
  },
  {
    icon: "architecture",
    title: "CSS Architecture",
    description: "Mention CSS architecture",
    example: '"Use BEM methodology for CSS class naming and organization with separate component-based stylesheets."'
  },
  {
    icon: "reference",
    title: "Reference Known Styles",
    description: "Reference your favorite apps",
    example: '"Design a settings page in the style of Apple\'s iOS interface" or "Create a music player with Spotify\'s dark theme aesthetic."'
  }
];
```

---

## Icon Mapping

```tsx
import { Code, Layers, Package, FileCode, Smartphone } from "lucide-react";

const iconMap = {
  framework: Code,
  class: Layers,
  component: Package,
  architecture: FileCode,
  reference: Smartphone
};
```

---

## Card Component

```tsx
function StylingTipCard({ tip }: { tip: StylingTip }) {
  const Icon = iconMap[tip.icon as keyof typeof iconMap];

  return (
    <div className="p-6 rounded-2xl bg-surface border border-border card-lift">
      <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-accent" />
      </div>

      <h3 className="text-lg font-semibold text-text-primary mb-1">
        {tip.title}
      </h3>

      <p className="text-text-secondary text-sm mb-4">
        {tip.description}
      </p>

      <div className="p-4 rounded-lg bg-surface-light border border-border">
        <code className="text-sm text-accent font-mono leading-relaxed">
          {tip.example}
        </code>
      </div>
    </div>
  );
}
```

---

## Section Layout

```tsx
<section className="py-24 bg-background">
  <Container>
    {/* Section Header */}
    <div className="text-center mb-12">
      <h2 className="text-3xl font-bold mb-4">Styling & Frameworks</h2>
      <p className="text-text-secondary max-w-2xl mx-auto">
        Tips for specifying styling and frameworks in your prompts for more
        accurate and consistent results.
      </p>
    </div>

    {/* Tips Grid */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {stylingTips.map((tip) => (
        <StylingTipCard key={tip.title} tip={tip} />
      ))}
    </div>
  </Container>
</section>
```

---

## Popular Frameworks Reference (Optional Enhancement)

Add a quick reference for popular frameworks:

```tsx
const frameworksReference = [
  {
    name: "Tailwind CSS",
    description: "Utility-first CSS framework",
    keywords: ["utility classes", "responsive prefixes", "JIT compiler"]
  },
  {
    name: "Bootstrap 5",
    description: "Component-based CSS framework",
    keywords: ["grid system", "components", "utilities"]
  },
  {
    name: "Material UI",
    description: "React component library following Material Design",
    keywords: ["MUI", "Material Design", "theming"]
  },
  {
    name: "shadcn/ui",
    description: "Re-usable components built with Radix and Tailwind",
    keywords: ["Radix", "accessible", "copy-paste"]
  },
  {
    name: "Chakra UI",
    description: "Simple, modular React component library",
    keywords: ["accessible", "themeable", "composable"]
  }
];

<div className="mt-12">
  <h3 className="text-xl font-bold mb-6 text-center">Popular Frameworks</h3>
  <div className="flex flex-wrap justify-center gap-4">
    {frameworksReference.map((fw) => (
      <div
        key={fw.name}
        className="px-4 py-2 rounded-full bg-surface border border-border text-sm"
      >
        <span className="font-medium text-text-primary">{fw.name}</span>
      </div>
    ))}
  </div>
</div>
```

---

## CSS Architecture Patterns Reference

```tsx
const cssArchitectures = [
  {
    name: "BEM",
    full: "Block Element Modifier",
    example: ".card__title--highlighted"
  },
  {
    name: "OOCSS",
    full: "Object-Oriented CSS",
    example: "Separate structure from skin"
  },
  {
    name: "SMACSS",
    full: "Scalable and Modular Architecture",
    example: "Base, Layout, Module, State, Theme"
  },
  {
    name: "Atomic CSS",
    full: "Single-purpose utility classes",
    example: "Similar to Tailwind approach"
  }
];
```

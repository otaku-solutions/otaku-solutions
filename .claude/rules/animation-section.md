# Animation Section Guide

Detailed specification for the Animation Techniques section of the prompting guide page.

## Overview

This section teaches users about animation prompts, including techniques, live demos, timing concepts, and best practices.

---

## Subsections

1. Animation Techniques (4 cards with examples)
2. Live Animation Demos (8 interactive demos)
3. Animation Timing & Delays
4. Best Practices Note

---

## 1. Animation Techniques

### Data Structure

```tsx
const animationTechniques = [
  {
    icon: "fade",
    title: "Fade-in Effects",
    description: "Gradually reveal elements for a subtle, elegant entrance.",
    example: "Add a simple fade-in animation to the hero section that transitions from opacity 0 to 1 over 800ms with an ease-in-out timing function."
  },
  {
    icon: "slide",
    title: "Slide-in Animations",
    description: "Move elements into position from off-screen.",
    example: "Create a slide-in animation for the sidebar that enters from the left with a transform: translateX(-100%) to translateX(0) transition."
  },
  {
    icon: "blur",
    title: "Blur Effects",
    description: "Transition from blurred to clear for a dramatic reveal.",
    example: "Apply a blur-in effect to images where they start with filter: blur(10px) and transition to filter: blur(0) when they enter the viewport."
  },
  {
    icon: "sequence",
    title: "Sequenced Animations",
    description: "Stagger animations across multiple elements.",
    example: "Create a staggered entrance for list items where each item appears 150ms after the previous one using incremental animation-delay values."
  }
];
```

### Card Component

```tsx
import { Sparkles, MoveRight, Blur, ListOrdered } from "lucide-react";

const iconMap = {
  fade: Sparkles,
  slide: MoveRight,
  blur: Blur,
  sequence: ListOrdered
};

function AnimationTechniqueCard({ technique }: { technique: typeof animationTechniques[0] }) {
  const Icon = iconMap[technique.icon as keyof typeof iconMap];

  return (
    <div className="p-6 rounded-2xl bg-surface border border-border">
      <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-accent" />
      </div>

      <h3 className="text-lg font-semibold text-text-primary mb-2">
        {technique.title}
      </h3>

      <p className="text-text-secondary text-sm mb-4">
        {technique.description}
      </p>

      <div className="p-4 rounded-lg bg-surface-light border border-border">
        <code className="text-sm text-accent font-mono">{technique.example}</code>
      </div>
    </div>
  );
}
```

---

## 2. Live Animation Demos

### Demo Data

```tsx
const animationDemos = [
  { id: "fadeIn", label: "Fade In", className: "animate-fade-in" },
  { id: "slideIn", label: "Slide In", className: "animate-slide-up" },
  { id: "bounce", label: "Bounce", className: "animate-bounce" },
  { id: "pulse", label: "Pulse", className: "animate-pulse" },
  { id: "delayed", label: "Delayed Animation", className: "animate-fade-in", delay: "500ms" },
  { id: "blur", label: "Blur Effect", className: "animate-blur-reveal" },
  { id: "rotate", label: "Rotate", className: "animate-spin" },
  { id: "sequence", label: "Sequence", isSequence: true }
];
```

### Interactive Demo Component

```tsx
"use client";
import { useState, useCallback } from "react";

function AnimationDemo({ demo }: { demo: typeof animationDemos[0] }) {
  const [key, setKey] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const triggerAnimation = useCallback(() => {
    setIsPlaying(false);
    // Force re-render to restart animation
    setTimeout(() => {
      setKey((k) => k + 1);
      setIsPlaying(true);
    }, 10);
  }, []);

  return (
    <div
      onClick={triggerAnimation}
      className="p-8 rounded-xl bg-surface border border-border cursor-pointer hover:border-border-light transition-colors"
    >
      <div
        key={key}
        className={cn(
          "w-16 h-16 rounded-lg bg-primary mx-auto",
          isPlaying && demo.className
        )}
        style={demo.delay ? { animationDelay: demo.delay } : undefined}
      />
      <p className="text-center text-sm text-text-muted mt-4">{demo.label}</p>
      <p className="text-center text-xs text-text-muted mt-1">Click to replay</p>
    </div>
  );
}
```

### Sequence Demo (Special Case)

```tsx
function SequenceDemo() {
  const [key, setKey] = useState(0);

  const triggerAnimation = () => {
    setKey((k) => k + 1);
  };

  return (
    <div
      onClick={triggerAnimation}
      className="p-8 rounded-xl bg-surface border border-border cursor-pointer hover:border-border-light transition-colors"
    >
      <div className="flex justify-center gap-2">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={`${key}-${i}`}
            className="w-4 h-16 rounded bg-accent animate-fade-in"
            style={{ animationDelay: `${i * 150}ms` }}
          />
        ))}
      </div>
      <p className="text-center text-sm text-text-muted mt-4">Sequence</p>
      <p className="text-center text-xs text-text-muted mt-1">Click to replay</p>
    </div>
  );
}
```

### Grid Layout

```tsx
<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
  {animationDemos.map((demo) =>
    demo.isSequence ? (
      <SequenceDemo key={demo.id} />
    ) : (
      <AnimationDemo key={demo.id} demo={demo} />
    )
  )}
</div>

<p className="text-center text-sm text-text-muted mt-6">
  Note: Each demo uses CSS animations with different timing functions and
  properties to create unique effects.
</p>
```

---

## 3. Animation Timing & Delays

### Data Structure

```tsx
const timingConcepts = [
  {
    number: 1,
    title: "Duration",
    description: "Set animation-duration for how long an animation takes to complete one cycle.",
    code: "animation-duration: 500ms; /* Half a second */"
  },
  {
    number: 2,
    title: "Delay",
    description: "Use animation-delay to postpone the start of an animation.",
    code: "animation-delay: 250ms; /* Quarter second delay */"
  },
  {
    number: 3,
    title: "Timing Function",
    description: "Control animation acceleration with animation-timing-function.",
    code: "animation-timing-function: ease-in-out; /* Smooth start and end */"
  },
  {
    number: 4,
    title: "Negative Delays",
    description: "Use negative animation-delay values to start an animation partway through its cycle.",
    code: "animation-delay: -2s; /* Starts 2 seconds into the animation */"
  }
];
```

### Card Component

```tsx
function TimingConceptCard({ concept }: { concept: typeof timingConcepts[0] }) {
  return (
    <div className="p-6 rounded-2xl bg-surface border border-border">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-primary font-bold text-sm">{concept.number}</span>
        </div>
        <h4 className="font-semibold text-text-primary">{concept.title}</h4>
      </div>

      <p className="text-text-secondary text-sm mb-4">{concept.description}</p>

      <div className="p-3 rounded-lg bg-surface-light border border-border font-mono text-xs text-accent">
        {concept.code}
      </div>
    </div>
  );
}
```

---

## 4. Best Practices Note

```tsx
<div className="p-6 rounded-2xl bg-accent/5 border border-accent/20">
  <div className="flex items-start gap-3">
    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
      <Lightbulb className="w-5 h-5 text-accent" />
    </div>
    <div>
      <h4 className="font-semibold text-text-primary mb-2">Animation Best Practices</h4>
      <p className="text-text-secondary text-sm">
        Keep animations subtle and purposeful. Use the{" "}
        <code className="text-accent">prefers-reduced-motion</code> media query
        to respect user preferences for reduced motion. Aim for animations under
        500ms for UI interactions to maintain responsiveness.
      </p>
    </div>
  </div>
</div>
```

---

## CSS Animations Reference

These animations are defined in `globals.css`:

```css
/* Fade in animation */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.6s ease-out forwards;
}

/* Blur reveal animation */
@keyframes blurReveal {
  from {
    filter: blur(8px);
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    filter: blur(0);
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-blur-reveal {
  animation: blurReveal 0.7s ease-out forwards;
}

/* Slide up animation */
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-slide-up {
  animation: slideUp 0.6s ease-out forwards;
}
```

---

## Complete Section Layout

```tsx
<section className="py-24 bg-background">
  <Container>
    {/* Section Header */}
    <div className="text-center mb-12">
      <h2 className="text-3xl font-bold mb-4">Animation Techniques</h2>
      <p className="text-text-secondary max-w-2xl mx-auto">
        Enhance your UI with these animation techniques that bring designs to life.
      </p>
    </div>

    {/* Animation Techniques Cards */}
    <div className="grid md:grid-cols-2 gap-6 mb-16">
      {animationTechniques.map((technique) => (
        <AnimationTechniqueCard key={technique.title} technique={technique} />
      ))}
    </div>

    {/* Animation Examples Header */}
    <h3 className="text-2xl font-bold text-center mb-8">Animation Examples</h3>

    {/* Live Demos Grid */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
      {animationDemos.map((demo) =>
        demo.isSequence ? (
          <SequenceDemo key={demo.id} />
        ) : (
          <AnimationDemo key={demo.id} demo={demo} />
        )
      )}
    </div>

    {/* Timing & Delays Header */}
    <h3 className="text-2xl font-bold text-center mb-4">Animation Timing & Delays</h3>
    <p className="text-text-secondary text-center mb-8 max-w-2xl mx-auto">
      Fine-tune your animations with precise timing and delay controls.
    </p>

    {/* Timing Concepts Grid */}
    <div className="grid md:grid-cols-2 gap-6 mb-12">
      {timingConcepts.map((concept) => (
        <TimingConceptCard key={concept.number} concept={concept} />
      ))}
    </div>

    {/* Best Practices Note */}
    <div className="max-w-3xl mx-auto">
      {/* Best practices box from above */}
    </div>
  </Container>
</section>
```

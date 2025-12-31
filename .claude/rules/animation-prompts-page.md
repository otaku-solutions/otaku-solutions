# Prompt for Animation Page

Build the "Prompt for Animation" resources page at route `/resources/animation`.

## Page Overview

A comprehensive guide teaching users how to craft effective prompts for animations and bring interfaces to life with smooth, purposeful motion.

## Page Structure

```tsx
<Navigation />
<main>
  {/* 10 sections below */}
</main>
<Footer />
```

Use `"use client"` directive and anime.js for entrance animations.

---

## Section 1: Hero

Badge with icon, headline "Prompt for Animation" (gradient text), description:
"Learn how to craft effective prompts for animations and bring your interfaces to life with smooth, purposeful motion."

Subtext: "Well-crafted animation prompts can significantly improve user experience by guiding attention, providing feedback, and adding character to your interfaces."

---

## Section 2: Introduction to Animation

Four numbered cards explaining animation fundamentals.

```tsx
const introCards = [
  {
    number: 1,
    title: "Purpose of the animation",
    description: "Is it to draw attention, show state change, provide feedback, or guide users through a process?"
  },
  {
    number: 2,
    title: "Animation properties",
    description: "Duration, timing function, delay, and intensity all affect the feel of the animation."
  },
  {
    number: 3,
    title: "Trigger events",
    description: "What causes the animation to start? Page load, user interaction, scroll position, or state changes?"
  },
  {
    number: 4,
    title: "User experience considerations",
    description: "Respect user preferences with reduced motion options, and ensure animations enhance rather than distract."
  }
];
```

---

## Section 3: Text Animation

Eight text animation technique cards with live demos and example prompts.

```tsx
const textAnimations = [
  {
    id: "character-reveal",
    title: "Character Reveal",
    description: "Reveal text character by character, creating a typing effect. Perfect for headers and introductions.",
    prompt: "Create a typing animation that reveals each character with a 50ms delay between characters for the main headline."
  },
  {
    id: "word-fade-up",
    title: "Word Fade Up",
    description: "Animate words fading in and moving upward with staggered timing, creating a smooth flowing effect.",
    prompt: "Create a staggered fade-up animation for each word in the tagline, with 100ms delay between each word, moving from 10px below to their final position."
  },
  {
    id: "letter-by-letter",
    title: "Letter by Letter",
    description: "Each letter appears one by one with a scaling effect, creating a dynamic and playful animation.",
    prompt: "Create a letter-by-letter animation that reveals each character with a subtle scale effect and 80ms staggered delay."
  },
  {
    id: "combined",
    title: "Combined Animation",
    description: "Combines fade, slide, and blur effects letter by letter for a sophisticated entrance animation.",
    prompt: "Create a complex animation that fades in, slides up, and reduces blur for each letter with a 60ms staggered delay between characters."
  },
  {
    id: "gradient-text",
    title: "Gradient Text",
    description: "Apply animated gradient backgrounds to text for an eye-catching effect that draws attention.",
    prompt: "Apply a moving gradient background from blue to purple to the main heading, with the gradient animating horizontally over 3 seconds in a loop."
  },
  {
    id: "blur-transition",
    title: "Blur Transition",
    description: "Transition between text blur states for subtle motion effects or to indicate loading/processing.",
    prompt: "Create a text transition that blurs from 0 to 5px and back when switching between content states, with a 400ms transition duration."
  },
  {
    id: "clipped-slide",
    title: "Clipped Slide In",
    description: "Text gradually reveals through a clipping mask while sliding into position, creating a dynamic reveal effect.",
    prompt: "Create a text animation that slides in with a clipping mask effect that reveals the text from left to right over 800ms with an ease-out timing function."
  },
  {
    id: "3d-transform",
    title: "3D Transform",
    description: "Text rotates and transforms in 3D space, creating an immersive depth effect that catches attention.",
    prompt: "Apply a 3D transformation to heading text that rotates around the Y-axis with proper perspective, creating a realistic 3D flip effect with 700ms duration."
  }
];
```

### Pro Tip Box for Text Animation
```tsx
<div className="p-6 rounded-2xl bg-primary/5 border border-primary/20">
  <h4 className="font-semibold mb-2">Pro Tip: Text Animation Considerations</h4>
  <p className="text-text-secondary text-sm">
    Keep text animations subtle and brief to avoid distracting users from your content.
    Ensure animated text remains readable throughout the animation. For longer texts,
    animate only headings or key phrases rather than entire paragraphs.
  </p>
</div>
```

---

## Section 4: Card Animation

Four card animation patterns with interactive demos.

```tsx
const cardAnimations = [
  {
    id: "hover-scale",
    title: "Hover Scale Effect",
    description: "A subtle scale effect on hover creates a sense of elevation and interactivity.",
    prompt: "Add a hover effect to product cards that scales them to 1.05x their size and adds a subtle shadow with a smooth 300ms transition.",
    interactive: true
  },
  {
    id: "tilt",
    title: "Tilt Effect",
    description: "A 3D tilt effect that follows the cursor creates an immersive, interactive feel.",
    prompt: "Create a 3D tilt effect for feature cards that responds to cursor position, with a maximum rotation of 10 degrees and a subtle shadow that shifts with the tilt angle.",
    interactive: true
  },
  {
    id: "staggered-entrance",
    title: "Staggered Entrance",
    description: "Cards that enter the view in sequence create a dynamic, orchestrated feel.",
    prompt: "Implement a staggered entrance animation for testimonial cards where each card fades in and moves up with a 100ms delay between each card.",
    interactive: true
  },
  {
    id: "flip",
    title: "Flip Card",
    description: "Flip cards reveal additional information or functionality with a 3D rotation effect.",
    prompt: "Create flip cards that rotate 180 degrees on hover to reveal additional information on the back side, with a smooth 3D rotation effect.",
    interactive: true
  }
];
```

### Card Animation Best Practices Box
```tsx
<div className="p-6 rounded-2xl bg-accent/5 border border-accent/20">
  <h4 className="font-semibold mb-2">Card Animation Best Practices</h4>
  <p className="text-text-secondary text-sm">
    Keep animations subtle and brief (under 300ms) for hover effects. Ensure accessibility
    by not relying solely on hover for critical actions. Use hardware-accelerated properties
    like transform and opacity for smoother animations.
  </p>
</div>
```

---

## Section 5: Button Animation

Six button animation patterns with interactive demos.

```tsx
const buttonAnimations = [
  {
    id: "scale-color",
    title: "Scale & Color",
    label: "Hover Me",
    description: "Combines subtle scale change with color shift for clear feedback.",
    prompt: "Create a button that scales to 1.05x size and shifts from blue-500 to blue-600 on hover with a 250ms transition."
  },
  {
    id: "ripple",
    title: "Ripple Effect",
    label: "Click Me",
    description: "Creates a ripple effect that radiates from the click point.",
    prompt: "Add a Material Design-inspired ripple effect that expands from the click point outward with a subtle fade-out animation."
  },
  {
    id: "border",
    title: "Border Animation",
    label: "Hover Me",
    description: "Animated border that moves around the button perimeter.",
    prompt: "Create a button with an animated border that appears to draw around the button's perimeter on hover, taking 1 second to complete the animation."
  },
  {
    id: "icon-slide",
    title: "Icon Slide",
    label: "Submit",
    icon: "→",
    description: "Text and icon slide into new positions on hover.",
    prompt: "Create a button where the text slides left and an arrow icon appears from the right on hover, with a smooth 300ms transition."
  },
  {
    id: "pulse",
    title: "Pulse Effect",
    label: "Action Required",
    description: "Pulsing glow effect that draws attention to important actions.",
    prompt: "Add a pulsing glow effect to the CTA button that expands and fades out repeatedly to draw attention to important actions."
  },
  {
    id: "loading",
    title: "Loading State",
    label: "Submit",
    description: "Transitions from text to spinner to indicate processing.",
    prompt: "Create a button that shows a loading spinner when clicked, with text fading out and spinner fading in during the loading state."
  }
];
```

### Button Animation Best Practices Box
```tsx
<div className="p-6 rounded-2xl bg-accent/5 border border-accent/20">
  <h4 className="font-semibold mb-2">Button Animation Best Practices</h4>
  <p className="text-text-secondary text-sm">
    Keep animations quick (under 300ms) to maintain perceived performance. Provide immediate
    visual feedback on click/tap. Ensure animations don't delay the actual functionality or
    form submission. For loading states, keep users informed about progress to reduce perceived wait time.
  </p>
</div>
```

---

## Section 6: Alert Animation

Four alert animation patterns with interactive demos.

```tsx
const alertAnimations = [
  {
    id: "slide-down",
    title: "Slide Down Alert",
    description: "Alert slides down from the top of the container and automatically dismisses.",
    prompt: "Create a success alert that slides down from the top of the page, remains visible for 5 seconds, then slides back up and out of view."
  },
  {
    id: "fade-shake",
    title: "Fade & Shake Alert",
    description: "Alert fades in with a shake animation to draw attention to critical errors.",
    prompt: "Create an error alert that fades in and shakes horizontally three times to draw attention to critical errors or warnings."
  },
  {
    id: "toast",
    title: "Toast Notification",
    description: "Toast notification slides in from the right with an auto-dismiss progress indicator.",
    prompt: "Create a toast notification that slides in from the right edge, shows a progress bar indicating how long until it auto-dismisses, then slides out to the right."
  },
  {
    id: "stacked",
    title: "Stacked Alerts",
    description: "Multiple alerts stack visually, with newest alerts pushing older ones upward.",
    prompt: "Create a system for stacked notifications where new alerts appear at the bottom and push existing alerts upward, with animations for both entrance and exit."
  }
];
```

### Alert Animation Best Practices Box
```tsx
<div className="p-6 rounded-2xl bg-accent/5 border border-accent/20">
  <h4 className="font-semibold mb-2">Alert Animation Best Practices</h4>
  <p className="text-text-secondary text-sm">
    Match animation style to the alert's importance (subtle for information, more noticeable
    for warnings/errors). Use auto-dismiss for non-critical alerts, but keep error messages
    visible until acknowledged. Provide a visual or accessible indicator of the remaining time
    for auto-dismissing alerts. Ensure alerts are accessible to screen readers by using
    appropriate ARIA roles and attributes.
  </p>
</div>
```

---

## Section 7: Animation Timing

Two subsections: Easing Functions and Duration Guidelines.

### Easing Functions Demo

```tsx
const easingFunctions = [
  { name: "Linear", value: "linear" },
  { name: "Ease", value: "ease" },
  { name: "Ease-in-out", value: "ease-in-out" },
  { name: "Bounce", value: "cubic-bezier(0.68, -0.55, 0.265, 1.55)" }
];
```

Example prompt: "Apply an ease-in-out timing function to create smooth, natural movement for UI elements that slide into view, with acceleration at the start and deceleration at the end."

### Duration Guidelines

```tsx
const durationGuidelines = [
  { label: "Ultra-fast (100ms)", usage: "Micro-interactions" },
  { label: "Fast (200-300ms)", usage: "Hover effects, buttons" },
  { label: "Medium (400-600ms)", usage: "Modals, alerts" },
  { label: "Slow (700ms-1s)", usage: "Page transitions" }
];
```

Example prompt: "Use short durations (150-250ms) for button hover effects to maintain responsiveness, and longer durations (400-500ms) for entrance animations to create emphasis."

### Animation Timing Best Practices Box
```tsx
<div className="p-6 rounded-2xl bg-accent/5 border border-accent/20">
  <h4 className="font-semibold mb-2">Animation Timing Best Practices</h4>
  <p className="text-text-secondary text-sm">
    Match the timing function to the animation's purpose. Use shorter durations for small
    elements and micro-interactions. Consider user expectation - important actions should
    feel responsive, not delayed. Test animations on both fast and slow devices to ensure
    performance. For complex animations, use easing functions that feel natural rather than mechanical.
  </p>
</div>
```

---

## Section 8: Animation Examples

Eight clickable animation demo boxes (same pattern as prompting page).

```tsx
const animationExamples = [
  { id: "fadeIn", label: "Fade In" },
  { id: "slideIn", label: "Slide In" },
  { id: "bounce", label: "Bounce" },
  { id: "pulse", label: "Pulse" },
  { id: "delayed", label: "Delayed Animation" },
  { id: "blur", label: "Blur Effect" },
  { id: "rotate", label: "Rotate" },
  { id: "sequence", label: "Sequence" }
];
```

Note: "These examples demonstrate common animation patterns using CSS keyframes with different timing functions."

### Performance Tips Box
```tsx
<div className="p-6 rounded-2xl bg-primary/5 border border-primary/20">
  <h4 className="font-semibold mb-2">Animation Performance Tips</h4>
  <p className="text-text-secondary text-sm">
    For optimal performance, animate only transform and opacity properties when possible.
    These properties can be hardware-accelerated and don't trigger layout recalculations.
    Avoid animating properties like width, height, or margin that cause layout reflows.
  </p>
</div>
```

---

## Section 9: Animation Prompt Builder

Interactive builder with controls for customizing animation prompts.

### Controls

```tsx
const animationTypes = ["Fade", "Slide", "Scale", "Rotate", "Blur"];
const easingOptions = ["Linear", "Ease", "Ease In", "Ease Out", "Ease In-Out", "Bounce"];
const iterationOptions = [
  { value: 1, label: "Once" },
  { value: 2, label: "Twice" },
  { value: 3, label: "Thrice" },
  { value: "infinite", label: "Infinite", symbol: "∞" }
];
const directionOptions = ["Normal", "Reverse", "Alternate", "Alt-Rev"];
```

### Builder State

```tsx
const [animationType, setAnimationType] = useState("Fade");
const [duration, setDuration] = useState(800); // 100-2000ms
const [delay, setDelay] = useState(0); // 0-1000ms
const [easing, setEasing] = useState("Ease In-Out");
const [iterations, setIterations] = useState(1);
const [direction, setDirection] = useState("Normal");
const [intensity, setIntensity] = useState([0, 1]); // from-to values
```

### Generated Prompt Template

```tsx
const generatePrompt = () => {
  return `Create a ${animationType.toLowerCase()} animation for all elements on the page that transitions from opacity ${intensity[0]} to ${intensity[1]} over ${duration}ms with ${easing.toLowerCase()} timing function and a ${delay}ms delay`;
};
```

### Live Preview
Show animated preview element that updates as user changes settings. Include "Replay Animation" button.

### Builder Tips Box
```tsx
<div className="p-6 rounded-2xl bg-accent/5 border border-accent/20">
  <h4 className="font-semibold mb-2">Prompt Builder Tips</h4>
  <p className="text-text-secondary text-sm">
    Be specific about what elements should animate. Combine animation types for more complex
    effects. Consider the context and purpose of the animation when selecting parameters.
    Adjust the settings to match the desired attention level and impact.
  </p>
</div>
```

---

## Section 10: Example Animation Prompts

Six detailed example prompts with tags.

```tsx
const examplePrompts = [
  {
    title: "Hero Section Entrance",
    prompt: "Create a staggered entrance animation for the hero section where the heading fades in and slides up from 20px below, followed by the subheading 200ms later, and finally the CTA button 300ms after that. Use an ease-out timing function with a 600ms duration.",
    tags: ["fade in", "slide up", "staggered", "ease-out"]
  },
  {
    title: "Page Transition",
    prompt: "Create a smooth page transition effect where the current page fades out while sliding slightly to the left (transform: translateX(-20px)), and the new page fades in while sliding from the right (transform: translateX(20px) to 0). Use a 350ms duration with ease-in-out timing.",
    tags: ["fade", "slide", "page transition"]
  },
  {
    title: "Interactive Button Animation",
    prompt: "Add a multi-state animation to call-to-action buttons where on hover, the button scales to 1.03x with a subtle shadow increase (box-shadow: 0 4px 12px rgba(0,0,0,0.1)), and on click, it scales down to 0.98x momentarily before returning to hover state. Use a quick 150ms duration for click and 200ms for hover with ease timing.",
    tags: ["scale", "hover", "click", "multi-state"]
  },
  {
    title: "Loading Animation",
    prompt: "Create a loading animation using three dots that fade and scale in sequence. Each dot should scale from 0.5 to 1.2 and back while fading from 0.2 to 1 opacity, with a 200ms delay between each dot. The animation should loop infinitely to indicate ongoing loading.",
    tags: ["loading", "scale", "fade", "infinite"]
  },
  {
    title: "Card Hover Effects",
    prompt: "Add hover animations to feature cards where the card subtly elevates (transform: translateY(-5px)) with an increased shadow, while the icon within the card scales up to 1.1x and changes color. The card background should also have a subtle gradient shift effect. Implement with a 300ms transition using ease-out timing.",
    tags: ["hover", "multi-property", "translate", "gradient"]
  },
  {
    title: "Scroll-Triggered Animations",
    prompt: "Implement scroll-triggered animations for content sections where elements slide in from different directions as they enter the viewport. Left side content should slide in from left (-30px), right side content from right (30px), and center content should fade in while moving up from 20px below. Use Intersection Observer with a 0.1 threshold and 600ms animation duration.",
    tags: ["scroll", "slide", "fade", "directional"]
  }
];
```

### Customizing Tips Box
```tsx
<div className="p-6 rounded-2xl bg-accent/5 border border-accent/20">
  <h4 className="font-semibold mb-2">Customizing Example Prompts</h4>
  <p className="text-text-secondary text-sm">
    Use these examples as templates, adapting the specific values, timing, and properties
    to match your project needs. Combine elements from different examples to create complex
    animation systems. Always consider performance impact and accessibility when implementing animations.
  </p>
</div>
```

---

## Required Imports

```tsx
"use client";
import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import {
  Sparkles, Play, Pause, RotateCcw, Copy, Check,
  MousePointer, Zap, Bell, Clock, Type, CreditCard,
  AlertCircle, Layers
} from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
```

---

## Interactive Demo Components Needed

### Text Animation Demos
Each text animation type needs a live demo component that shows the animation in action.

### Card Animation Demos
- Hover Scale: Card that scales on hover
- Tilt Effect: Card that tilts based on cursor position (use mouse tracking)
- Staggered Entrance: Multiple cards that animate in sequence
- Flip Card: Card with front/back that flips on hover

### Button Animation Demos
Each button type needs a working demo with the actual animation effect.

### Alert Animation Demos
- Include "Show Alert" buttons that trigger the animations
- Alerts should auto-dismiss or be dismissible

### Animation Prompt Builder
Full interactive component with:
- Radio/button groups for animation type
- Sliders for duration, delay, intensity
- Select dropdowns for easing, iterations, direction
- Live preview area
- Generated prompt text with copy button
- Replay button

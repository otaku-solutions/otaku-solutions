# Device Framing Guide

Specification for the Device Framing section of the prompting guide page.

## Overview

Teaches users how to request UI mockups framed within device containers for more realistic presentations.

---

## Frame Types

### Data Structure

```tsx
interface DeviceFrame {
  id: string;
  title: string;
  description: string;
  example: string;
  icon: "monitor" | "smartphone" | "tablet";
}

const deviceFrames: DeviceFrame[] = [
  {
    id: "browser",
    title: "Desktop Browser Frame",
    description: "Frame your design in a browser window with traffic lights (close, minimize, maximize buttons).",
    example: "Create a landing page and frame it within a modern browser window with macOS-style traffic light buttons (red, yellow, green) in the top-left corner.",
    icon: "monitor"
  },
  {
    id: "iphone",
    title: "iPhone Frame",
    description: "Showcase mobile designs within an iPhone frame with notch and buttons.",
    example: "Design a mobile app screen for a fitness tracker, and place it inside a modern iPhone frame with the notch/Dynamic Island at the top.",
    icon: "smartphone"
  },
  {
    id: "ipad",
    title: "iPad Frame",
    description: "Present tablet designs in an iPad frame with characteristic bezels.",
    example: "Create a tablet version of our dashboard and display it within an iPad Pro frame with thin bezels and rounded corners.",
    icon: "tablet"
  }
];
```

---

## Frame Card Component

```tsx
import { Monitor, Smartphone, Tablet } from "lucide-react";

const iconMap = {
  monitor: Monitor,
  smartphone: Smartphone,
  tablet: Tablet
};

function DeviceFrameCard({ frame }: { frame: DeviceFrame }) {
  const Icon = iconMap[frame.icon];

  return (
    <div className="p-6 rounded-2xl bg-surface border border-border">
      <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-primary" />
      </div>

      <h3 className="text-lg font-semibold text-text-primary mb-2">
        {frame.title}
      </h3>

      <p className="text-text-secondary text-sm mb-4">
        {frame.description}
      </p>

      <div className="p-4 rounded-lg bg-surface-light border border-border">
        <code className="text-sm text-accent font-mono">{frame.example}</code>
      </div>
    </div>
  );
}
```

---

## Pro Tip Box

```tsx
<div className="p-6 rounded-2xl bg-primary/5 border border-primary/20">
  <div className="flex items-start gap-3">
    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
      <Lightbulb className="w-5 h-5 text-primary" />
    </div>
    <div>
      <h4 className="font-semibold text-text-primary mb-2">Pro Tip</h4>
      <p className="text-text-secondary text-sm">
        When requesting device frames, include details about the device's
        environment to make mockups more realistic. For example, specify
        desktop wallpaper for browser frames, or add reflections and shadows
        to mobile devices.
      </p>
    </div>
  </div>
</div>
```

---

## Implementation Tips (Accordion)

```tsx
const framingTips = [
  {
    title: "Specify exact device models",
    content: '"Frame this design in an iPhone 14 Pro" is better than "put this in a phone frame."'
  },
  {
    title: "Request contextual elements",
    content: "Include URL bars for browser frames or status bars with realistic time/battery indicators for mobile frames."
  },
  {
    title: "Add environmental context",
    content: '"Show the iPhone on a wooden desk with soft lighting" creates more realistic mockups.'
  },
  {
    title: "Consider angle and perspective",
    content: '"Show the iPad at a slight angle (15°) with a subtle shadow beneath it" adds depth to presentations.'
  }
];

<Accordion type="single" collapsible className="w-full">
  {framingTips.map((tip, index) => (
    <AccordionItem key={index} value={`item-${index}`}>
      <AccordionTrigger className="text-left">
        <div className="flex items-center gap-3">
          <span className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center text-xs text-accent font-medium">
            {index + 1}
          </span>
          {tip.title}
        </div>
      </AccordionTrigger>
      <AccordionContent className="text-text-secondary pl-9">
        {tip.content}
      </AccordionContent>
    </AccordionItem>
  ))}
</Accordion>
```

---

## Section Layout

```tsx
<section className="py-24 bg-surface/50">
  <Container>
    {/* Section Header */}
    <div className="text-center mb-12">
      <h2 className="text-3xl font-bold mb-4">Device Framing</h2>
      <p className="text-text-secondary max-w-2xl mx-auto">
        For more realistic mockups, request your UI to be framed within
        appropriate device containers.
      </p>
    </div>

    {/* Device Frame Cards */}
    <div className="grid md:grid-cols-3 gap-6 mb-12">
      {deviceFrames.map((frame) => (
        <DeviceFrameCard key={frame.id} frame={frame} />
      ))}
    </div>

    {/* Pro Tip */}
    <div className="max-w-3xl mx-auto mb-12">
      {/* Pro tip box */}
    </div>

    {/* Implementation Tips */}
    <div className="max-w-3xl mx-auto">
      <h3 className="text-xl font-bold mb-6">Framing Implementation Tips</h3>
      {/* Accordion */}
    </div>
  </Container>
</section>
```

---

## Visual Device Preview (Optional Enhancement)

Create simple CSS device frames for visual previews:

```tsx
function BrowserFramePreview() {
  return (
    <div className="rounded-lg bg-surface border border-border overflow-hidden">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-3 py-2 bg-surface-light border-b border-border">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-destructive/60" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
          <div className="w-3 h-3 rounded-full bg-success/60" />
        </div>
        <div className="flex-1 mx-4">
          <div className="h-5 rounded bg-surface border border-border" />
        </div>
      </div>
      {/* Content */}
      <div className="h-32 bg-gradient-to-br from-primary/10 to-accent/10" />
    </div>
  );
}

function PhoneFramePreview() {
  return (
    <div className="w-24 mx-auto">
      <div className="rounded-2xl bg-surface border-4 border-border overflow-hidden">
        {/* Notch */}
        <div className="flex justify-center py-1 bg-surface-light">
          <div className="w-12 h-4 rounded-full bg-border" />
        </div>
        {/* Content */}
        <div className="h-40 bg-gradient-to-br from-primary/10 to-accent/10" />
        {/* Home indicator */}
        <div className="flex justify-center py-2 bg-surface-light">
          <div className="w-10 h-1 rounded-full bg-border" />
        </div>
      </div>
    </div>
  );
}

function TabletFramePreview() {
  return (
    <div className="w-40 mx-auto">
      <div className="rounded-xl bg-surface border-4 border-border overflow-hidden">
        <div className="h-24 bg-gradient-to-br from-primary/10 to-accent/10" />
      </div>
    </div>
  );
}
```

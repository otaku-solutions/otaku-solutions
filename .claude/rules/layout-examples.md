# Layout Examples Guide

Detailed specification for the Layout Examples section of the prompting guide page.

## Overview

Visual showcase of common UI layout patterns with preview mockups and sample prompts.

---

## Layout Types

1. Bento Grid
2. Modal Dialog
3. List Layout
4. Alerts (multiple variants)
5. Sidebar Navigation
6. Advanced Grid Layout
7. Action Bar / Toolbar
8. Top Navigation Bar

---

## Layout Data Structure

```tsx
interface LayoutExample {
  id: string;
  title: string;
  description: string;
  prompt: string;
  preview: React.ReactNode;
}
```

---

## Layout Preview Component

```tsx
function LayoutPreview({ layout }: { layout: LayoutExample }) {
  return (
    <div className="rounded-2xl bg-surface border border-border overflow-hidden card-lift">
      {/* Preview area */}
      <div className="p-6 bg-surface-light min-h-[200px] flex items-center justify-center">
        {layout.preview}
      </div>

      {/* Info area */}
      <div className="p-4 border-t border-border">
        <h4 className="font-semibold text-text-primary mb-1">{layout.title}</h4>
        <p className="text-sm text-text-secondary">{layout.description}</p>
      </div>
    </div>
  );
}
```

---

## Individual Layout Previews

### 1. Bento Grid

```tsx
const BentoGridPreview = () => (
  <div className="grid grid-cols-4 grid-rows-2 gap-2 w-full max-w-xs h-32">
    <div className="col-span-2 row-span-2 bg-primary/20 rounded-lg" />
    <div className="bg-accent/20 rounded-lg" />
    <div className="bg-accent/20 rounded-lg" />
    <div className="col-span-2 bg-primary/10 rounded-lg" />
  </div>
);

const bentoGrid: LayoutExample = {
  id: "bento",
  title: "Bento Grid",
  description: "Design a bento grid layout with mixed sized cells using grid-column-span and grid-row-span.",
  prompt: "Design a bento grid layout with mixed sized cells using grid-column-span and grid-row-span. Make the featured item larger than others.",
  preview: <BentoGridPreview />
};
```

### 2. Modal Dialog

```tsx
const ModalPreview = () => (
  <div className="w-full max-w-xs">
    <div className="bg-surface rounded-xl border border-border p-4 shadow-lg">
      <div className="flex justify-between items-center mb-3">
        <div className="h-3 w-20 bg-text-muted/20 rounded" />
        <div className="w-5 h-5 rounded bg-text-muted/20 flex items-center justify-center text-xs text-text-muted">
          ×
        </div>
      </div>
      <div className="h-2 w-full bg-text-muted/10 rounded mb-2" />
      <div className="h-2 w-3/4 bg-text-muted/10 rounded mb-4" />
      <div className="flex gap-2 justify-end">
        <div className="h-6 w-16 bg-surface-light rounded" />
        <div className="h-6 w-16 bg-primary rounded" />
      </div>
    </div>
  </div>
);

const modalDialog: LayoutExample = {
  id: "modal",
  title: "Modal Dialog",
  description: "Build a modal dialog with header, body, and footer with close button and overlay.",
  prompt: "Build a modal dialog with header, body, and footer. Include a close button and overlay backdrop with a fade-in animation.",
  preview: <ModalPreview />
};
```

### 3. List Layout

```tsx
const ListPreview = () => (
  <div className="w-full max-w-xs space-y-2">
    {[1, 2, 3].map((i) => (
      <div
        key={i}
        className="flex items-center gap-3 p-3 rounded-lg bg-surface border border-border"
      >
        <div className="w-8 h-8 rounded-full bg-accent/20" />
        <div className="flex-1">
          <div className="h-2.5 w-20 bg-text-muted/20 rounded mb-1" />
          <div className="h-2 w-28 bg-text-muted/10 rounded" />
        </div>
        <div className="text-text-muted">→</div>
      </div>
    ))}
  </div>
);

const listLayout: LayoutExample = {
  id: "list",
  title: "List Layout",
  description: "Create a list layout with avatar images, name, description, and chevron icons.",
  prompt: "Create a list layout with avatar images, name, description, and chevron icons. Add subtle hover effects.",
  preview: <ListPreview />
};
```

### 4. Alerts

```tsx
const AlertsPreview = () => (
  <div className="w-full max-w-xs space-y-2">
    <div className="flex items-center gap-2 p-3 rounded-lg bg-success/10 border border-success/20">
      <div className="w-4 h-4 rounded-full bg-success" />
      <div className="flex-1 h-2 bg-success/20 rounded" />
      <span className="text-success text-xs">×</span>
    </div>
    <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
      <div className="w-4 h-4 rounded-full bg-destructive" />
      <div className="flex-1 h-2 bg-destructive/20 rounded" />
      <span className="text-destructive text-xs">×</span>
    </div>
  </div>
);

const alerts: LayoutExample = {
  id: "alerts",
  title: "Alerts",
  description: "Design alert components with success, error, warning, and info variants.",
  prompt: "Design alert components with success, error, warning, and info variants. Include an icon, message, and dismiss button.",
  preview: <AlertsPreview />
};
```

### 5. Sidebar Navigation

```tsx
const SidebarPreview = () => (
  <div className="flex w-full max-w-xs h-32 rounded-lg overflow-hidden border border-border">
    {/* Sidebar */}
    <div className="w-16 bg-surface border-r border-border p-2 space-y-2">
      <div className="w-full h-6 rounded bg-primary/20" />
      <div className="w-full h-6 rounded bg-surface-light" />
      <div className="w-full h-6 rounded bg-surface-light" />
    </div>
    {/* Main content */}
    <div className="flex-1 bg-surface-light p-3">
      <div className="h-3 w-20 bg-text-muted/20 rounded mb-2" />
      <div className="h-2 w-full bg-text-muted/10 rounded mb-1" />
      <div className="h-2 w-3/4 bg-text-muted/10 rounded" />
    </div>
  </div>
);

const sidebarNav: LayoutExample = {
  id: "sidebar",
  title: "Sidebar Navigation",
  description: "Create a dashboard layout with fixed-width sidebar navigation and main content area.",
  prompt: "Create a dashboard layout with fixed-width sidebar navigation, active state indicators, and a main content area.",
  preview: <SidebarPreview />
};
```

### 6. Advanced Grid Layout

```tsx
const AdvancedGridPreview = () => (
  <div className="grid grid-cols-3 grid-rows-3 gap-1.5 w-full max-w-xs h-32">
    <div className="col-span-2 bg-primary/20 rounded" />
    <div className="row-span-2 bg-accent/20 rounded" />
    <div className="bg-primary/10 rounded" />
    <div className="bg-accent/10 rounded" />
    <div className="col-span-2 bg-primary/15 rounded" />
    <div className="bg-accent/15 rounded" />
  </div>
);

const advancedGrid: LayoutExample = {
  id: "advanced-grid",
  title: "Advanced Grid Layout",
  description: "Create a responsive grid layout with various cell sizes using grid-template-areas.",
  prompt: "Create a responsive grid layout with various cell sizes using grid-template-areas for complex content organization.",
  preview: <AdvancedGridPreview />
};
```

### 7. Action Bar / Toolbar

```tsx
const ToolbarPreview = () => (
  <div className="w-full max-w-xs">
    <div className="flex items-center gap-2 p-2 rounded-lg bg-surface border border-border">
      <div className="flex gap-1">
        <div className="w-6 h-6 rounded bg-surface-light" />
        <div className="w-6 h-6 rounded bg-surface-light" />
        <div className="w-6 h-6 rounded bg-surface-light" />
      </div>
      <div className="w-px h-5 bg-border" />
      <div className="flex gap-1">
        <div className="w-6 h-6 rounded bg-surface-light" />
        <div className="w-6 h-6 rounded bg-surface-light" />
      </div>
      <div className="flex-1" />
      <div className="w-16 h-6 rounded bg-primary" />
    </div>
  </div>
);

const toolbar: LayoutExample = {
  id: "toolbar",
  title: "Action Bar / Toolbar",
  description: "Build an action bar with formatting controls, dividers, and primary action button.",
  prompt: "Build an action bar with formatting controls, dividers, and primary action button for content editing interfaces.",
  preview: <ToolbarPreview />
};
```

### 8. Top Navigation Bar

```tsx
const TopNavPreview = () => (
  <div className="w-full max-w-xs">
    <div className="flex items-center justify-between p-3 rounded-lg bg-surface border border-border">
      <div className="w-8 h-8 rounded bg-primary/20" />
      <div className="flex gap-4">
        <div className="w-10 h-2 rounded bg-text-muted/20" />
        <div className="w-10 h-2 rounded bg-text-muted/20" />
        <div className="w-10 h-2 rounded bg-text-muted/20" />
      </div>
      <div className="flex gap-2">
        <div className="w-14 h-6 rounded bg-surface-light" />
        <div className="w-14 h-6 rounded bg-primary" />
      </div>
    </div>
  </div>
);

const topNav: LayoutExample = {
  id: "topnav",
  title: "Top Navigation Bar",
  description: "Design a responsive navigation bar with logo, menu links, and user profile.",
  prompt: "Design a responsive navigation bar with logo, menu links, and user profile. Include dropdown menus and a mobile hamburger toggle.",
  preview: <TopNavPreview />
};
```

---

## All Layouts Array

```tsx
const layoutExamples: LayoutExample[] = [
  bentoGrid,
  modalDialog,
  listLayout,
  alerts,
  sidebarNav,
  advancedGrid,
  toolbar,
  topNav
];
```

---

## Section Layout

```tsx
<section className="py-24 bg-background">
  <Container>
    {/* Section Header */}
    <div className="text-center mb-12">
      <h2 className="text-3xl font-bold mb-4">Layout Examples</h2>
      <p className="text-text-secondary max-w-2xl mx-auto">
        These visual examples demonstrate common UI layout patterns you can
        request in your prompts.
      </p>
    </div>

    {/* Layout Grid */}
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      {layoutExamples.map((layout) => (
        <LayoutPreview key={layout.id} layout={layout} />
      ))}
    </div>

    {/* Note */}
    <div className="max-w-3xl mx-auto">
      <div className="p-6 rounded-2xl bg-surface border border-border">
        <p className="text-text-secondary text-sm">
          When requesting layouts, specify details like spacing, corner radius,
          shadows, and interactions. For responsive designs, mention how layouts
          should adapt across different screen sizes.
        </p>
      </div>
    </div>
  </Container>
</section>
```

---

## Hover Effects

Add interactivity to the layout previews:

```tsx
// In LayoutPreview component
<div className="rounded-2xl bg-surface border border-border overflow-hidden group cursor-pointer transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
  {/* Preview area */}
  <div className="p-6 bg-surface-light min-h-[200px] flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.02]">
    {layout.preview}
  </div>

  {/* Info area - shows prompt on hover */}
  <div className="p-4 border-t border-border">
    <h4 className="font-semibold text-text-primary mb-1">{layout.title}</h4>
    <p className="text-sm text-text-secondary group-hover:hidden">
      {layout.description}
    </p>
    <p className="text-sm text-accent font-mono hidden group-hover:block">
      {layout.prompt}
    </p>
  </div>
</div>
```

---

## Expandable Layout Detail (Optional)

For a more detailed view, use a dialog or accordion:

```tsx
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

function LayoutPreviewWithDialog({ layout }: { layout: LayoutExample }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="rounded-2xl bg-surface border border-border overflow-hidden cursor-pointer card-lift">
          {/* Preview content */}
        </div>
      </DialogTrigger>

      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{layout.title}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="p-8 rounded-xl bg-surface-light flex items-center justify-center">
            {layout.preview}
          </div>

          <div>
            <h4 className="font-medium mb-2">Sample Prompt</h4>
            <div className="p-4 rounded-lg bg-surface border border-border">
              <code className="text-sm text-accent font-mono">{layout.prompt}</code>
            </div>
          </div>

          <CopyButton text={layout.prompt} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
```

# Prompt for Layout Page

Build the "Prompt for Layout" resources page at route `/resources/layout`.

## Page Overview

A comprehensive guide teaching users how to craft effective prompts for layouts and create professional, responsive designs that work across all devices.

## Page Structure

```tsx
<Navigation />
<main>
  {/* 9 sections below */}
</main>
<Footer />
```

Use `"use client"` directive and anime.js for entrance animations.

---

## Section 1: Hero

Badge with icon, headline "Prompt for Layout" (gradient text), description:
"Learn how to craft effective prompts for layouts and get better results with Aura's AI-powered design tools."

Subtext: "Well-structured layout prompts are essential for creating professional, responsive designs that work across all devices. This guide helps you create effective layout instructions for optimal results."

---

## Section 2: Responsive Design

Four numbered cards for fundamentals, plus a note box, plus four responsive pattern cards.

### Responsive Design Fundamentals

```tsx
const responsiveFundamentals = [
  {
    number: 1,
    title: "Mobile-first approach",
    description: "Always design for mobile first, then expand to larger screens.",
    prompt: "Create a mobile-first layout that starts as a single column on phones (under 640px) and expands to a two-column grid on tablets and desktops."
  },
  {
    number: 2,
    title: "Specify breakpoints",
    description: "Define exactly when layouts should change based on common device sizes.",
    prompt: "Create a hero section with text and image that switches from stacked (mobile) to side-by-side at 768px, with appropriate spacing adjustments at each breakpoint."
  },
  {
    number: 3,
    title: "Content priority",
    description: "Specify which content is most important and how it should be prioritized on smaller screens.",
    prompt: "Design a product page where the purchase button is more prominent on mobile, appearing right after the product title and before the detailed description."
  },
  {
    number: 4,
    title: "Navigation transformation",
    description: "Describe how navigation should transform across different devices.",
    prompt: "Create a navigation system that's a full-width horizontal menu on desktop (1024px+), a condensed horizontal menu on tablet (768px-1023px), and a hamburger menu with slide-out drawer on mobile (below 768px)."
  }
];
```

### Important Considerations Box

```tsx
<div className="p-6 rounded-2xl bg-primary/5 border border-primary/20">
  <h4 className="font-semibold mb-2">Important Considerations</h4>
  <p className="text-text-secondary text-sm">
    When requesting responsive layouts, be explicit about how elements should adapt.
    Don't just say "make it responsive" - specify exactly how the layout should change
    at different screen sizes.
  </p>
</div>
```

### Common Responsive Patterns

Four pattern cards with visual diagrams showing the pattern.

```tsx
const responsivePatterns = [
  {
    id: "column-drop",
    title: "Column Drop",
    description: "Multi-column layout stacks vertically as screen width decreases.",
    prompt: "Create a three-column layout that becomes a single column on mobile, stacking the sections in order of importance."
  },
  {
    id: "layout-shifter",
    title: "Layout Shifter",
    description: "Elements reposition, not just stack, as screen size changes.",
    prompt: "Design a product showcase where the gallery is on the left on desktop, but moves above the product information on mobile for better visual flow."
  },
  {
    id: "off-canvas",
    title: "Off Canvas",
    description: "Secondary content is placed off-screen and shown when needed.",
    prompt: "Create a mobile layout with a hamburger menu that reveals a slide-out navigation drawer from the left side when clicked."
  },
  {
    id: "mostly-fluid",
    title: "Mostly Fluid",
    description: "Grid-based layout that reflows and eventually stacks on smaller screens.",
    prompt: "Create a fluid grid layout with 4 items per row on large screens, 2 per row on tablets, and 1 per row on mobile."
  }
];
```

Each pattern card should have a small visual diagram showing "Smaller screens" with arrows indicating the transformation.

---

## Section 3: List Layouts

Five list layout patterns with visual previews and prompts.

```tsx
const listLayouts = [
  {
    id: "basic",
    title: "Basic List Layout",
    prompt: "Create a list of user profiles with circular avatar images on the left, name and role information in the middle, and a chevron icon button on the right for navigation."
  },
  {
    id: "contact",
    title: "Contact/User Lists",
    prompt: "Create a contacts list with user avatars, names, job titles, and action buttons (call, message) aligned to the right. Use subtle hover effects for interactivity."
  },
  {
    id: "settings",
    title: "Settings Lists",
    prompt: "Design a settings menu with left-aligned icons, setting names, and toggle switches on the right. Include clear section dividers and subtle background indicators for the active setting."
  },
  {
    id: "notification",
    title: "Notification Lists",
    prompt: "Create a notification feed with color-coded categories (red for alerts, blue for information, green for success), notification content, and relative timestamps. Include an unread indicator and dismiss button."
  },
  {
    id: "product",
    title: "Product Lists",
    prompt: "Design a product list for an e-commerce app with product images, names, prices, brief descriptions, and add-to-cart buttons. Include stock indicators and rating stars."
  }
];
```

### List Layout Best Practices Box

```tsx
<div className="p-6 rounded-2xl bg-accent/5 border border-accent/20">
  <h4 className="font-semibold mb-2">List Layout Best Practices</h4>
  <ul className="text-text-secondary text-sm space-y-1">
    <li>• Maintain consistent spacing between list items</li>
    <li>• Use clear visual hierarchies to distinguish primary and secondary information</li>
    <li>• Consider adding dividers or alternating background colors for long lists</li>
    <li>• Ensure touch targets are at least 44px tall on mobile</li>
    <li>• Include clear feedback states (active, hover, focus)</li>
  </ul>
</div>
```

---

## Section 4: Grid Layouts

Five grid layout patterns with visual previews.

```tsx
const gridLayouts = [
  {
    id: "advanced",
    title: "Advanced Grid Layout",
    prompt: "Create a responsive grid dashboard layout with various card sizes. The main metrics card should span 3 columns and 2 rows, with smaller cards for secondary metrics. Use grid-template-areas for complex content organization."
  },
  {
    id: "card",
    title: "Card Grids",
    prompt: "Design a product grid with 4 cards per row on desktop, 2 per row on tablets, and 1 per row on mobile. Each card should have a product image, name, price, and an add-to-cart button that appears on hover."
  },
  {
    id: "masonry",
    title: "Masonry Grid",
    prompt: "Create a masonry-style image gallery where images maintain their aspect ratios but align to a grid. Include lazy loading for images and a lightbox effect when clicked."
  },
  {
    id: "feature",
    title: "Feature Grid",
    prompt: "Design a features grid with 3 columns on desktop and 1 column on mobile. Each feature should have an icon at the top, a heading, and a brief description. Use a consistent icon style and color scheme."
  },
  {
    id: "dashboard",
    title: "Dashboard Grid",
    prompt: "Create a metrics dashboard with a mix of card sizes: small cards for key metrics in the top row (spanning 1 column each) and larger charts below (spanning 2-3 columns). Include card headers with titles and optional dropdown menus."
  }
];
```

### Effective Grid Layout Prompts Box

```tsx
<div className="p-6 rounded-2xl bg-accent/5 border border-accent/20">
  <h4 className="font-semibold mb-2">Effective Grid Layout Prompts</h4>
  <p className="text-text-secondary text-sm mb-2">When requesting grid layouts, specify these important details:</p>
  <ul className="text-text-secondary text-sm space-y-1">
    <li>• Number of columns at different breakpoints (e.g., 4 columns on desktop, 2 on tablet)</li>
    <li>• Gap sizes between grid items (e.g., 16px horizontally, 24px vertically)</li>
    <li>• Whether items should have equal heights or maintain aspect ratios</li>
    <li>• Any specific items that should span multiple columns or rows</li>
    <li>• Minimum/maximum sizes for grid items (especially important for responsive designs)</li>
  </ul>
</div>
```

---

## Section 5: Bento Layouts

Five bento layout patterns with visual grid previews.

```tsx
const bentoLayouts = [
  {
    id: "portfolio",
    title: "Bento Grid",
    prompt: "Design a bento grid layout for a portfolio homepage with a featured project (2x2 grid space) on the left, and two smaller project cards (1x1 each) stacked on the right. Each card should include a project image, title, and brief description."
  },
  {
    id: "dashboard",
    title: "Dashboard Bento",
    prompt: "Create a metrics dashboard with a bento layout: small KPI cards in the top row (1x1 each), a large chart in the middle (2x2), bar charts on the bottom left (2x1), and a scrollable activity feed on the bottom right (2x1)."
  },
  {
    id: "content",
    title: "Content Showcase Bento",
    prompt: "Design a content showcase with a featured article (2x2) with cover image and overlay text, a sidebar (1x3) with newsletter signup, and two smaller article cards (1x1 each) below the main feature."
  },
  {
    id: "product",
    title: "Product Features Bento",
    prompt: "Create a product features showcase with a banner section across the top (4x1) that includes a headline, brief description, and illustration. Below, add four feature cards (1x1 each) with icons, titles, and short descriptions."
  },
  {
    id: "media",
    title: "Media Gallery Bento",
    prompt: "Design a media gallery with a main large image (3x2), a wide image on the top right (3x1), and two smaller images below (2x1 and 1x1). Include hover effects that display image titles and photographers."
  }
];
```

### Bento Layout Design Principles Box

```tsx
<div className="p-6 rounded-2xl bg-accent/5 border border-accent/20">
  <h4 className="font-semibold mb-2">Bento Layout Design Principles</h4>
  <ul className="text-text-secondary text-sm space-y-1">
    <li>• Create a clear visual hierarchy with larger cells for more important content</li>
    <li>• Maintain spacing consistency between all cells</li>
    <li>• Use a grid system (4x4, 3x3, etc.) as the foundation</li>
    <li>• Keep the overall layout balanced, even with differently sized elements</li>
    <li>• Consider how the layout will collapse to a single column on mobile</li>
    <li>• Use subtle differences in styling to group related information</li>
  </ul>
</div>
```

---

## Section 6: Common UI Components

Six component patterns with visual previews.

```tsx
const uiComponents = [
  {
    id: "modal",
    title: "Modal Dialogs",
    prompt: "Create a modal dialog component with a header, close button, content area, and action buttons (Cancel/Confirm). Include a semi-transparent overlay background and subtle entrance animation. Make it responsive for mobile with full-width display on small screens."
  },
  {
    id: "action-bar",
    title: "Action Bars",
    prompt: "Design an action bar with left-aligned tool buttons (with tooltips on hover) and right-aligned primary/secondary action buttons. Make it stick to the top or bottom of the viewport as needed. For mobile, collapse less important actions into a menu button."
  },
  {
    id: "top-nav",
    title: "Top Navigation Bars",
    prompt: "Create a top navigation bar with logo on the left, horizontal navigation links in center, and user profile/settings on the right. On mobile, collapse links into a hamburger menu while keeping the logo and profile visible. Add a subtle shadow and make it fixed at the top of the viewport."
  },
  {
    id: "sidebar",
    title: "Sidebars",
    prompt: "Design a collapsible sidebar with logo/brand at top, navigation menu in the middle, and user settings at bottom. Include highlight states for active items and subtle hover effects. Make it responsive with slide-in behavior on mobile."
  },
  {
    id: "inspector",
    title: "Inspector Panels",
    prompt: "Create an inspector panel for editing properties, with collapsible sections, form controls (inputs, dropdowns, color pickers), and a search filter at the top. Include a toggle to expand/collapse the panel and make it responsive."
  },
  {
    id: "footer",
    title: "Footers",
    prompt: "Design a comprehensive footer with company information on the left, navigation links in the middle columns, and newsletter signup/social media icons on the right. Include a copyright notice and legal links at the bottom. Make it stack into a single column on mobile with appropriate spacing."
  }
];
```

### Component Design Best Practices Box

```tsx
<div className="p-6 rounded-2xl bg-accent/5 border border-accent/20">
  <h4 className="font-semibold mb-2">Component Design Best Practices</h4>
  <ul className="text-text-secondary text-sm space-y-1">
    <li>• Maintain consistent spacing and sizing across all components</li>
    <li>• Consider accessibility needs with proper contrast and keyboard navigation</li>
    <li>• Design for touch targets on mobile (minimum 44px height)</li>
    <li>• Create clear visual feedback states (hover, focus, active, disabled)</li>
    <li>• Follow platform conventions when appropriate (iOS vs Android patterns)</li>
    <li>• Use subtle animations and transitions to improve usability</li>
  </ul>
</div>
```

---

## Section 7: Device Framing

Six device frame types plus four tips in an accordion.

```tsx
const deviceFrames = [
  {
    id: "browser",
    title: "Desktop Browser Frame",
    description: "Frame your design in a browser window with traffic lights (close, minimize, maximize buttons).",
    prompt: "Create a landing page and frame it within a modern browser window with macOS-style traffic light buttons (red, yellow, green) in the top-left corner, URL bar, and subtle shadow."
  },
  {
    id: "iphone",
    title: "iPhone Frame",
    description: "Showcase mobile designs within an iPhone frame with notch or Dynamic Island.",
    prompt: "Design a mobile app screen for a fitness tracker, and place it inside a modern iPhone 15 Pro frame with the Dynamic Island at the top and status bar showing full battery and good signal."
  },
  {
    id: "ipad",
    title: "iPad Frame",
    description: "Present tablet designs in an iPad frame with characteristic bezels.",
    prompt: "Create a tablet version of our dashboard and display it within an iPad Pro frame with thin bezels, rounded corners, and landscape orientation. Add subtle environmental shadows."
  },
  {
    id: "laptop",
    title: "Laptop Frame",
    description: "Show desktop designs in a laptop mockup to emphasize web context.",
    prompt: "Place the website design inside a MacBook Pro frame with the screen at a slight angle as if viewed from above. Add a wooden desk texture beneath the laptop."
  },
  {
    id: "monitor",
    title: "Desktop Monitor",
    description: "Frame desktop applications or websites in a realistic monitor.",
    prompt: "Create a desktop application UI and display it on a sleek monitor with thin bezels. Add power button and logo at the bottom, with a subtle stand."
  },
  {
    id: "watch",
    title: "Watch Frame",
    description: "Display wearable app interfaces within a smartwatch frame.",
    prompt: "Design a fitness app screen for a smartwatch and place it within an Apple Watch frame with the digital crown and side button visible."
  }
];
```

### Device Framing Tips (Accordion)

```tsx
const framingTips = [
  {
    number: 1,
    title: "Specify exact device models",
    content: '"Frame this design in an iPhone 15 Pro" is better than "put this in a phone frame."'
  },
  {
    number: 2,
    title: "Request contextual elements",
    content: "Include URL bars for browser frames or status bars with realistic time/battery indicators for mobile frames."
  },
  {
    number: 3,
    title: "Add environmental context",
    content: '"Show the iPhone on a wooden desk with soft lighting" creates more realistic mockups.'
  },
  {
    number: 4,
    title: "Consider angle and perspective",
    content: '"Show the iPad at a slight angle (15°) with a subtle shadow beneath it" adds depth to presentations.'
  }
];
```

### Device Framing Prompt Template Box

```tsx
<div className="p-6 rounded-2xl bg-surface border border-border">
  <h4 className="font-semibold mb-2">Device Framing Prompt Template</h4>
  <p className="text-text-secondary text-sm mb-4">Use this template structure for effective device framing prompts:</p>
  <div className="p-4 rounded-lg bg-surface-light border border-border font-mono text-sm text-accent">
    Create a [DESIGN TYPE] and place it inside a [SPECIFIC DEVICE MODEL] frame. Add [CONTEXTUAL ELEMENTS] like status bar and [ENVIRONMENTAL DETAILS] such as [SURFACE/BACKGROUND]. Position the device at a [ANGLE/PERSPECTIVE] with [LIGHTING EFFECTS].
  </div>
</div>
```

---

## Section 8: Layout Prompt Builder

Interactive builder with controls for customizing layout prompts.

### Controls

```tsx
const layoutTypes = ["Responsive", "List", "Grid", "Bento", "Custom"];
const contentPurposes = ["Website", "Product", "Dashboard", "Article", "Portfolio", "Mobile"];
const additionalFeatures = [
  "Navigation", "Hero", "Cards", "Footer", "Sidebar",
  "Tabs", "Gallery", "Forms", "Dark Mode", "Animations"
];
```

### Builder State

```tsx
const [layoutType, setLayoutType] = useState("Responsive");
const [contentPurpose, setContentPurpose] = useState("Website");
const [selectedFeatures, setSelectedFeatures] = useState(["Navigation", "Hero"]);
```

### Generated Prompt Template

```tsx
const generatePrompt = () => {
  const featureList = selectedFeatures.join(", ");
  return `Create a ${layoutType.toLowerCase()} layout for a ${contentPurpose.toLowerCase()} with a mobile-first approach. Include ${featureList}.

The layout should stack elements vertically on mobile screens (below 640px) and expand to a multi-column layout on larger screens. Include a hero section at the top with a headline on the left and image on the right (stacking vertically on mobile).

Ensure all spacing and typography scales appropriately across different device sizes with appropriate breakpoints at 640px, 768px, and 1024px.`;
};
```

### Visual Preview
Show a simple visual representation of the selected layout type that updates based on selections.

### Customization Tip Box

```tsx
<div className="p-6 rounded-2xl bg-accent/5 border border-accent/20">
  <h4 className="font-semibold mb-2">Customization Tip</h4>
  <p className="text-text-secondary text-sm">
    For even better results, you can further customize the generated prompt with specific
    details about your project, such as color schemes, typography preferences, or particular
    UI elements you need.
  </p>
</div>
```

---

## Section 9: Practical Examples

Five detailed example prompts with expandable content.

```tsx
const practicalExamples = [
  {
    title: "Landing Page Layout",
    prompt: `Create a modern landing page layout with the following sections:
1. A hero section at the top with a headline on the left and a feature image on the right. On mobile, the image should stack below the headline.
2. A 3-column features section with icons, headings, and brief descriptions that becomes a single column on mobile.
3. A testimonial section with a client quote and photo.
4. A call-to-action section with centered text and a prominent signup button.
Use Tailwind CSS with a subtle shadow on cards, rounded corners (8px radius), and comfortable padding (24px) between sections. Include proper spacing adjustments for tablet (768px) and mobile (below 640px) breakpoints.`
  },
  {
    title: "Dashboard Layout",
    prompt: `Design a dashboard layout with:
1. A fixed sidebar (240px wide) on the left with logo at top, navigation links in the middle, and user profile at bottom. On mobile, this transforms into a collapsible drawer.
2. A top navigation bar with search input, notifications icon, and settings dropdown.
3. Main content area with:
   - A grid of 4 small metric cards (1x1) in the top row
   - A large chart (2x1) below
   - A data table below that
4. Ensure adequate spacing between components (16px) and proper padding within cards (16px).
Use a clean design with subtle borders (#F0F0F0), light gray backgrounds (#F9F9F9) for cards, and a white (#FFFFFF) main background. Make it responsive with appropriate stacking on tablet and mobile views.`
  },
  {
    title: "E-commerce Product Page",
    prompt: `Create an e-commerce product page layout with:
1. A product image gallery on the left (60% width on desktop) with a large main image and thumbnails below
2. Product details on the right (40% width) including:
   - Product name (24px, bold)
   - Price and rating
   - Short description
   - Color/size selection options
   - Add to cart button (prominent, full-width)
   - Shipping information
3. A tabbed section below for Description, Specifications, and Reviews
4. Related products grid at the bottom (4 items per row on desktop, 2 on tablet, 1 on mobile)
On mobile devices, the layout should stack with the gallery at the top, followed by product details and other sections. Ensure adequate spacing and clear visual hierarchy for scanning product information quickly.`
  },
  {
    title: "Mobile App Screen in Device Frame",
    prompt: `Design a mobile app screen for a fitness tracking app and place it within an iPhone 15 Pro frame. The screen should include:
1. A status bar at the top showing full battery, good signal strength, and current time (10:30 AM)
2. A dashboard with today's activity progress (steps, calories, distance) in card format
3. A circular progress indicator in the center showing daily goal completion
4. Activity history below in a scrollable list with small charts for each day
5. Bottom navigation with icons for Dashboard, Workouts, Nutrition, and Profile
The iPhone frame should be shown at a slight angle (10°) with a subtle drop shadow. Place it on a gradient background and add a soft reflection beneath the device for a polished presentation.`
  },
  {
    title: "Personal Portfolio Bento Layout",
    prompt: `Create a personal portfolio homepage with a bento box layout with the following elements:
1. A featured project spanning 2x2 grid cells in the top-left with a project image, overlay title, and brief description
2. An about me section (1x1) with a circular profile photo and short bio
3. Skills/tools section (1x2) showing expertise areas with small icons and labels
4. Three smaller project cards (1x1 each) with hover effects that reveal project details
5. A contact/social media card (1x1) with icon links
Use consistent spacing (16px gap) between all elements and maintain rounded corners (12px) throughout. The layout should collapse to a single column on mobile devices with appropriate stacking order: featured project first, about me second, then other elements. Include subtle animations for hover states and transitions.`
  }
];
```

### Layout Prompt Best Practices Box

```tsx
<div className="p-6 rounded-2xl bg-primary/5 border border-primary/20">
  <h4 className="font-semibold mb-2">Layout Prompt Best Practices</h4>
  <p className="text-text-secondary text-sm mb-2">For the most effective layout prompts:</p>
  <ul className="text-text-secondary text-sm space-y-1">
    <li>• Start with a clear overview of the layout structure</li>
    <li>• Specify dimensions or proportions where appropriate</li>
    <li>• Include responsive behavior for different screen sizes</li>
    <li>• Mention spacing, padding, and margins for consistent rhythm</li>
    <li>• Define the visual hierarchy and content organization</li>
    <li>• Reference specific style guidelines if available (colors, typography, etc.)</li>
  </ul>
</div>
```

---

## Required Imports

```tsx
"use client";
import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import {
  Layout, Grid, Columns, Layers, Monitor, Smartphone,
  Tablet, Laptop, Watch, Copy, Check, ChevronDown,
  List, LayoutGrid, PanelLeft, Menu, Bell, Settings,
  Image, FileText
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

## Visual Preview Components Needed

### Responsive Pattern Diagrams
Simple visual diagrams showing multi-column to single-column transformations with arrows.

### List Layout Previews
- Basic list with avatar, text, chevron
- Contact list with action buttons
- Settings list with toggles
- Notification list with timestamps and indicators
- Product list with images and prices

### Grid Layout Previews
Visual grid mockups showing different column arrangements.

### Bento Layout Previews
Grid mockups with varied cell sizes (2x2, 1x1, 2x1, etc.)

### UI Component Previews
- Modal with header, content, footer
- Action bar with buttons
- Navigation bar
- Sidebar with navigation items
- Inspector panel
- Footer with columns

### Device Frame Previews
Simple device outlines (browser, phone, tablet, laptop, monitor, watch).

### Layout Prompt Builder
Interactive component with:
- Button groups for layout type and content purpose
- Checkbox grid for additional features
- Visual preview area
- Generated prompt text with copy button

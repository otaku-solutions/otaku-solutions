# Build Prompting Guide Page

Build the complete "Tips for Prompting" resources page. This is a comprehensive guide page with multiple sections.

## Instructions

**Use a subagent workflow** - This page has 12 sections. Build each section independently, then combine.

### Step 1: Read Documentation

Read all relevant documentation files:
- `.claude/docs/prompting-guide.md` (main overview)
- `.claude/docs/typography-section.md`
- `.claude/docs/animation-section.md`
- `.claude/docs/layout-examples.md`
- `.claude/docs/device-framing.md`
- `.claude/docs/styling-frameworks.md`

### Step 2: Create Page File

Create the main page file at `src/app/resources/prompting/page.tsx`

### Step 3: Build Sections

Build each section in order:
1. Hero Section
2. HTML Generation Tips
3. Component Prompts (with Tabs)
4. Responsive Design Strategies
5. Device Framing
6. Styling & Frameworks
7. Typography & Fonts
8. Animation Techniques
9. JS Visualization Libraries
10. Tailwind Design System
11. Layout Examples
12. Advanced Techniques

### Step 4: Add Interactions

- Copy-to-clipboard buttons for all code examples
- Tab navigation for component prompts
- Accordion for device framing tips
- Interactive typography prompt builder
- Clickable animation demos

### Step 5: Test

Run `npm run dev` and verify:
- Page loads at `/resources/prompting`
- All sections render correctly
- Animations work
- Interactive elements function
- Responsive design works on mobile

## File Structure Option

If the page gets too large, split into components:

```
src/app/resources/prompting/
├── page.tsx
├── components/
│   ├── HtmlTipsSection.tsx
│   ├── ComponentPromptsSection.tsx
│   ├── TypographySection.tsx
│   ├── AnimationSection.tsx
│   └── LayoutExamplesSection.tsx
└── data/
    └── prompting-data.ts
```

## Checklist

- [ ] Page created at correct route
- [ ] All 12 sections implemented
- [ ] Uses existing UI components
- [ ] Has entrance animations
- [ ] Responsive design
- [ ] Interactive elements work
- [ ] Copy buttons functional

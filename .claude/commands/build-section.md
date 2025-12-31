# Build Section

Build a new section for a page. Use this when adding a content section to an existing page.

## Instructions

1. **Read the target page** to understand the existing structure and patterns
2. **Check `.claude/docs/`** for any relevant documentation about the section type
3. **Use existing components** from `src/components/ui/` where possible
4. **Follow the design system** defined in `CLAUDE.md`

## Section Template

```tsx
<section className="py-24 bg-background">
  <Container>
    {/* Section header */}
    <div className="text-center mb-12">
      <h2 className="text-3xl font-bold mb-4">{title}</h2>
      <p className="text-text-secondary max-w-2xl mx-auto">{description}</p>
    </div>

    {/* Section content */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Cards/items */}
    </div>
  </Container>
</section>
```

## Checklist

- [ ] Uses Container component for width constraints
- [ ] Has proper vertical padding (py-16 md:py-24)
- [ ] Follows responsive grid patterns
- [ ] Uses design system colors
- [ ] Has entrance animations with `animate-item opacity-0` classes
- [ ] Uses existing UI components where applicable

## User Input Required

Please provide:
1. **Section name/purpose**: What is this section for?
2. **Target page**: Which page should this go on?
3. **Content**: What content/data should be displayed?
4. **Any specific requirements**: Special interactions, layouts, etc.

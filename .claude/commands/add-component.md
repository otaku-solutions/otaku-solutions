# Add Component

Add a new UI component to the project. Use this when you need a reusable component.

## Instructions

1. **Check if component exists** in `src/components/ui/` or `src/components/`
2. **Check shadcn/ui availability** - many components are available via shadcn
3. **Follow existing patterns** for similar components
4. **Keep components focused** - single responsibility principle

## Adding shadcn/ui Components

If the component is available in shadcn/ui:

```bash
npx shadcn@latest add [component-name]
```

Common shadcn components available:
- button, input, label
- card, dialog, sheet
- tabs, accordion
- dropdown-menu, navigation-menu
- avatar, badge, separator
- tooltip, progress, skeleton

## Custom Component Template

```tsx
import { cn } from "@/lib/utils";

interface ComponentNameProps {
  className?: string;
  children?: React.ReactNode;
}

export function ComponentName({ className, children }: ComponentNameProps) {
  return (
    <div className={cn("base-classes", className)}>
      {children}
    </div>
  );
}
```

## File Locations

- **UI primitives**: `src/components/ui/` (buttons, inputs, cards)
- **Section components**: `src/components/sections/` (hero, services)
- **Layout components**: `src/components/` (navigation, footer)

## Checklist

- [ ] Check if component already exists
- [ ] Check if shadcn/ui provides it
- [ ] Uses TypeScript with proper types
- [ ] Accepts className prop for customization
- [ ] Uses cn() utility for class merging
- [ ] Follows existing component patterns
- [ ] Exports from correct location

## User Input Required

Please provide:
1. **Component name**: What should it be called?
2. **Purpose**: What does this component do?
3. **Props needed**: What configuration options?
4. **Location**: UI component or section component?

# Agent Workflows

Guidelines for using Claude subagents to build pages and features efficiently.

## Core Principles

### 1. Use Subagents for Distinct Phases

Don't try to do everything in one conversation. Use subagents for:
- Research and exploration
- Building individual sections
- Code review after implementation
- Testing and verification

### 2. Keep Context Fresh

Use `/clear` between distinct tasks to reset context while preserving CLAUDE.md configuration.

### 3. Reference Documentation

Always point agents to relevant `.claude/docs/` files for detailed specifications.

---

## Workflow: Building a Complex Page

### Phase 1: Research (Explore Agent)

```
Use a subagent to explore the codebase and understand:
- Existing page patterns
- Available UI components
- Design system usage
- Similar implementations
```

### Phase 2: Planning (Plan Agent)

```
Use a subagent to create an implementation plan:
- Break down into sections
- Identify shared components
- Determine data structures
- Plan interactive elements
```

### Phase 3: Implementation (Build Agents)

For each major section, use a separate agent:

```
Agent 1: Build the hero section
- Read .claude/docs/prompting-guide.md
- Create hero with proper animations
- Follow existing hero patterns

Agent 2: Build the typography section
- Read .claude/docs/typography-section.md
- Create font showcase
- Build interactive prompt builder

Agent 3: Build the animation section
- Read .claude/docs/animation-section.md
- Create technique cards
- Build live demos
```

### Phase 4: Integration

```
Combine all sections into the main page file.
Ensure smooth transitions between sections.
```

### Phase 5: Review (Review Agent)

```
Use a subagent to review the implementation:
- Check for design system compliance
- Verify responsive design
- Test interactive elements
- Look for accessibility issues
```

---

## Workflow: Adding a New Section

1. **Check documentation** - Is there a guide in `.claude/docs/`?
2. **Use /build-section command** - Run the slash command
3. **Provide context** - Section name, target page, content
4. **Review output** - Check for design system compliance
5. **Integrate** - Add to the page

---

## Workflow: Creating New Pages

1. **Use /build-page command** - Run the slash command
2. **Reference existing pages** - Look at similar pages for patterns
3. **Follow page structure** - Navigation, main, Footer
4. **Add sections incrementally** - Use /build-section for each

---

## Agent Communication Patterns

### When Starting a Build Task

```
Read the following documentation:
- CLAUDE.md (project overview)
- .claude/docs/[relevant-guide].md

Then build [specific component/section] following the design system.
```

### When Reviewing

```
Review the code at [file path] for:
- Design system compliance
- Accessibility
- Performance
- Code quality

Provide specific suggestions for improvements.
```

### When Debugging

```
Investigate the issue with [component/feature].
Read the relevant files and suggest fixes.
Do not make changes without confirmation.
```

---

## Best Practices

### DO

- Read documentation before building
- Use existing components from `src/components/ui/`
- Follow the design system colors and spacing
- Add entrance animations with anime.js
- Make components responsive
- Include interactive elements where specified

### DON'T

- Create new UI primitives when shadcn has them
- Use hardcoded colors instead of CSS variables
- Skip responsive design
- Forget entrance animations
- Over-engineer simple components

---

## Subagent Prompts Library

### Explore Codebase

```
Explore the codebase to understand:
1. How pages are structured
2. What UI components are available
3. How animations are implemented
4. The design system patterns

Report findings but don't make changes.
```

### Build Section

```
Read .claude/docs/[section-name].md for specifications.

Build the [section name] section following:
- Design system from CLAUDE.md
- Component patterns from existing sections
- Data structures from the documentation

Place the section in [file path].
```

### Code Review

```
Review the implementation at [file path].

Check for:
1. Design system compliance
2. TypeScript types
3. Responsive design
4. Accessibility
5. Performance

Provide actionable feedback.
```

### Test Implementation

```
Verify the implementation at /[route]:

1. Run npm run dev
2. Navigate to the page
3. Test all interactive elements
4. Check responsive breakpoints
5. Verify animations work

Report any issues found.
```

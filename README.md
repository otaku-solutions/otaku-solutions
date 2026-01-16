# Otaku Solutions

> Modern agency website for automation and AI training services with dynamic multi-mode architecture

## What is Otaku Solutions?

Otaku Solutions is an AI-powered agency platform that adapts to three distinct user perspectives through a revolutionary **multi-mode architecture**. The entire homepage dynamically transforms based on which audience is viewing it:

- **Educate Mode**: Learning-focused content for individuals seeking AI training and upskilling
- **Consult Mode**: Strategy-focused content for businesses seeking AI guidance and advisory
- **Build Mode**: Implementation-focused content for teams ready to build AI solutions

When a user selects a mode, the entire homepage adapts—changing the headline, hero visual, service statistics, testimonials, and calls-to-action to match that audience's needs.

**Why this matters:** Instead of building three separate landing pages, we maintain one codebase with a smart content management system that serves personalized experiences.

## Tech Stack

- **Framework**: Next.js 16 (App Router) + React 19
- **Styling**: Tailwind CSS v4 + shadcn/ui components
- **Animation**: anime.js with Linear-inspired minimalism
- **Authentication**: Auth.js v5 + Google OAuth
- **Database**: PostgreSQL + Prisma ORM
- **AI Integration**: Mastra + Vercel AI Gateway
- **TypeScript**: Full type safety throughout

## Quick Start

### Prerequisites

- Node.js 20+ and npm
- PostgreSQL database (local or remote)
- Google OAuth credentials (for authentication)
- Vercel AI Gateway API key (for playground)

### Installation

```bash
# Clone the repository
git clone [repository-url]
cd otaku

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your credentials (see Environment Variables section below)

# Set up database
npx prisma generate
npx prisma db push

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

**Expected behavior:**
- Homepage loads in Educate mode (default)
- Mode selector appears in hero section
- Clicking different modes updates content and visuals
- Mode preference persists in localStorage

## Understanding the Multi-Mode Architecture

The multi-mode system is the core architectural innovation of Otaku Solutions. Here's how it works:

### How It Works

1. **Mode Context**: Global state managed by `ModeProvider` (`src/contexts/mode-context.tsx`)
2. **Mode Persistence**: User selection stored in localStorage
3. **Content Library**: Mode-specific content in `src/lib/content/`
4. **Dynamic Components**: Components consume mode via `useMode()` hook

### Code Example

```tsx
// src/components/sections/hero.tsx
import { useMode } from "@/contexts/mode-context";
import { heroContent } from "@/lib/content";

export function Hero() {
  const { mode } = useMode();
  const content = heroContent[mode];

  return (
    <section>
      <h1>{content.headline}</h1>
      <p>{content.description}</p>
      <Button href={content.ctaLink}>{content.cta}</Button>
    </section>
  );
}
```

### Adding Mode-Specific Content

```tsx
// 1. Define content in src/lib/content/hero-content.ts
export const heroContent: ModeContent<HeroContent> = {
  educate: {
    headline: "Master AI Skills",
    description: "Learn from the ground up...",
    cta: "Start Learning",
    ctaLink: "/individual",
  },
  consult: {
    headline: "Strategic AI Guidance",
    description: "Transform your business...",
    cta: "Get Expert Help",
    ctaLink: "/companies",
  },
  build: {
    headline: "Build AI Solutions",
    description: "Production-ready systems...",
    cta: "Start Building",
    ctaLink: "/companies",
  },
};

// 2. Use in components
const { mode } = useMode();
const content = heroContent[mode];
```

## Key Features

### Animated Hero Visuals

Three custom animated dashboards that switch based on mode:

- **Learning Visual** (Educate): Progress bars, achievement cards, skill trackers
- **Strategy Visual** (Consult): Process flows, performance metrics, deliverables checklist
- **Building Visual** (Build): Tech stack, git timeline, build status monitor

All built with anime.js and featuring staggered entrance animations.

### Interactive Demos

**Workflow Builder**
- 5 pre-built workflow templates (E-commerce, Lead Nurturing, Data Enrichment, etc.)
- React Flow-based visual editor
- Real-time execution visualization with status updates
- Detailed logging panel with timestamps

**AI Playground**
- 15-minute demo sessions with Google Workspace MCP tools
- Switch between OpenAI, Anthropic, and Google mid-session
- Real-time tool call visualization
- Session stats tracking (messages, tokens, tool usage)

**Dashboard Variants**
- 12 different dashboard layouts (Overview, Analytics, CRM, Sales, etc.)
- Demonstrates various UI patterns for SaaS applications

### Linear-Inspired Animation System

Minimal, fast animations following modern design trends:

- **Short durations**: 200-400ms (not 800ms+)
- **Subtle movements**: 8-15px (not 30px+)
- **Simple easing**: `easeOutCubic` for natural motion
- **Performance-first**: Hardware-accelerated properties only

**Animation presets available:**
- `heroEntrance`, `heroBadge`, `cardRise`
- `slideFromLeft`, `slideFromRight`, `softAppear`
- `statEntrance`

**Custom hooks:**
- `useParallax` - Parallax scrolling effects
- `useTiltEffect` - 3D card tilt on hover
- `useScrollCounter` - Animated number counters
- `useMouseFollow` - Mouse-tracking floating elements

## Project Structure

```
src/
├── app/                     # Next.js pages and API routes
│   ├── page.tsx            # Homepage (mode-aware)
│   ├── layout.tsx          # Root layout with ModeProvider
│   ├── individual/         # Individual courses pages
│   ├── companies/          # Company solutions pages
│   ├── resources/          # Resources & learning hub
│   ├── playground/         # AI Playground (protected)
│   └── api/
│       ├── auth/           # Auth.js routes
│       └── playground/     # Playground API (session, chat)
├── components/
│   ├── ui/                 # shadcn/ui + custom components
│   ├── sections/           # Page sections (mode-aware)
│   ├── demos/              # Interactive demo components
│   ├── hero-visuals/       # Mode-specific hero animations
│   ├── ai-elements/        # AI chat UI component library
│   ├── mode-selector.tsx   # Mode toggle component
│   ├── navigation.tsx      # Site navigation
│   └── footer.tsx          # Site footer
├── contexts/
│   └── mode-context.tsx    # Multi-mode state management
├── lib/
│   ├── content/            # Mode-specific content library
│   ├── demo-data/          # Demo component data
│   ├── mcp/                # MCP tools configuration
│   ├── utils.ts            # Utility functions
│   ├── prisma.ts           # Prisma client singleton
│   └── rate-limit.ts       # API rate limiting
├── hooks/
│   ├── useAnime.ts         # Animation hook + presets
│   └── useSessionTimer.ts  # Playground timer hook
├── mastra/                 # AI agent configuration
├── auth.ts                 # Auth.js main config
├── auth.config.ts          # Edge-compatible auth config
└── middleware.ts           # Route protection middleware
```

### Key Directories Explained

- **`app/`**: Next.js App Router pages. Homepage is mode-aware; other pages are static.
- **`components/sections/`**: Homepage sections that adapt based on mode.
- **`components/hero-visuals/`**: Three animated dashboards (one per mode).
- **`contexts/`**: Mode context provider with localStorage persistence.
- **`lib/content/`**: Centralized content library for all mode-specific copy.
- **`hooks/`**: Custom React hooks including animation utilities.

## Development Workflow

### Running the Dev Server

```bash
npm run dev
```

Starts Next.js dev server on [http://localhost:3000](http://localhost:3000) with hot reload.

### Building for Production

```bash
npm run build          # Create production build
npm run start          # Start production server
```

**Build output location:** `.next/`

### Code Quality

```bash
npm run lint           # Run ESLint
npm run lint:fix       # Auto-fix lint issues
npm run format         # Format with Prettier
```

**ESLint config:** `eslint.config.mjs`
**Prettier config:** `.prettierrc`

### Database Operations

```bash
npx prisma generate    # Generate Prisma client (run after schema changes)
npx prisma db push     # Push schema to database (dev)
npx prisma migrate dev # Create migration (production-ready)
npx prisma studio      # Open database GUI
```

**Schema location:** `prisma/schema.prisma`

### Screenshot Capture

```bash
npm run capture        # Run Playwright screenshot script
```

Captures screenshots of various UI states for documentation.

## Animation Best Practices

The project uses a **Linear-inspired animation philosophy** focused on speed and subtlety:

### Core Principles

- **Duration**: 200-400ms max (never exceed 500ms)
- **Movement**: 8-15px max (never exceed 30px)
- **Easing**: Use `easeOutCubic` for natural motion
- **Properties**: Animate only `transform` and `opacity`

### Using Presets

```tsx
import { useAnime, animationPresets } from "@/hooks/useAnime";

function MyComponent() {
  const { ref, animate } = useAnime();

  useEffect(() => {
    animate({
      ...animationPresets.heroEntrance,
      targets: ref.current?.querySelectorAll(".animate-item"),
    });
  }, [animate]);

  return (
    <div ref={ref}>
      <div className="animate-item">Content</div>
    </div>
  );
}
```

**Available presets:**
- `heroEntrance` - 400ms fade + 10px slide (for hero sections)
- `cardRise` - 350ms fade + 15px lift (for cards)
- `softAppear` - 300ms fade + 8px slide (most subtle)
- `slideFromLeft/Right` - 350ms directional slides
- `statEntrance` - 350ms for statistics/numbers

See `src/hooks/useAnime.ts` for complete API.

## Working with Claude Code

This project includes comprehensive AI-assisted development documentation in [CLAUDE.md](./CLAUDE.md).

### Key Resources

- **CLAUDE.md**: Complete architecture reference with code examples
- **Slash commands**: `/build-section`, `/build-page`, `/add-component`
- **Design system**: CSS variables, utility classes, animation presets
- **Mode patterns**: How to create mode-aware components

### Quick Tips

- Always use animation presets before creating custom animations
- New homepage components should consider mode-awareness
- Follow the content library pattern for mode-specific copy
- Use `cn()` utility for conditional classes
- Never hardcode colors—use CSS variables

## Environment Variables

### Required Variables

```env
# Database
DATABASE_URL="postgresql://user:password@host:5432/dbname"

# Auth.js
AUTH_SECRET="generate-with-openssl-rand-base64-32"
AUTH_URL="http://localhost:3000"

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Vercel AI Gateway
AI_GATEWAY_API_KEY="your-ai-gateway-api-key"
```

### Optional Variables

```env
# Google Workspace MCP (for Playground)
GOOGLE_WORKSPACE_MCP_URL="https://workspace-mcp-xxx.run.app/mcp"

# Firecrawl MCP (optional)
FIRECRAWL_MCP_URL="https://mcp.firecrawl.dev/sse"
FIRECRAWL_API_KEY="your-firecrawl-api-key"

# Development
NODE_ENV="development"
```

### Generating AUTH_SECRET

```bash
openssl rand -base64 32
```

### Getting OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google`
   - `https://yourdomain.com/api/auth/callback/google`
6. Copy Client ID and Client Secret to `.env`

## Key Technologies

### UI & Styling
- **Radix UI**: Accessible component primitives (Dialog, Toggle, Dropdown, etc.)
- **Tailwind CSS v4**: Utility-first CSS with CSS variables
- **shadcn/ui**: Copy-paste component library built on Radix
- **Lucide Icons**: Beautiful icon library

### Animation & Effects
- **anime.js**: Powerful JavaScript animation engine
- **React Flow**: Node-based workflow visualization

### AI & Backend
- **Mastra**: AI agent framework for building multi-agent systems
- **Vercel AI SDK**: Unified interface for AI providers (OpenAI, Anthropic, Google)
- **Prisma**: Type-safe ORM for database operations
- **Auth.js**: Authentication framework with OAuth support

### Development Tools
- **TypeScript**: Full type safety
- **ESLint**: Code linting with Next.js config
- **Prettier**: Code formatting
- **Playwright**: Browser automation for testing/screenshots

## Common Tasks

### Adding a New Mode-Aware Component

```tsx
// 1. Define content in src/lib/content/
export const myContent: ModeContent<MyContent> = {
  educate: { text: "Learn more" },
  consult: { text: "Get guidance" },
  build: { text: "Start building" },
};

// 2. Create component
import { useMode } from "@/contexts/mode-context";
import { myContent } from "@/lib/content";

export function MyComponent() {
  const { mode } = useMode();
  const content = myContent[mode];
  return <div>{content.text}</div>;
}
```

### Creating a New Page

```tsx
// src/app/mypage/page.tsx
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";

export default function MyPage() {
  return (
    <>
      <Navigation />
      <main>
        <section className="py-20">
          <Container>
            {/* Your content */}
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
```

### Adding a New Database Model

```prisma
// prisma/schema.prisma
model MyModel {
  id        String   @id @default(cuid())
  name      String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

```bash
# Generate client and push to database
npx prisma generate
npx prisma db push
```

## Troubleshooting

### Port Already in Use

```bash
# Kill process on port 3000
npx kill-port 3000

# Or use a different port
PORT=3001 npm run dev
```

### Database Connection Issues

```bash
# Test database connection
npx prisma db pull

# Reset database (WARNING: deletes all data)
npx prisma migrate reset
```

### OAuth Not Working

1. Check `AUTH_URL` matches your current URL
2. Verify redirect URIs in Google Console
3. Ensure `AUTH_SECRET` is set
4. Check that OAuth scopes are correct

### Mode Not Persisting

1. Check browser localStorage (DevTools → Application → Local Storage)
2. Clear localStorage and refresh
3. Verify `ModeProvider` wraps app in `layout.tsx`

## Learn More

- [Next.js Documentation](https://nextjs.org/docs) - Next.js features and API
- [Tailwind CSS v4](https://tailwindcss.com/docs) - Utility-first CSS framework
- [shadcn/ui](https://ui.shadcn.com/) - Component library
- [Radix UI](https://www.radix-ui.com/) - Accessible primitives
- [Prisma Documentation](https://www.prisma.io/docs) - Database ORM
- [Auth.js Documentation](https://authjs.dev/) - Authentication
- [Mastra Documentation](https://mastra.ai/docs) - AI agent framework
- [anime.js Documentation](https://animejs.com/documentation/) - Animation library

## Contributing

When contributing to this project:

1. **Follow the mode-aware pattern** for homepage components
2. **Use animation presets** (don't create custom values without reason)
3. **Test across all three modes** if component is mode-aware
4. **Follow TypeScript best practices** (no `any` types)
5. **Use CSS variables** for colors (never hardcode)
6. **Make components responsive** (mobile-first approach)
7. **Add proper accessibility** (ARIA labels, keyboard navigation)

## License

[Your License]

---

**Quick Links:**
- [CLAUDE.md](./CLAUDE.md) - Complete architecture reference for AI-assisted development
- [Content Library Guide](./src/lib/content/README.md) - Writing guidelines for mode-specific content
- [Project Overview](./CLAUDE.md#project-overview) - High-level architecture explanation

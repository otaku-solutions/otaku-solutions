# Otaku Solutions

> AI-powered lead generation website with an interactive playground for demonstrating automation capabilities

## What is Otaku Solutions?

Otaku Solutions is a **lead generation website** built around an interactive AI Playground. The site showcases automation and AI capabilities through hands-on demos, converting visitors into leads by letting them experience the technology firsthand.

**Core Strategy:** Instead of telling prospects what we can do, we let them experience it. The AI Playground serves as a powerful lead magnet—visitors sign in, interact with AI tools, and see the value before ever talking to sales.

### Key Features

- **AI Playground**: 15-minute interactive demo sessions with multi-provider LLM support (Claude, GPT-4o, Gemini)
- **Multi-Mode Homepage**: Dynamic content that adapts to three audiences (Educate, Consult, Build)
- **Interactive Demos**: Workflow builder, dashboard variants, and agent visualizations
- **Lead Capture**: Google OAuth authentication captures contact info before playground access

## Tech Stack

| Category | Technologies |
|----------|-------------|
| **Framework** | Next.js 16 (App Router), React 19 |
| **Styling** | Tailwind CSS v4, shadcn/ui |
| **Animation** | anime.js |
| **Auth** | Auth.js v5, Google OAuth |
| **Database** | Convex |
| **AI** | Mastra, Vercel AI Gateway |
| **Language** | TypeScript |

## Quick Start

### Prerequisites

- Node.js 20+
- Google OAuth credentials
- Vercel AI Gateway API key
- Convex account

### Installation

```bash
# Clone and install
git clone [repository-url]
cd otaku
npm install

# Set up environment
cp .env.example .env.local
# Edit .env.local with your credentials
```

### Running Development

You need **two terminals** running simultaneously:

```bash
# Terminal 1: Start Convex dev server (required for database)
npx convex dev

# Terminal 2: Start Next.js dev server
npm run dev
```

> **Important:** Both servers must be running. Without `npx convex dev`, admin pages and playground features will fail with "Could not find public function" errors.

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Homepage (mode-aware)
│   ├── book/                 # Booking/contact page
│   ├── playground/           # AI Playground (protected)
│   └── demos/                # Interactive demos
├── components/
│   ├── ui/                   # shadcn/ui components
│   ├── sections/             # Homepage sections
│   ├── hero-visuals/         # Animated dashboards
│   └── ai-elements/          # AI chat UI library
├── contexts/
│   └── mode-context.tsx      # Multi-mode state
├── lib/
│   └── content/              # Mode-specific content
├── hooks/                    # Custom React hooks
├── mastra/                   # AI agent configuration
└── convex/                   # Convex functions & schema
```

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Homepage with mode selector |
| `/book` | Booking/contact form |
| `/playground` | AI Playground (requires auth) |
| `/demos` | Demo showcase |
| `/demos/chat` | Agent collaboration demo |
| `/demos/workflow` | Workflow builder demo |
| `/demos/dashboard` | Dashboard variants demo |

## Development

```bash
# Run BOTH in separate terminals for full functionality
npm run dev          # Terminal 1: Next.js dev server (localhost:3000)
npx convex dev       # Terminal 2: Convex dev server (required)

# Other commands
npm run build        # Production build
npm run start        # Production server
npm run lint         # Run ESLint
npm run lint:fix     # Auto-fix lint issues
npx convex deploy    # Deploy Convex to production
```

## Environment Variables

Create a `.env.local` file:

```env
# Required
AUTH_SECRET="openssl rand -base64 32"
AUTH_URL="http://localhost:3000"
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."
AI_GATEWAY_API_KEY="..."

# Convex
CONVEX_DEPLOYMENT="..."
NEXT_PUBLIC_CONVEX_URL="..."

# Optional
GOOGLE_WORKSPACE_MCP_URL="..."
```

## Multi-Mode Homepage

The homepage adapts based on visitor intent:

| Mode | Target Audience | Focus |
|------|-----------------|-------|
| **Educate** | Teams learning automation and AI | Programs, workshops, training |
| **Consult** | Companies seeking guidance | Strategy, audits, roadmaps |
| **Build** | Teams ready to implement | Development, MVPs, production systems |

## AI Playground Features

The playground is the heart of the lead magnet strategy:

- **Multi-Provider Support**: Switch between Claude, GPT-4o, and Gemini mid-conversation
- **15-Minute Sessions**: Creates urgency and encourages return visits
- **Tool Call Visualization**: See AI tool usage in real-time
- **Conversation Checkpoints**: Save and restore conversation states
- **Rich AI Elements**: Chain of thought, task queues, image detection

## Lead Capture Flow

```
1. Visitor lands on homepage
2. Sees mode-specific value proposition
3. Clicks "Try the Playground"
4. Signs in with Google (lead captured)
5. Experiences AI capabilities firsthand
6. Books a call or returns for more
```

## Learn More

- [CLAUDE.md](./CLAUDE.md) - Development guidelines for Claude Code
- [Next.js](https://nextjs.org/docs) - Framework docs
- [Convex](https://docs.convex.dev) - Database docs
- [Mastra](https://mastra.ai/docs) - AI agent framework

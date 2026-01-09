// Scripted conversations for each thread category
import type { ToolUsage } from "./agents";

export interface ScriptedMessage {
  role: "user" | "agent";
  agentId?: string;
  content: string;
  delay: number;
  isHandoff?: boolean;
  handoffFrom?: string;
  handoffTo?: string;
  toolsUsed?: ToolUsage[];
}

// ============================================================================
// GENERAL / PRODUCT LAUNCH - Multi-agent collaboration demo
// ============================================================================
export const generalConversation: ScriptedMessage[] = [
  {
    role: "user",
    content: "Help me create a landing page for our AI product with research and content.",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "orchestrator",
    content: "I'll coordinate the team. Starting with **Research Agent** for competitor analysis, then **Writing Agent** for content.",
    delay: 1200,
    toolsUsed: [
      { name: "route_task", status: "completed", result: "research" },
      { name: "assign_agents", status: "completed", result: "2 agents" },
    ],
  },
  {
    role: "agent",
    agentId: "orchestrator",
    content: "Handing off to Research Agent.",
    isHandoff: true,
    handoffFrom: "orchestrator",
    handoffTo: "research",
    delay: 800,
  },
  {
    role: "agent",
    agentId: "research",
    content: "**Competitor Analysis:**\n• OpenAI - Minimal, demo-focused\n• Anthropic - Clean, safety-first\n• Midjourney - Visual showcase\n\n**Recommendation:** Lead with demo, show differentiators.",
    delay: 1400,
    toolsUsed: [
      { name: "web_search", status: "completed", result: "12 results" },
      { name: "analyze_competitors", status: "completed", result: "3 analyzed" },
    ],
  },
  {
    role: "agent",
    agentId: "research",
    content: "Passing to Writing Agent.",
    isHandoff: true,
    handoffFrom: "research",
    handoffTo: "writing",
    delay: 800,
  },
  {
    role: "agent",
    agentId: "writing",
    content: "**Hero Section:**\n\n**Headline:** \"AI That Works The Way You Think\"\n**Subhead:** Intelligent automation that adapts to your workflow.\n**CTA:** Start Free Trial",
    delay: 1200,
    toolsUsed: [
      { name: "generate_copy", status: "completed", result: "hero section" },
    ],
  },
  {
    role: "user",
    content: "Yes, add the features section!",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "writing",
    content: "**Features:**\n\n• **Smart Automation** - Set up once, runs forever\n• **Enterprise Security** - SOC 2 compliant\n• **Real-time Sync** - Updates in milliseconds\n• **Custom Workflows** - Build exactly what you need",
    delay: 1200,
    toolsUsed: [
      { name: "generate_copy", status: "completed", result: "4 features" },
    ],
  },
  {
    role: "user",
    content: "Can you add a pricing section too?",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "writing",
    content: "**Pricing Tiers:**\n\n**Starter** - $29/mo\n• 1,000 API calls\n• Basic support\n\n**Pro** - $99/mo\n• Unlimited calls\n• Priority support\n\n**Enterprise** - Custom\n• Dedicated instance\n• SLA guarantee",
    delay: 1400,
    toolsUsed: [
      { name: "generate_copy", status: "completed", result: "3 tiers" },
      { name: "format_pricing", status: "completed" },
    ],
  },
  {
    role: "user",
    content: "Now let's implement it. Can Code Agent help?",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "writing",
    content: "Handing off to Code Agent.",
    isHandoff: true,
    handoffFrom: "writing",
    handoffTo: "code",
    delay: 800,
  },
  {
    role: "agent",
    agentId: "code",
    content: "I'll implement the landing page. Starting with the component structure using Next.js and Tailwind CSS.",
    delay: 1000,
    toolsUsed: [
      { name: "scaffold_component", status: "completed", result: "LandingPage.tsx" },
    ],
  },
  {
    role: "agent",
    agentId: "code",
    content: "```tsx\nexport function Hero() {\n  return (\n    <section className=\"py-24\">\n      <h1>AI That Works...</h1>\n    </section>\n  )\n}\n```\n\nHero component created.",
    delay: 1200,
    toolsUsed: [
      { name: "write_code", status: "completed", result: "Hero.tsx" },
    ],
  },
  {
    role: "agent",
    agentId: "code",
    content: "Features component with grid layout ready. Adding animations with Framer Motion.",
    delay: 1000,
    toolsUsed: [
      { name: "write_code", status: "completed", result: "Features.tsx" },
      { name: "add_dependency", status: "completed", result: "framer-motion" },
    ],
  },
  {
    role: "user",
    content: "Add some hover effects to the feature cards.",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "code",
    content: "Added hover effects:\n• Scale transform (1.02x)\n• Shadow elevation\n• Border glow animation\n\nTransitions set to 300ms ease-out.",
    delay: 1200,
    toolsUsed: [
      { name: "modify_styles", status: "completed", result: "card-hover" },
    ],
  },
  {
    role: "agent",
    agentId: "code",
    content: "Pricing component with toggle for monthly/yearly billing implemented.",
    delay: 1000,
    toolsUsed: [
      { name: "write_code", status: "completed", result: "Pricing.tsx" },
    ],
  },
  {
    role: "user",
    content: "Can we add testimonials from the research?",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "code",
    content: "Bringing Research Agent back for testimonial data.",
    isHandoff: true,
    handoffFrom: "code",
    handoffTo: "research",
    delay: 800,
  },
  {
    role: "agent",
    agentId: "research",
    content: "**Sample Testimonials:**\n\n\"Reduced our workflow time by 60%\" - TechCorp CEO\n\n\"Best AI tool we've integrated\" - StartupX CTO\n\n\"Enterprise-ready from day one\" - BigCo VP",
    delay: 1200,
    toolsUsed: [
      { name: "fetch_testimonials", status: "completed", result: "3 quotes" },
    ],
  },
  {
    role: "agent",
    agentId: "research",
    content: "Back to Code Agent for implementation.",
    isHandoff: true,
    handoffFrom: "research",
    handoffTo: "code",
    delay: 800,
  },
  {
    role: "agent",
    agentId: "code",
    content: "Testimonials carousel implemented with auto-play and manual navigation. Added avatar placeholders.",
    delay: 1200,
    toolsUsed: [
      { name: "write_code", status: "completed", result: "Testimonials.tsx" },
    ],
  },
  {
    role: "user",
    content: "What about mobile responsiveness?",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "code",
    content: "All components are mobile-first:\n\n• Hero: Stack layout below 768px\n• Features: 1-col on mobile, 2-col tablet, 4-col desktop\n• Pricing: Horizontal scroll on mobile\n• Nav: Hamburger menu with slide-out drawer",
    delay: 1400,
    toolsUsed: [
      { name: "audit_responsive", status: "completed", result: "all pass" },
    ],
  },
  {
    role: "user",
    content: "Add a contact form at the bottom.",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "code",
    content: "Contact form added with:\n• Name, email, message fields\n• Form validation with Zod\n• Submit handler ready for API integration\n• Success/error toast notifications",
    delay: 1200,
    toolsUsed: [
      { name: "write_code", status: "completed", result: "ContactForm.tsx" },
      { name: "add_dependency", status: "completed", result: "zod" },
    ],
  },
  {
    role: "agent",
    agentId: "orchestrator",
    content: "**Project Summary:**\n\nLanding page complete with:\n• Hero section with CTA\n• 4 feature cards with animations\n• 3-tier pricing with toggle\n• Testimonials carousel\n• Contact form\n\nReady for deployment!",
    delay: 1400,
    toolsUsed: [
      { name: "compile_summary", status: "completed" },
    ],
  },
  {
    role: "user",
    content: "Can we add SEO metadata?",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "code",
    content: "SEO metadata added:\n\n```tsx\nexport const metadata = {\n  title: 'AI Platform - Smart Automation',\n  description: 'Intelligent automation...',\n  openGraph: { ... }\n}\n```",
    delay: 1200,
    toolsUsed: [
      { name: "add_metadata", status: "completed", result: "SEO ready" },
    ],
  },
  {
    role: "user",
    content: "Perfect! Let's deploy it.",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "code",
    content: "Deployment initiated to Vercel. Build passing, estimated time: 45 seconds.",
    delay: 1000,
    toolsUsed: [
      { name: "deploy", status: "completed", result: "vercel" },
      { name: "build_check", status: "completed", result: "passed" },
    ],
  },
  {
    role: "agent",
    agentId: "code",
    content: "**Deployed!**\n\nLive URL: https://ai-landing.vercel.app\n\nAll lighthouse scores above 90. Great job team!",
    delay: 1200,
    toolsUsed: [
      { name: "lighthouse_audit", status: "completed", result: "90+ scores" },
    ],
  },
];

// ============================================================================
// RESEARCH PROJECT - Market analysis workspace
// ============================================================================
export const researchConversation: ScriptedMessage[] = [
  {
    role: "user",
    content: "I need a comprehensive market analysis for entering the AI chatbot space.",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "research",
    content: "Starting market analysis. I'll examine market size, competitors, trends, and opportunities.",
    delay: 1200,
    toolsUsed: [
      { name: "init_research", status: "completed", result: "4 areas" },
    ],
  },
  {
    role: "agent",
    agentId: "research",
    content: "**Market Size (2024):**\n\n• Global AI chatbot market: $5.4B\n• Expected CAGR: 23.3%\n• 2030 projection: $15.5B\n\nStrong growth trajectory confirmed.",
    delay: 1400,
    toolsUsed: [
      { name: "market_data", status: "completed", result: "Statista, Gartner" },
    ],
  },
  {
    role: "user",
    content: "Who are the main competitors?",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "research",
    content: "**Top Competitors:**\n\n1. **Intercom** - $1.3B valuation, enterprise focus\n2. **Drift** - $500M, sales-focused bots\n3. **Zendesk** - $10B, support integration\n4. **Freshdesk** - $3.5B, SMB market\n5. **ChatGPT** - Consumer disruption",
    delay: 1400,
    toolsUsed: [
      { name: "competitor_scan", status: "completed", result: "5 major players" },
    ],
  },
  {
    role: "agent",
    agentId: "research",
    content: "**Competitor Pricing Analysis:**\n\n| Company | Entry | Pro | Enterprise |\n|---------|-------|-----|------------|\n| Intercom | $74/mo | $395/mo | Custom |\n| Drift | $2,500/mo | Custom | Custom |\n| Zendesk | $49/mo | $99/mo | $150/mo |",
    delay: 1200,
    toolsUsed: [
      { name: "pricing_comparison", status: "completed", result: "3 analyzed" },
    ],
  },
  {
    role: "user",
    content: "What gaps exist in the market?",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "research",
    content: "**Market Gaps Identified:**\n\n1. **Mid-market pricing** - Gap between $50 and $2,500/mo\n2. **No-code builders** - Most require technical setup\n3. **Multi-language** - Poor non-English support\n4. **Analytics** - Limited conversation insights\n5. **Integration** - Complex API requirements",
    delay: 1400,
    toolsUsed: [
      { name: "gap_analysis", status: "completed", result: "5 opportunities" },
    ],
  },
  {
    role: "user",
    content: "What are the key trends?",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "research",
    content: "**2024 Trends:**\n\n• **Generative AI integration** - 78% of vendors adding LLMs\n• **Voice-first** - 45% growth in voice bots\n• **Omnichannel** - Single bot, multiple platforms\n• **Personalization** - AI-driven conversation flows\n• **Privacy focus** - On-premise deployments rising",
    delay: 1400,
    toolsUsed: [
      { name: "trend_analysis", status: "completed", result: "5 trends" },
    ],
  },
  {
    role: "agent",
    agentId: "research",
    content: "Should I bring in Writing Agent to help structure a report?",
    delay: 800,
  },
  {
    role: "user",
    content: "Yes, let's create a formal report.",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "research",
    content: "Handing off to Writing Agent.",
    isHandoff: true,
    handoffFrom: "research",
    handoffTo: "writing",
    delay: 800,
  },
  {
    role: "agent",
    agentId: "writing",
    content: "**Report Outline:**\n\n1. Executive Summary\n2. Market Overview\n3. Competitive Landscape\n4. Gap Analysis\n5. Trend Analysis\n6. Recommendations\n7. Appendix",
    delay: 1200,
    toolsUsed: [
      { name: "create_outline", status: "completed", result: "7 sections" },
    ],
  },
  {
    role: "agent",
    agentId: "writing",
    content: "**Executive Summary (Draft):**\n\nThe AI chatbot market presents a $5.4B opportunity with 23% annual growth. Key gaps in mid-market pricing and no-code solutions create entry points for new players...",
    delay: 1400,
    toolsUsed: [
      { name: "generate_copy", status: "completed", result: "exec summary" },
    ],
  },
  {
    role: "user",
    content: "Add specific recommendations.",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "writing",
    content: "**Strategic Recommendations:**\n\n1. **Target mid-market** - Price at $150-500/mo\n2. **No-code first** - Visual bot builder\n3. **Multi-language from launch** - 10+ languages\n4. **Analytics dashboard** - Conversation insights\n5. **Easy integrations** - 1-click connectors",
    delay: 1400,
    toolsUsed: [
      { name: "generate_copy", status: "completed", result: "5 recommendations" },
    ],
  },
  {
    role: "user",
    content: "What's the TAM, SAM, SOM?",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "writing",
    content: "Back to Research for market sizing.",
    isHandoff: true,
    handoffFrom: "writing",
    handoffTo: "research",
    delay: 800,
  },
  {
    role: "agent",
    agentId: "research",
    content: "**Market Sizing:**\n\n• **TAM:** $5.4B (total AI chatbot market)\n• **SAM:** $1.2B (mid-market segment)\n• **SOM:** $48M (realistic Y1-Y3 capture)\n\nBased on 4% SAM penetration over 3 years.",
    delay: 1400,
    toolsUsed: [
      { name: "market_sizing", status: "completed", result: "TAM/SAM/SOM" },
    ],
  },
  {
    role: "user",
    content: "What about customer acquisition costs?",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "research",
    content: "**CAC Benchmarks:**\n\n• Industry average: $150-300\n• Top performers: $80-120\n• Payback period: 6-12 months\n• LTV:CAC ratio target: 3:1 or higher\n\nRecommend starting with content marketing for lower CAC.",
    delay: 1400,
    toolsUsed: [
      { name: "cac_analysis", status: "completed", result: "benchmarks" },
    ],
  },
  {
    role: "user",
    content: "Include a SWOT analysis.",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "research",
    content: "**SWOT Analysis:**\n\n**Strengths:**\n• Fresh technology stack\n• Competitive pricing\n\n**Weaknesses:**\n• No brand recognition\n• Limited resources\n\n**Opportunities:**\n• Market gaps\n• AI trend wave\n\n**Threats:**\n• Established players\n• Tech giants entering",
    delay: 1400,
    toolsUsed: [
      { name: "swot_analysis", status: "completed", result: "4 quadrants" },
    ],
  },
  {
    role: "agent",
    agentId: "research",
    content: "Back to Writing for final report.",
    isHandoff: true,
    handoffFrom: "research",
    handoffTo: "writing",
    delay: 800,
  },
  {
    role: "agent",
    agentId: "writing",
    content: "Compiling final report with all sections. Adding visualizations and formatting.",
    delay: 1000,
    toolsUsed: [
      { name: "compile_report", status: "completed", result: "24 pages" },
    ],
  },
  {
    role: "agent",
    agentId: "writing",
    content: "**Report Complete!**\n\n• 24 pages\n• 8 charts/visualizations\n• Executive summary\n• Full analysis\n• Actionable recommendations\n\nReady for export as PDF.",
    delay: 1200,
    toolsUsed: [
      { name: "format_document", status: "completed", result: "PDF ready" },
    ],
  },
  {
    role: "user",
    content: "Add a timeline for market entry.",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "writing",
    content: "**Go-to-Market Timeline:**\n\n**Q1:** MVP development, beta users\n**Q2:** Launch, initial marketing\n**Q3:** Feature expansion, partnerships\n**Q4:** Scale, Series A prep\n\nTotal runway needed: $500K-800K",
    delay: 1400,
    toolsUsed: [
      { name: "generate_timeline", status: "completed", result: "4 quarters" },
    ],
  },
  {
    role: "user",
    content: "Perfect, export the final report.",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "writing",
    content: "**Report Exported!**\n\nFile: Market_Analysis_AI_Chatbot_2024.pdf\nSize: 2.4 MB\nPages: 26 (with appendix)\n\nAlso created slide deck version for presentations.",
    delay: 1200,
    toolsUsed: [
      { name: "export_pdf", status: "completed", result: "2.4 MB" },
      { name: "create_slides", status: "completed", result: "15 slides" },
    ],
  },
];

// ============================================================================
// CODE REVIEW - Technical discussion workspace
// ============================================================================
export const codeReviewConversation: ScriptedMessage[] = [
  {
    role: "user",
    content: "Can you review this authentication module I wrote?",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "code",
    content: "I'll analyze your auth module. Sharing my screen to walk through the code.",
    delay: 1000,
    toolsUsed: [
      { name: "load_file", status: "completed", result: "auth.ts" },
    ],
  },
  {
    role: "agent",
    agentId: "code",
    content: "**Initial Observations:**\n\n• File: 245 lines\n• Functions: 8\n• Dependencies: 4\n• Test coverage: 62%\n\nLet me analyze each function.",
    delay: 1200,
    toolsUsed: [
      { name: "analyze_file", status: "completed", result: "8 functions" },
    ],
  },
  {
    role: "agent",
    agentId: "code",
    content: "**Issue #1 - Security:**\n\n```ts\n// Current (risky)\nconst token = jwt.sign(user, SECRET)\n\n// Recommended\nconst token = jwt.sign(\n  { sub: user.id, iat: now },\n  SECRET,\n  { expiresIn: '1h' }\n)\n```\n\nAdd expiration and limit payload.",
    delay: 1400,
    toolsUsed: [
      { name: "security_scan", status: "completed", result: "1 issue" },
    ],
  },
  {
    role: "user",
    content: "Good catch. What else?",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "code",
    content: "**Issue #2 - Error Handling:**\n\n```ts\n// Current\ntry { ... } catch (e) { throw e }\n\n// Recommended\ncatch (e) {\n  logger.error('Auth failed', { error: e })\n  throw new AuthError('INVALID_CREDS')\n}\n```\n\nDon't expose internal errors.",
    delay: 1400,
    toolsUsed: [
      { name: "error_analysis", status: "completed", result: "3 issues" },
    ],
  },
  {
    role: "agent",
    agentId: "code",
    content: "**Issue #3 - Password Hashing:**\n\n```ts\n// Current\nconst hash = bcrypt.hash(pw, 10)\n\n// Recommended\nconst SALT_ROUNDS = 12\nconst hash = await bcrypt.hash(pw, SALT_ROUNDS)\n```\n\nIncrease salt rounds, use await.",
    delay: 1200,
    toolsUsed: [
      { name: "crypto_audit", status: "completed", result: "weak hash" },
    ],
  },
  {
    role: "user",
    content: "What about the rate limiting?",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "code",
    content: "**Rate Limiting Review:**\n\nCurrent implementation looks good!\n\n• 5 attempts per 15 minutes\n• IP-based tracking\n• Exponential backoff\n\nSuggestion: Add user-based limiting too.",
    delay: 1200,
    toolsUsed: [
      { name: "review_ratelimit", status: "completed", result: "good" },
    ],
  },
  {
    role: "agent",
    agentId: "code",
    content: "**Issue #4 - Session Management:**\n\n```ts\n// Missing: session invalidation\nasync function logout(userId) {\n  await redis.del(`session:${userId}`)\n  await redis.del(`refresh:${userId}`)\n}\n```\n\nAdd proper cleanup on logout.",
    delay: 1400,
    toolsUsed: [
      { name: "session_audit", status: "completed", result: "missing logout" },
    ],
  },
  {
    role: "user",
    content: "Can you check the TypeScript types?",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "code",
    content: "**Type Analysis:**\n\n• 3 `any` types found - should be typed\n• Missing return types on 2 functions\n• User interface incomplete\n\nLet me generate proper types.",
    delay: 1200,
    toolsUsed: [
      { name: "type_check", status: "completed", result: "5 issues" },
    ],
  },
  {
    role: "agent",
    agentId: "code",
    content: "**Improved Types:**\n\n```ts\ninterface AuthResult {\n  user: User\n  token: string\n  refreshToken: string\n  expiresAt: Date\n}\n\ninterface AuthError {\n  code: 'INVALID' | 'EXPIRED' | 'LOCKED'\n  message: string\n}\n```",
    delay: 1200,
    toolsUsed: [
      { name: "generate_types", status: "completed", result: "2 interfaces" },
    ],
  },
  {
    role: "user",
    content: "What about testing coverage?",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "code",
    content: "**Test Coverage Analysis:**\n\n• Current: 62%\n• login(): 85%\n• register(): 70%\n• refreshToken(): 45%\n• logout(): 30%\n\nMissing edge case tests.",
    delay: 1200,
    toolsUsed: [
      { name: "coverage_report", status: "completed", result: "62%" },
    ],
  },
  {
    role: "agent",
    agentId: "code",
    content: "**Suggested Tests:**\n\n```ts\ndescribe('auth', () => {\n  it('locks after 5 failed attempts')\n  it('rejects expired tokens')\n  it('handles concurrent sessions')\n  it('invalidates all sessions on pw change')\n})\n```",
    delay: 1200,
    toolsUsed: [
      { name: "suggest_tests", status: "completed", result: "4 tests" },
    ],
  },
  {
    role: "user",
    content: "Any performance concerns?",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "code",
    content: "**Performance Review:**\n\n• bcrypt is blocking - use worker threads\n• N+1 query in session check\n• No connection pooling for Redis\n\nThese could cause issues at scale.",
    delay: 1400,
    toolsUsed: [
      { name: "perf_analysis", status: "completed", result: "3 concerns" },
    ],
  },
  {
    role: "agent",
    agentId: "code",
    content: "**Fix for bcrypt blocking:**\n\n```ts\nimport { Worker } from 'worker_threads'\n\nasync function hashPassword(pw: string) {\n  return new Promise((resolve) => {\n    const worker = new Worker('./hash-worker.js')\n    worker.postMessage(pw)\n    worker.on('message', resolve)\n  })\n}\n```",
    delay: 1400,
    toolsUsed: [
      { name: "generate_fix", status: "completed", result: "worker" },
    ],
  },
  {
    role: "user",
    content: "Should I add 2FA support?",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "code",
    content: "**2FA Implementation Plan:**\n\n1. Add TOTP library (otplib)\n2. Store secret per user (encrypted)\n3. Add verification step to login\n4. Backup codes for recovery\n5. Remember trusted devices",
    delay: 1200,
    toolsUsed: [
      { name: "plan_feature", status: "completed", result: "5 steps" },
    ],
  },
  {
    role: "agent",
    agentId: "code",
    content: "**2FA Code Sample:**\n\n```ts\nimport { authenticator } from 'otplib'\n\nconst secret = authenticator.generateSecret()\nconst token = authenticator.generate(secret)\nconst isValid = authenticator.verify({ token, secret })\n```",
    delay: 1200,
    toolsUsed: [
      { name: "code_sample", status: "completed", result: "TOTP" },
    ],
  },
  {
    role: "user",
    content: "Great! Summarize all the changes needed.",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "code",
    content: "**Code Review Summary:**\n\n**Critical (fix now):**\n• JWT expiration\n• Error sanitization\n• Salt rounds increase\n\n**Important:**\n• Session cleanup\n• Type improvements\n• More tests\n\n**Nice to have:**\n• 2FA support\n• Worker threads",
    delay: 1400,
    toolsUsed: [
      { name: "summarize_review", status: "completed", result: "8 items" },
    ],
  },
  {
    role: "user",
    content: "Can you create a PR with the critical fixes?",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "code",
    content: "**PR Created:**\n\nBranch: fix/auth-security-improvements\n\nChanges:\n• +45 lines, -12 lines\n• 3 files modified\n• All tests passing\n\nReady for review!",
    delay: 1200,
    toolsUsed: [
      { name: "create_pr", status: "completed", result: "#127" },
      { name: "run_tests", status: "completed", result: "all pass" },
    ],
  },
  {
    role: "agent",
    agentId: "code",
    content: "**CI Pipeline:**\n\n• Lint: Passed\n• Types: Passed\n• Tests: 47/47 passed\n• Coverage: 78% (+16%)\n• Security scan: No issues\n\nPR ready for merge.",
    delay: 1200,
    toolsUsed: [
      { name: "ci_status", status: "completed", result: "all green" },
    ],
  },
];

// ============================================================================
// CONTENT HUB - Writing & content creation workspace
// ============================================================================
export const contentConversation: ScriptedMessage[] = [
  {
    role: "user",
    content: "I need to create a blog post about AI automation for small businesses.",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "writing",
    content: "Great topic! Let me start with some research to make this authoritative.",
    delay: 1000,
    toolsUsed: [
      { name: "init_content", status: "completed", result: "blog post" },
    ],
  },
  {
    role: "agent",
    agentId: "writing",
    content: "Bringing in Research Agent for data.",
    isHandoff: true,
    handoffFrom: "writing",
    handoffTo: "research",
    delay: 800,
  },
  {
    role: "agent",
    agentId: "research",
    content: "**Key Statistics:**\n\n• 67% of SMBs use at least one AI tool\n• Average time saved: 12 hrs/week\n• ROI within 6 months: 78%\n• Top use case: Customer service (45%)",
    delay: 1400,
    toolsUsed: [
      { name: "fetch_stats", status: "completed", result: "4 data points" },
    ],
  },
  {
    role: "agent",
    agentId: "research",
    content: "**Popular Tools for SMBs:**\n\n1. ChatGPT - Content & support\n2. Jasper - Marketing copy\n3. Zapier - Workflow automation\n4. HubSpot AI - CRM automation\n5. QuickBooks AI - Bookkeeping",
    delay: 1200,
    toolsUsed: [
      { name: "tool_research", status: "completed", result: "5 tools" },
    ],
  },
  {
    role: "agent",
    agentId: "research",
    content: "Back to Writing Agent.",
    isHandoff: true,
    handoffFrom: "research",
    handoffTo: "writing",
    delay: 800,
  },
  {
    role: "agent",
    agentId: "writing",
    content: "**Blog Outline:**\n\n1. Hook: The AI revolution isn't just for big tech\n2. Current state of SMB AI adoption\n3. Top 5 automation use cases\n4. ROI and time savings\n5. Getting started guide\n6. CTA: Free consultation",
    delay: 1200,
    toolsUsed: [
      { name: "create_outline", status: "completed", result: "6 sections" },
    ],
  },
  {
    role: "user",
    content: "I like it. Start with the intro.",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "writing",
    content: "**Introduction:**\n\nThink AI automation is only for Fortune 500 companies with massive IT budgets? Think again.\n\nIn 2024, 67% of small businesses are already using AI tools - and they're seeing results. We're talking 12+ hours saved per week and ROI within 6 months.",
    delay: 1400,
    toolsUsed: [
      { name: "generate_copy", status: "completed", result: "intro" },
    ],
  },
  {
    role: "user",
    content: "Make it more conversational.",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "writing",
    content: "**Revised Intro:**\n\nLet's be honest - when you hear \"AI automation,\" you probably picture a tech giant with endless resources, right?\n\nHere's the thing: that's not the reality anymore. Small businesses are quietly crushing it with AI, and you don't need a computer science degree to join them.",
    delay: 1200,
    toolsUsed: [
      { name: "rewrite_copy", status: "completed", result: "conversational" },
    ],
  },
  {
    role: "user",
    content: "Perfect! Now the use cases section.",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "writing",
    content: "**Top 5 AI Automation Use Cases:**\n\n**1. Customer Service Chatbots**\nHandle 80% of inquiries automatically. Your customers get instant answers; you get your weekends back.\n\n**2. Email Marketing**\nAI writes subject lines that get 35% higher open rates. Set it and forget it.",
    delay: 1400,
    toolsUsed: [
      { name: "generate_copy", status: "completed", result: "2 use cases" },
    ],
  },
  {
    role: "agent",
    agentId: "writing",
    content: "**3. Social Media Management**\nSchedule a month of posts in 30 minutes. AI suggests optimal posting times and hashtags.\n\n**4. Invoice Processing**\nScan, categorize, and file invoices automatically. Say goodbye to data entry.\n\n**5. Lead Scoring**\nAI identifies your hottest prospects so sales focuses on deals most likely to close.",
    delay: 1200,
    toolsUsed: [
      { name: "generate_copy", status: "completed", result: "3 use cases" },
    ],
  },
  {
    role: "user",
    content: "Add a real example for each.",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "writing",
    content: "Need specific case studies. Back to Research.",
    isHandoff: true,
    handoffFrom: "writing",
    handoffTo: "research",
    delay: 800,
  },
  {
    role: "agent",
    agentId: "research",
    content: "**Real Examples:**\n\n• **Chatbots:** Local plumber reduced call volume 60%\n• **Email:** Bakery doubled newsletter conversions\n• **Social:** Fitness studio grew followers 400%\n• **Invoices:** Accountant saved 15 hrs/week\n• **Leads:** Real estate agent closed 30% more deals",
    delay: 1400,
    toolsUsed: [
      { name: "case_study_search", status: "completed", result: "5 examples" },
    ],
  },
  {
    role: "agent",
    agentId: "research",
    content: "Back to Writing.",
    isHandoff: true,
    handoffFrom: "research",
    handoffTo: "writing",
    delay: 800,
  },
  {
    role: "agent",
    agentId: "writing",
    content: "Integrating examples into each use case with storytelling approach.",
    delay: 1000,
    toolsUsed: [
      { name: "integrate_examples", status: "completed" },
    ],
  },
  {
    role: "user",
    content: "Now write the getting started guide.",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "writing",
    content: "**Getting Started in 4 Steps:**\n\n**Step 1: Identify Your Time Sinks**\nTrack your week. Where do you spend hours on repetitive tasks?\n\n**Step 2: Start Small**\nPick ONE process to automate. Don't try to transform everything at once.\n\n**Step 3: Choose the Right Tool**\nMatch the tool to your skill level. Most have free tiers.",
    delay: 1400,
    toolsUsed: [
      { name: "generate_copy", status: "completed", result: "guide" },
    ],
  },
  {
    role: "agent",
    agentId: "writing",
    content: "**Step 4: Measure and Iterate**\nTrack time saved and results. Double down on what works.\n\n**Pro tip:** Join a community. Facebook groups for your industry + AI are goldmines for tips.",
    delay: 1200,
    toolsUsed: [
      { name: "generate_copy", status: "completed", result: "steps 4+" },
    ],
  },
  {
    role: "user",
    content: "Add SEO keywords.",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "writing",
    content: "**SEO Keywords Integrated:**\n\n• Primary: \"AI automation small business\"\n• Secondary: \"business automation tools\"\n• Long-tail: \"how to automate small business\"\n• Related: \"AI for SMB\", \"automation ROI\"\n\nKeyword density: 1.5% (optimal)",
    delay: 1200,
    toolsUsed: [
      { name: "seo_optimize", status: "completed", result: "4 keywords" },
    ],
  },
  {
    role: "user",
    content: "Write the meta description.",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "writing",
    content: "**Meta Description (155 chars):**\n\nDiscover how small businesses are saving 12+ hours per week with AI automation. Learn the top 5 use cases and get started today. Free guide inside.",
    delay: 1000,
    toolsUsed: [
      { name: "generate_meta", status: "completed", result: "155 chars" },
    ],
  },
  {
    role: "user",
    content: "Create social media posts to promote it.",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "writing",
    content: "**LinkedIn Post:**\n\nI used to spend 15 hours a week on tasks AI now handles in 15 minutes.\n\nHere's what changed:\n• Chatbots handle 80% of customer questions\n• Email writes itself (seriously)\n• Invoices? Automated.\n\nNew blog post breaks it all down.\n\nLink in comments.",
    delay: 1400,
    toolsUsed: [
      { name: "generate_social", status: "completed", result: "LinkedIn" },
    ],
  },
  {
    role: "agent",
    agentId: "writing",
    content: "**Twitter/X Thread:**\n\n1/ Small business owners: You don't need a tech team to use AI.\n\n2/ 67% of SMBs are already doing it. Here's what they know that you don't:\n\n3/ Top 5 automations that actually work (thread)\n\n[+ 5 more tweets with tips]",
    delay: 1200,
    toolsUsed: [
      { name: "generate_social", status: "completed", result: "Twitter thread" },
    ],
  },
  {
    role: "user",
    content: "Great! Compile everything.",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "writing",
    content: "**Content Package Complete:**\n\n• Blog post: 1,847 words\n• Meta description: 155 chars\n• LinkedIn post: 280 chars\n• Twitter thread: 8 tweets\n• SEO score: 92/100\n\nAll exported to Google Docs.",
    delay: 1200,
    toolsUsed: [
      { name: "compile_content", status: "completed", result: "4 assets" },
      { name: "export_docs", status: "completed", result: "Google Docs" },
    ],
  },
  {
    role: "user",
    content: "Can you suggest images?",
    delay: 1000,
  },
  {
    role: "agent",
    agentId: "writing",
    content: "**Image Suggestions:**\n\n1. Hero: Small business owner smiling at laptop\n2. Stats: Infographic with key numbers\n3. Use cases: Icon set for 5 automations\n4. CTA: Professional consultation mockup\n\nStock sources: Unsplash, Pexels (free)",
    delay: 1200,
    toolsUsed: [
      { name: "suggest_images", status: "completed", result: "4 images" },
    ],
  },
  {
    role: "agent",
    agentId: "writing",
    content: "**Content Delivery:**\n\nAll assets ready!\n\n• Blog: ai-automation-smb.docx\n• Social: social-posts.docx\n• Images: /images folder\n• SEO: keywords-report.xlsx\n\nReady to publish!",
    delay: 1200,
    toolsUsed: [
      { name: "package_delivery", status: "completed", result: "4 files" },
    ],
  },
];

// ============================================================================
// EXPORT ALL CONVERSATIONS
// ============================================================================
export const conversations: Record<string, ScriptedMessage[]> = {
  general: generalConversation,
  "research-project": researchConversation,
  "code-review": codeReviewConversation,
  "content-hub": contentConversation,
};

export function getConversationForThread(threadId: string): ScriptedMessage[] {
  return conversations[threadId] || generalConversation;
}

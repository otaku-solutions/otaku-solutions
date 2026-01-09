// Multi-Agent Demo Data

// ============================================================================
// INTERFACES
// ============================================================================

export interface Agent {
  id: string;
  name: string;
  role: string;
  description: string;
  avatar: string; // Lucide icon name
  color: "primary" | "accent" | "success" | "warning";
  colorHex: string;
  capabilities: string[];
  isOnline: boolean;
}

export interface Thread {
  id: string;
  name: string;
  description?: string;
  icon: string; // Lucide icon name
  lastMessage?: string;
  lastMessageTime?: Date;
  unreadCount: number;
  isPinned: boolean;
  activeAgents: string[]; // Agent IDs
  messages: AgentMessage[];
}

export interface ToolUsage {
  name: string;
  status: "running" | "completed" | "failed";
  result?: string;
}

export interface AgentMessage {
  id: string;
  role: "user" | "agent";
  agentId?: string;
  content: string;
  timestamp: Date;
  isHandoff?: boolean;
  handoffFrom?: string;
  handoffTo?: string;
  toolsUsed?: ToolUsage[];
}

// ============================================================================
// AGENTS
// ============================================================================

export const agents: Agent[] = [
  {
    id: "orchestrator",
    name: "Orchestrator",
    role: "Team Lead",
    description: "I coordinate between agents and route requests to the right specialists.",
    avatar: "Workflow",
    color: "warning",
    colorHex: "#fbbf24",
    capabilities: ["Task routing", "Coordination", "Planning", "Delegation"],
    isOnline: true,
  },
  {
    id: "research",
    name: "Research Agent",
    role: "Information Specialist",
    description: "I gather and synthesize information from multiple sources.",
    avatar: "Search",
    color: "accent",
    colorHex: "#22d3ee",
    capabilities: ["Research", "Data analysis", "Fact checking", "Summarization"],
    isOnline: true,
  },
  {
    id: "writing",
    name: "Writing Agent",
    role: "Content Creator",
    description: "I help craft compelling content, copy, and documentation.",
    avatar: "PenTool",
    color: "primary",
    colorHex: "#6366f1",
    capabilities: ["Copywriting", "Editing", "Content strategy", "Documentation"],
    isOnline: true,
  },
  {
    id: "code",
    name: "Code Agent",
    role: "Developer Assistant",
    description: "I assist with code, debugging, and technical solutions.",
    avatar: "Code",
    color: "success",
    colorHex: "#34d399",
    capabilities: ["Code review", "Debugging", "Architecture", "Best practices"],
    isOnline: true,
  },
];

// Helper to get agent by ID
export function getAgentById(id: string): Agent | undefined {
  return agents.find((a) => a.id === id);
}

// ============================================================================
// RESPONSE PATTERNS
// ============================================================================

interface ResponsePattern {
  agentId: string;
  keywords: string[];
  responses: string[];
  handoffTriggers?: { keywords: string[]; toAgentId: string }[];
}

const responsePatterns: ResponsePattern[] = [
  {
    agentId: "orchestrator",
    keywords: ["help", "start", "hello", "hi", "hey", "what can"],
    responses: [
      `I'll help coordinate our team. What would you like to work on?\n\n**Our specialists:**\n- **Research Agent** - Information gathering & analysis\n- **Writing Agent** - Content creation & editing\n- **Code Agent** - Technical assistance\n\nJust describe what you need and I'll route it to the right expert!`,
      `Hello! I'm the Orchestrator - I manage our AI team. We have specialists for research, writing, and coding.\n\nWhat project can we help you with today?`,
    ],
    handoffTriggers: [
      { keywords: ["research", "find", "data", "information", "analyze", "study"], toAgentId: "research" },
      { keywords: ["write", "content", "copy", "blog", "article", "edit", "draft"], toAgentId: "writing" },
      { keywords: ["code", "debug", "implement", "function", "bug", "api", "program"], toAgentId: "code" },
    ],
  },
  {
    agentId: "research",
    keywords: ["research", "find", "data", "analyze", "information", "study", "investigate"],
    responses: [
      `I've analyzed the available data. Here's what I found:\n\n**Key Findings:**\n1. Market trend shows 23% growth YoY\n2. Three main competitors identified\n3. Customer sentiment is predominantly positive (78%)\n\nWould you like me to dig deeper into any of these areas?`,
      `Based on my research:\n\n**Summary:**\n- Primary sources indicate strong demand\n- Industry reports show emerging opportunities\n- Key stakeholders are receptive\n\nShall I compile a detailed report or hand this to the Writing Agent for documentation?`,
    ],
    handoffTriggers: [
      { keywords: ["write", "document", "report", "draft", "summarize"], toAgentId: "writing" },
    ],
  },
  {
    agentId: "writing",
    keywords: ["write", "content", "copy", "blog", "article", "edit", "draft", "document"],
    responses: [
      `I'll help craft that content. Here's a draft structure:\n\n**Outline:**\n1. **Hook** - Engaging opening that addresses pain point\n2. **Context** - Background and relevance\n3. **Solution** - Your value proposition\n4. **CTA** - Clear next steps\n\nWant me to expand on any section?`,
      `Here's what I've drafted:\n\n---\n*Transform your workflow with intelligent automation. Our AI agents work 24/7, handling tasks that used to take hours in mere minutes.*\n\n---\n\nShall I adjust the tone, length, or focus?`,
    ],
    handoffTriggers: [
      { keywords: ["research", "data", "facts", "verify"], toAgentId: "research" },
      { keywords: ["code", "implement", "technical"], toAgentId: "code" },
    ],
  },
  {
    agentId: "code",
    keywords: ["code", "debug", "implement", "function", "bug", "api", "program", "script"],
    responses: [
      `I can help with that technical challenge. Here's my approach:\n\n\`\`\`typescript\n// Example implementation\nasync function processData(input: Data) {\n  const validated = await validate(input);\n  const result = await transform(validated);\n  return result;\n}\n\`\`\`\n\nShall I explain the logic or suggest optimizations?`,
      `Looking at this from a technical perspective:\n\n**Recommendations:**\n1. Use async/await for better readability\n2. Add error handling with try/catch\n3. Consider caching for performance\n4. Write unit tests for edge cases\n\nWant me to implement any of these improvements?`,
    ],
    handoffTriggers: [
      { keywords: ["document", "explain", "write docs"], toAgentId: "writing" },
      { keywords: ["research", "best practice", "compare"], toAgentId: "research" },
    ],
  },
];

// Default response when no pattern matches
const defaultResponses: Record<string, string[]> = {
  orchestrator: [
    `I understand you need assistance. Let me route this to the appropriate specialist.\n\nCould you tell me more about whether this involves:\n- **Research** (finding information)\n- **Writing** (creating content)\n- **Code** (technical work)`,
  ],
  research: [
    `I can investigate that for you. To provide the best analysis, could you specify:\n- What specific information you need?\n- Any particular sources or constraints?\n- The timeframe or scope?`,
  ],
  writing: [
    `I'd be happy to help with your content needs. What format are you looking for?\n- Blog post / Article\n- Marketing copy\n- Documentation\n- Email / Communication`,
  ],
  code: [
    `I can assist with that technical task. To help effectively:\n- What language/framework are you using?\n- What's the expected behavior?\n- Any error messages you're seeing?`,
  ],
};

// ============================================================================
// RESPONSE GENERATION
// ============================================================================

export function selectRespondingAgent(content: string, activeAgents: Agent[]): Agent {
  const lowerContent = content.toLowerCase();

  // Check for @ mentions
  for (const agent of activeAgents) {
    if (lowerContent.includes(`@${agent.name.toLowerCase()}`)) {
      return agent;
    }
  }

  // Check for keyword matches
  for (const pattern of responsePatterns) {
    const agent = activeAgents.find((a) => a.id === pattern.agentId);
    if (agent && pattern.keywords.some((kw) => lowerContent.includes(kw))) {
      return agent;
    }
  }

  // Default to orchestrator if available, else first agent
  return activeAgents.find((a) => a.id === "orchestrator") || activeAgents[0];
}

export function generateAgentResponse(content: string, agent: Agent): string {
  const lowerContent = content.toLowerCase();
  const pattern = responsePatterns.find((p) => p.agentId === agent.id);

  if (pattern) {
    // Check if any keywords match
    const hasMatch = pattern.keywords.some((kw) => lowerContent.includes(kw));
    if (hasMatch && pattern.responses.length > 0) {
      return pattern.responses[Math.floor(Math.random() * pattern.responses.length)];
    }
  }

  // Use default response for this agent
  const defaults = defaultResponses[agent.id] || defaultResponses.orchestrator;
  return defaults[Math.floor(Math.random() * defaults.length)];
}

export function determineHandoff(content: string, currentAgent: Agent): Agent | null {
  const lowerContent = content.toLowerCase();
  const pattern = responsePatterns.find((p) => p.agentId === currentAgent.id);

  if (pattern?.handoffTriggers) {
    for (const trigger of pattern.handoffTriggers) {
      if (trigger.keywords.some((kw) => lowerContent.includes(kw))) {
        const targetAgent = agents.find((a) => a.id === trigger.toAgentId);
        if (targetAgent && targetAgent.id !== currentAgent.id) {
          return targetAgent;
        }
      }
    }
  }

  return null;
}

export function createHandoffMessage(from: Agent, to: Agent): AgentMessage {
  return {
    id: generateMessageId(),
    role: "agent",
    agentId: from.id,
    content: `I'm bringing in **${to.name}** to help with this. They're our specialist in ${to.capabilities[0].toLowerCase()}.`,
    timestamp: new Date(),
    isHandoff: true,
    handoffFrom: from.id,
    handoffTo: to.id,
  };
}

// ============================================================================
// INITIAL THREADS
// ============================================================================

export const initialThreads: Thread[] = [
  {
    id: "general",
    name: "General",
    description: "Multi-agent workspace",
    icon: "Hash",
    lastMessage: "How can we help you today?",
    lastMessageTime: new Date(),
    unreadCount: 0,
    isPinned: true,
    activeAgents: ["orchestrator", "research", "writing", "code"],
    messages: [
      {
        id: "welcome-1",
        role: "agent",
        agentId: "orchestrator",
        content: `Welcome to the AI Agents workspace! I'm the **Orchestrator** and I'll help coordinate our team.\n\n**Available Agents:**\n- **Research Agent** - Information gathering & analysis\n- **Writing Agent** - Content creation & editing  \n- **Code Agent** - Technical assistance\n\nJust ask anything and I'll route it to the right specialist, or mention an agent directly with @name.`,
        timestamp: new Date(Date.now() - 60000),
      },
    ],
  },
  {
    id: "research-project",
    name: "Research Project",
    description: "Market analysis workspace",
    icon: "Search",
    lastMessage: "I found 3 relevant studies...",
    lastMessageTime: new Date(Date.now() - 3600000),
    unreadCount: 2,
    isPinned: false,
    activeAgents: ["research", "writing"],
    messages: [
      {
        id: "research-1",
        role: "agent",
        agentId: "research",
        content: `This thread is dedicated to our market research project.\n\nI've already gathered some initial data:\n- Industry reports from Q3 2024\n- Competitor analysis draft\n- Customer survey results\n\nWhat aspect should we focus on first?`,
        timestamp: new Date(Date.now() - 7200000),
      },
      {
        id: "research-2",
        role: "user",
        content: "Can you analyze the competitor pricing strategies?",
        timestamp: new Date(Date.now() - 5400000),
      },
      {
        id: "research-3",
        role: "agent",
        agentId: "research",
        content: `**Competitor Pricing Analysis:**\n\n| Competitor | Entry Tier | Pro Tier | Enterprise |\n|------------|------------|----------|------------|\n| Company A  | $29/mo     | $99/mo   | Custom     |\n| Company B  | $49/mo     | $149/mo  | $499/mo    |\n| Company C  | Free       | $79/mo   | Custom     |\n\n**Key Insights:**\n1. Freemium models gaining traction\n2. Enterprise pricing increasingly custom\n3. Average Pro tier: $109/mo\n\nShall I have the Writing Agent draft a positioning document?`,
        timestamp: new Date(Date.now() - 3600000),
      },
    ],
  },
  {
    id: "code-review",
    name: "Code Review",
    description: "Technical discussion",
    icon: "Code",
    lastMessage: "The refactor looks good!",
    lastMessageTime: new Date(Date.now() - 7200000),
    unreadCount: 0,
    isPinned: false,
    activeAgents: ["code"],
    messages: [
      {
        id: "code-1",
        role: "agent",
        agentId: "code",
        content: `Welcome to the Code Review thread. I'm here to help with:\n\n- Code reviews and feedback\n- Debugging assistance\n- Architecture discussions\n- Best practices recommendations\n\nPaste any code you'd like me to review!`,
        timestamp: new Date(Date.now() - 86400000),
      },
    ],
  },
  {
    id: "content-hub",
    name: "Content Hub",
    description: "Writing & content creation",
    icon: "PenTool",
    lastMessage: "Draft ready for review",
    lastMessageTime: new Date(Date.now() - 14400000),
    unreadCount: 1,
    isPinned: false,
    activeAgents: ["writing", "research"],
    messages: [
      {
        id: "content-1",
        role: "agent",
        agentId: "writing",
        content: `This is our content creation workspace. I can help with:\n\n- Blog posts & articles\n- Marketing copy\n- Documentation\n- Email campaigns\n\nThe Research Agent is also available here for fact-checking and data support.\n\nWhat content project are we working on?`,
        timestamp: new Date(Date.now() - 28800000),
      },
    ],
  },
];

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

export function generateMessageId(): string {
  return `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function getTypingDuration(message: string): number {
  // Simulate typing based on message length, cap at 2.5 seconds
  return Math.min(800 + message.length * 10, 2500);
}

// Get thread by ID with specific starting agents
export function getThreadForDemo(threadId: string): Thread | undefined {
  return initialThreads.find((t) => t.id === threadId);
}

// Clone threads for fresh state
export function cloneThreads(): Thread[] {
  return initialThreads.map((thread) => ({
    ...thread,
    messages: thread.messages.map((msg) => ({ ...msg })),
  }));
}

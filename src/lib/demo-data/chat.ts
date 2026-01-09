// AI Chat Demo Data

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  model?: "claude" | "chatgpt";
}

export interface SuggestedPrompt {
  id: string;
  label: string;
  prompt: string;
  category: "automation" | "voice" | "training" | "general";
}

// Mock AI responses based on keywords
const responsePatterns: { keywords: string[]; response: string }[] = [
  {
    keywords: ["automate", "automation", "workflow", "process"],
    response: `I can help you automate repetitive business processes. Here's what we typically do:

1. **Identify manual tasks** - We audit your current workflows to find automation opportunities
2. **Design workflows** - Using tools like Make or n8n, we create custom automation flows
3. **Integrate systems** - Connect your CRM, email, databases, and other tools
4. **Deploy & monitor** - Set up error handling and monitoring for reliability

Would you like me to explain any of these steps in more detail?`,
  },
  {
    keywords: ["voice", "agent", "call", "phone", "vapi", "retell"],
    response: `Our Voice AI agents can handle customer calls 24/7 with natural conversation. Here's what they can do:

- **Inbound calls** - Answer customer inquiries, schedule appointments, qualify leads
- **Outbound calls** - Follow-up calls, reminders, surveys
- **Integration** - Connect to your CRM, calendar, and booking systems

We use platforms like VAPI and Retell to build custom voice agents. The average setup takes 2-3 weeks depending on complexity.

Would you like to learn more about voice agent capabilities?`,
  },
  {
    keywords: ["train", "training", "learn", "course", "bootcamp"],
    response: `We offer several training programs to help you master AI and automation:

**For Individuals:**
- **Starter (Free)** - Introduction to AI tools and basic automation
- **Operator ($497)** - Deep dive into building workflows with Make/n8n
- **Builder ($97/mo)** - Advanced AI agent development and integration

**For Teams:**
- Custom workshops tailored to your industry
- Hands-on training with your actual systems

Which program interests you most?`,
  },
  {
    keywords: ["price", "cost", "pricing", "how much", "quote"],
    response: `Our pricing depends on the scope of your project. Here's a general overview:

**Automation Projects:** Starting at $2,500
- Simple 2-3 step workflows: $2,500-$5,000
- Complex multi-system integrations: $5,000-$15,000

**Voice Agents:** Starting at $5,000
- Basic inbound agent: $5,000-$8,000
- Full-featured agent with CRM integration: $10,000-$20,000

**Training:**
- Individual courses: $97-$497
- Team workshops: Custom pricing

Would you like a detailed quote for your specific needs?`,
  },
  {
    keywords: ["hello", "hi", "hey", "help", "start"],
    response: `Hello! I'm here to help you explore how AI and automation can transform your business.

I can assist with:
- **Automation** - Streamlining repetitive tasks and workflows
- **Voice Agents** - AI-powered phone systems for customer service
- **Training** - Learning to build your own AI solutions

What would you like to know more about?`,
  },
];

// Default response for unmatched queries
const defaultResponse = `That's an interesting question! At Otaku Solutions, we specialize in:

- **Custom Automations** - Connecting your tools and automating workflows
- **Voice AI Agents** - 24/7 AI-powered phone systems
- **AI Training** - Courses and workshops for individuals and teams

Could you tell me more about what you're looking to accomplish? I'd be happy to explain how we can help with your specific needs.`;

// Get mock response based on user message
export function getMockResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase();

  for (const pattern of responsePatterns) {
    if (pattern.keywords.some((keyword) => lowerMessage.includes(keyword))) {
      return pattern.response;
    }
  }

  return defaultResponse;
}

// Suggested prompts for quick start
export const suggestedPrompts: SuggestedPrompt[] = [
  {
    id: "1",
    label: "Automate my workflows",
    prompt: "How can you help me automate my business processes?",
    category: "automation",
  },
  {
    id: "2",
    label: "Build a voice agent",
    prompt: "Tell me about your voice AI agent solutions",
    category: "voice",
  },
  {
    id: "3",
    label: "Training programs",
    prompt: "What training programs do you offer?",
    category: "training",
  },
  {
    id: "4",
    label: "Get pricing",
    prompt: "How much does a typical automation project cost?",
    category: "general",
  },
];

// Initial messages for the demo
export const initialMessages: ChatMessage[] = [
  {
    id: "1",
    role: "assistant",
    content: `Welcome to Otaku Solutions! I'm here to help you explore our AI and automation services.

Feel free to ask me about:
- **Workflow automation** with Make, n8n, and custom solutions
- **Voice AI agents** for customer service and sales
- **Training programs** for individuals and teams

How can I help you today?`,
    timestamp: new Date(),
    model: "claude",
  },
];

// Typing simulation delay (characters per ms)
export const TYPING_SPEED = 20; // ms per character

// Calculate typing duration based on message length
export function getTypingDuration(message: string): number {
  return Math.min(message.length * TYPING_SPEED, 3000); // Cap at 3 seconds
}

// Generate unique message ID
export function generateMessageId(): string {
  return `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

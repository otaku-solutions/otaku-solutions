// Workflow Builder Demo Data
import { LucideIcon, Webhook, Clock, Mail, Bot, GitBranch, Database, Zap, MessageSquare, Bell } from "lucide-react";

export interface NodeType {
  type: string;
  label: string;
  icon: LucideIcon;
  category: "triggers" | "ai" | "actions" | "logic";
  color: string;
  description: string;
}

export interface WorkflowNode {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: {
    label: string;
    icon: LucideIcon;
    status?: "idle" | "running" | "completed" | "error";
  };
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  animated?: boolean;
}

export interface ExecutionLog {
  id: string;
  nodeId: string;
  nodeLabel: string;
  timestamp: Date;
  status: "running" | "completed" | "error";
  message: string;
  duration?: number;
}

// Available node types for the palette
export const nodeTypes: NodeType[] = [
  {
    type: "webhook",
    label: "Webhook",
    icon: Webhook,
    category: "triggers",
    color: "var(--success)",
    description: "Trigger on HTTP request",
  },
  {
    type: "schedule",
    label: "Schedule",
    icon: Clock,
    category: "triggers",
    color: "var(--success)",
    description: "Run on a schedule",
  },
  {
    type: "ai-agent",
    label: "AI Agent",
    icon: Bot,
    category: "ai",
    color: "var(--primary)",
    description: "Process with Claude/GPT",
  },
  {
    type: "chat",
    label: "Chat",
    icon: MessageSquare,
    category: "ai",
    color: "var(--primary)",
    description: "Conversational AI",
  },
  {
    type: "email",
    label: "Send Email",
    icon: Mail,
    category: "actions",
    color: "var(--accent)",
    description: "Send email notification",
  },
  {
    type: "database",
    label: "Database",
    icon: Database,
    category: "actions",
    color: "var(--accent)",
    description: "Read/write to database",
  },
  {
    type: "notification",
    label: "Notify",
    icon: Bell,
    category: "actions",
    color: "var(--accent)",
    description: "Send notification",
  },
  {
    type: "condition",
    label: "If/Then",
    icon: GitBranch,
    category: "logic",
    color: "var(--warning)",
    description: "Conditional branching",
  },
  {
    type: "transform",
    label: "Transform",
    icon: Zap,
    category: "logic",
    color: "var(--warning)",
    description: "Transform data",
  },
];

// Pre-built example workflow: Voice Agent Lead Qualifier
export const exampleWorkflow: { nodes: WorkflowNode[]; edges: WorkflowEdge[] } = {
  nodes: [
    {
      id: "1",
      type: "webhook",
      position: { x: 50, y: 150 },
      data: { label: "Incoming Call", icon: Webhook },
    },
    {
      id: "2",
      type: "ai-agent",
      position: { x: 250, y: 150 },
      data: { label: "Voice Agent", icon: Bot },
    },
    {
      id: "3",
      type: "condition",
      position: { x: 450, y: 150 },
      data: { label: "Qualified?", icon: GitBranch },
    },
    {
      id: "4",
      type: "database",
      position: { x: 650, y: 80 },
      data: { label: "Save to CRM", icon: Database },
    },
    {
      id: "5",
      type: "email",
      position: { x: 650, y: 220 },
      data: { label: "Send Follow-up", icon: Mail },
    },
  ],
  edges: [
    { id: "e1-2", source: "1", target: "2" },
    { id: "e2-3", source: "2", target: "3" },
    { id: "e3-4", source: "3", target: "4" },
    { id: "e3-5", source: "3", target: "5" },
  ],
};

// Simulate workflow execution
export function simulateExecution(
  nodes: WorkflowNode[],
  onLog: (log: ExecutionLog) => void,
  onComplete: () => void
): () => void {
  let currentIndex = 0;
  let cancelled = false;

  const executeNext = () => {
    if (cancelled || currentIndex >= nodes.length) {
      if (!cancelled) onComplete();
      return;
    }

    const node = nodes[currentIndex];
    const startTime = Date.now();

    // Log start
    onLog({
      id: `${node.id}-start`,
      nodeId: node.id,
      nodeLabel: node.data.label,
      timestamp: new Date(),
      status: "running",
      message: `Executing ${node.data.label}...`,
    });

    // Simulate processing time
    const duration = 500 + Math.random() * 1000;

    setTimeout(() => {
      if (cancelled) return;

      // Log completion
      onLog({
        id: `${node.id}-complete`,
        nodeId: node.id,
        nodeLabel: node.data.label,
        timestamp: new Date(),
        status: "completed",
        message: `${node.data.label} completed successfully`,
        duration: Date.now() - startTime,
      });

      currentIndex++;
      executeNext();
    }, duration);
  };

  executeNext();

  // Return cleanup function
  return () => {
    cancelled = true;
  };
}

// Get category label
export function getCategoryLabel(category: NodeType["category"]): string {
  switch (category) {
    case "triggers":
      return "Triggers";
    case "ai":
      return "AI & Agents";
    case "actions":
      return "Actions";
    case "logic":
      return "Logic";
    default:
      return category;
  }
}

// Get node type from label
export function getNodeTypeFromLabel(label: string): string {
  const nodeType = nodeTypes.find(n => n.label === label);
  return nodeType?.type || "unknown";
}

// Get descriptive execution messages for each node type
export function getNodeExecutionMessages(
  nodeType: string,
  label: string
): { start: string; complete: string } {

  const messages: Record<string, { start: string; complete: string }> = {
    webhook: {
      start: `Webhook listening for incoming request...`,
      complete: `Received POST request from api.example.com (200 OK)`
    },
    schedule: {
      start: `Checking schedule trigger...`,
      complete: `Cron job triggered successfully (daily at 9:00 AM)`
    },
    "ai-agent": {
      start: `AI Agent processing with Claude Sonnet 4.5...`,
      complete: `Processed 3 messages, 2 intents identified, confidence: 94%`
    },
    chat: {
      start: `Initializing conversational AI...`,
      complete: `Generated response in 1.2s, context window: 8K tokens`
    },
    email: {
      start: `Composing email notification...`,
      complete: `Email sent to 5 recipients via SendGrid (Message ID: msg_abc123)`
    },
    database: {
      start: `Connecting to PostgreSQL database...`,
      complete: `Query executed: 3 rows inserted, 0 errors`
    },
    notification: {
      start: `Preparing push notification...`,
      complete: `Notification sent to 12 devices via Firebase Cloud Messaging`
    },
    condition: {
      start: `Evaluating conditional logic...`,
      complete: `Condition evaluated: TRUE - routing to success path`
    },
    transform: {
      start: `Transforming data payload...`,
      complete: `Transformed 147 fields, mapped 5 custom attributes`
    }
  };

  return messages[nodeType] || {
    start: `Executing ${label}...`,
    complete: `${label} completed successfully`
  };
}

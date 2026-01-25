/**
 * Types for agent conversations
 */

import type { ToolUsage } from "../agents";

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

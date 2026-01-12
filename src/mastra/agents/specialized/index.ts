/**
 * Specialized Agent Configurations
 *
 * This module exports configurations for domain-specific AI agents
 * that handle different aspects of Google Workspace integration,
 * web research (Firecrawl), and workflow orchestration.
 */

// Tool group types corresponding to available services
export type ToolGroup =
  | "gmail"
  | "calendar"
  | "drive"
  | "docs"
  | "sheets"
  | "firecrawl"
  | "all";

// Agent configuration interface
export interface AgentConfig {
  /** Unique identifier for the agent */
  id: string;
  /** Display name for the agent */
  name: string;
  /** The tool group this agent specializes in */
  toolGroup: ToolGroup;
  /** System prompt defining the agent's behavior and capabilities */
  systemPrompt: string;
}

// Import individual agent configs
import { GMAIL_AGENT_CONFIG } from "./gmail-agent";
import { CALENDAR_AGENT_CONFIG } from "./calendar-agent";
import { DRIVE_AGENT_CONFIG } from "./drive-agent";
import { DOCS_AGENT_CONFIG } from "./docs-agent";
import { SHEETS_AGENT_CONFIG } from "./sheets-agent";
import { RESEARCH_AGENT_CONFIG, RESEARCH_TOOL_PREFIXES } from "./research-agent";
import { WORKFLOW_AGENT_CONFIG, WORKFLOW_TOOL_PREFIXES } from "./workflow-agent";

// Re-export individual configs
export { GMAIL_AGENT_CONFIG } from "./gmail-agent";
export { CALENDAR_AGENT_CONFIG } from "./calendar-agent";
export { DRIVE_AGENT_CONFIG } from "./drive-agent";
export { DOCS_AGENT_CONFIG } from "./docs-agent";
export { SHEETS_AGENT_CONFIG } from "./sheets-agent";
export {
  RESEARCH_AGENT_CONFIG,
  RESEARCH_TOOL_PREFIXES,
  extractSourcesFromResponse,
  type ResearchSource,
} from "./research-agent";
export {
  WORKFLOW_AGENT_CONFIG,
  WORKFLOW_TOOL_PREFIXES,
  createWorkflowPlan,
  updatePlanStep,
  getNextPendingStep,
  parsePlanFromText,
  type WorkflowPlan,
} from "./workflow-agent";

// Map of all specialized agents by ID
export const SPECIALIZED_AGENTS: Record<string, AgentConfig> = {
  "gmail-agent": GMAIL_AGENT_CONFIG,
  "calendar-agent": CALENDAR_AGENT_CONFIG,
  "drive-agent": DRIVE_AGENT_CONFIG,
  "docs-agent": DOCS_AGENT_CONFIG,
  "sheets-agent": SHEETS_AGENT_CONFIG,
  "research-agent": RESEARCH_AGENT_CONFIG,
  "workflow-agent": WORKFLOW_AGENT_CONFIG,
};

// Map of agents by tool group for easy lookup
export const AGENTS_BY_TOOL_GROUP: Record<ToolGroup, AgentConfig | null> = {
  gmail: GMAIL_AGENT_CONFIG,
  calendar: CALENDAR_AGENT_CONFIG,
  drive: DRIVE_AGENT_CONFIG,
  docs: DOCS_AGENT_CONFIG,
  sheets: SHEETS_AGENT_CONFIG,
  firecrawl: RESEARCH_AGENT_CONFIG,
  all: WORKFLOW_AGENT_CONFIG, // Workflow agent can use all tools
};

/**
 * Get an agent configuration by its ID
 * @param agentId - The unique identifier of the agent
 * @returns The agent configuration or undefined if not found
 */
export function getAgentConfig(agentId: string): AgentConfig | undefined {
  return SPECIALIZED_AGENTS[agentId];
}

/**
 * Get an agent configuration by tool group
 * @param toolGroup - The tool group to get the agent for
 * @returns The agent configuration or null if not found
 */
export function getAgentByToolGroup(toolGroup: ToolGroup): AgentConfig | null {
  return AGENTS_BY_TOOL_GROUP[toolGroup] ?? null;
}

/**
 * Get all available agent IDs
 * @returns Array of agent IDs
 */
export function getAgentIds(): string[] {
  return Object.keys(SPECIALIZED_AGENTS);
}

/**
 * Get all available tool groups
 * @returns Array of tool groups
 */
export function getToolGroups(): ToolGroup[] {
  return ["gmail", "calendar", "drive", "docs", "sheets", "firecrawl", "all"];
}

/**
 * Check if an agent ID is valid
 * @param agentId - The agent ID to check
 * @returns True if the agent exists
 */
export function isValidAgentId(agentId: string): boolean {
  return agentId in SPECIALIZED_AGENTS;
}

/**
 * Check if a tool group is valid
 * @param toolGroup - The tool group to check
 * @returns True if the tool group is valid
 */
export function isValidToolGroup(toolGroup: string): toolGroup is ToolGroup {
  return ["gmail", "calendar", "drive", "docs", "sheets", "firecrawl", "all"].includes(toolGroup);
}

// Default export for convenience
export default SPECIALIZED_AGENTS;

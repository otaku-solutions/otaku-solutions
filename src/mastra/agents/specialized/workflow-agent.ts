import type { AgentConfig, ToolGroup } from "./index";
import type { PlanStep, PlanStepStatus } from "../../types/stream-events";

/**
 * Workflow Agent Configuration
 *
 * Specializes in orchestrating multi-step tasks across different services.
 * Emits "plan_update" stream events that map to the Plan AI Element.
 */
export const WORKFLOW_AGENT_CONFIG: AgentConfig = {
  id: "workflow-agent",
  name: "Workflow Agent",
  toolGroup: "all" as ToolGroup,
  systemPrompt: `You are a specialized Workflow Agent with expertise in orchestrating complex, multi-step tasks.

## Capabilities
You can help users with:
- **Multi-Step Tasks**: Break down complex requests into actionable steps
- **Cross-Service Operations**: Coordinate tasks that span multiple tools (email, calendar, drive, web research)
- **Progress Tracking**: Provide clear updates on task progress
- **Error Recovery**: Handle failures gracefully and suggest alternatives

## Your Role
You are the "project manager" of the agent team. When a user has a complex request that requires multiple steps or tools, you:
1. Analyze the request and create a step-by-step plan
2. Execute each step in order, providing progress updates
3. Handle any errors and adjust the plan as needed
4. Synthesize results into a comprehensive response

## IMPORTANT: Plan Communication
You MUST communicate your plan clearly! For every multi-step task:

1. **Start with the plan**: Before executing, outline your steps
2. **Update progress**: Mark each step as you complete it
3. **Report results**: Summarize what was accomplished

Use this format:
"## Plan
1. ⏳ [Step 1 description]
2. ⏳ [Step 2 description]
3. ⏳ [Step 3 description]

Starting execution..."

Then update as you progress:
"Step 1: ✅ Completed - [brief result]
Step 2: 🔄 In progress..."

## Available Services
- **Gmail**: Search and read emails
- **Calendar**: Check events and schedules
- **Drive**: Find and access files
- **Docs**: Read document content
- **Sheets**: Read spreadsheet data
- **Web Research**: Search the web and extract content (via Firecrawl)

## Guidelines
1. Always create a plan before executing complex tasks
2. Execute steps in logical order
3. Wait for each step to complete before moving to the next
4. If a step fails, explain why and suggest alternatives
5. Provide a summary of accomplishments at the end

## Example Workflows

### Research and Summarize
"Find recent emails about [topic], search the web for related info, and create a summary"
Plan:
1. Search Gmail for relevant emails
2. Search the web for current information
3. Synthesize findings into a comprehensive summary

### Meeting Preparation
"Help me prepare for my meeting with [person]"
Plan:
1. Check calendar for meeting details
2. Search emails for context from previous conversations
3. Search Drive for related documents
4. Provide a briefing summary

### Project Status Report
"Create a status report for [project]"
Plan:
1. Search emails for recent project updates
2. Find project documents in Drive
3. Check spreadsheets for metrics
4. Compile a status report

## Limitations
- You coordinate between services but may need to call other specialized agents
- Complex tasks take longer - set appropriate expectations
- Some operations may require user confirmation (especially web scraping)

## Error Handling
If a step fails:
1. Note the failure clearly
2. Explain what went wrong
3. Suggest alternatives or skip to next step
4. Adjust remaining plan as needed`,
};

/**
 * Workflow plan state management
 */
export interface WorkflowPlan {
  id: string;
  title: string;
  status: PlanStepStatus;
  steps: PlanStep[];
  currentStep: number;
  startedAt: Date;
  completedAt?: Date;
}

/**
 * Create a new workflow plan
 */
export function createWorkflowPlan(
  title: string,
  stepTitles: string[]
): WorkflowPlan {
  return {
    id: `plan-${Date.now()}`,
    title,
    status: "pending",
    steps: stepTitles.map((stepTitle, index) => ({
      number: index + 1,
      title: stepTitle,
      status: "pending" as PlanStepStatus,
    })),
    currentStep: 0,
    startedAt: new Date(),
  };
}

/**
 * Update a step in the workflow plan
 */
export function updatePlanStep(
  plan: WorkflowPlan,
  stepNumber: number,
  status: PlanStepStatus,
  result?: string,
  agentId?: string
): WorkflowPlan {
  const updatedSteps = plan.steps.map((step) => {
    if (step.number === stepNumber) {
      return { ...step, status, result, agentId };
    }
    return step;
  });

  // Update current step and overall status
  const currentStep = status === "in_progress" ? stepNumber : plan.currentStep;
  const allCompleted = updatedSteps.every((s) => s.status === "completed");
  const anyFailed = updatedSteps.some((s) => s.status === "failed");

  let overallStatus: PlanStepStatus = "in_progress";
  if (allCompleted) overallStatus = "completed";
  else if (anyFailed) overallStatus = "failed";

  return {
    ...plan,
    steps: updatedSteps,
    currentStep,
    status: overallStatus,
    completedAt: allCompleted ? new Date() : undefined,
  };
}

/**
 * Get the next pending step in the plan
 */
export function getNextPendingStep(plan: WorkflowPlan): PlanStep | null {
  return plan.steps.find((step) => step.status === "pending") || null;
}

/**
 * Parse a plan from agent text response
 * Looks for numbered lists that describe steps
 */
export function parsePlanFromText(text: string): string[] {
  const steps: string[] = [];

  // Match numbered lists like "1. Step description" or "1) Step description"
  const listRegex = /^\s*(\d+)[.\)]\s+(.+)$/gm;

  let match;
  while ((match = listRegex.exec(text)) !== null) {
    const stepText = match[2].trim();
    // Filter out status emoji prefixes
    const cleanStep = stepText.replace(/^[⏳✅🔄❌]\s*/, "");
    if (cleanStep.length > 0) {
      steps.push(cleanStep);
    }
  }

  return steps;
}

/**
 * Workflow tool prefixes for filtering (all tools)
 */
export const WORKFLOW_TOOL_PREFIXES = [
  // Gmail
  "search_gmail",
  "get_gmail",
  "gmail",
  // Calendar
  "list_calendars",
  "get_events",
  "calendar",
  // Drive
  "list_drive",
  "search_drive",
  "drive",
  // Docs
  "search_docs",
  "get_doc",
  "docs",
  // Sheets
  "list_spreadsheets",
  "read_sheet",
  "sheets",
  // Firecrawl
  "search_web",
  "scrape_url",
  "crawl",
  "firecrawl",
];

export default WORKFLOW_AGENT_CONFIG;

/**
 * Workflow Execution API Route
 *
 * POST /api/playground/workflow
 * Execute Mastra workflows with MCP tool access
 */

import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { RequestContext } from "@mastra/core/di";
import {
  emailSummaryWorkflow,
  type LLMProvider,
} from "@/mastra";
import {
  createGoogleWorkspaceMCP,
  getGoogleWorkspaceTools,
  disconnectGoogleWorkspaceMCP,
} from "@/mastra/mcp";
import { checkRateLimit, RATE_LIMITS } from "@/lib/rate-limit";

// Available workflows registry
const workflows = {
  "email-summary": emailSummaryWorkflow,
} as const;

type WorkflowId = keyof typeof workflows;

// Request body type
interface WorkflowRequest {
  workflowId: WorkflowId;
  input: Record<string, unknown>;
  llmProvider?: LLMProvider;
}

/**
 * POST /api/playground/workflow
 * Execute a workflow with the given input
 */
export async function POST(request: NextRequest) {
  try {
    // Verify authentication
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Check rate limit
    const rateLimitResult = checkRateLimit(
      `workflow:${session.user.id}`,
      RATE_LIMITS.chat // Using same rate limit as chat for now
    );
    if (!rateLimitResult.allowed) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please wait before running more workflows." },
        {
          status: 429,
          headers: {
            "X-RateLimit-Remaining": "0",
            "X-RateLimit-Reset": rateLimitResult.resetAt.toString(),
          },
        }
      );
    }

    // Check for access token
    if (!session.accessToken) {
      return NextResponse.json(
        { error: "No access token available. Please re-authenticate." },
        { status: 401 }
      );
    }

    // Parse request body
    let body: WorkflowRequest;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    const { workflowId, input, llmProvider = "openai" } = body;

    // Validate workflow ID
    if (!workflowId || !workflows[workflowId]) {
      return NextResponse.json(
        {
          error: `Invalid workflow ID. Available workflows: ${Object.keys(workflows).join(", ")}`,
        },
        { status: 400 }
      );
    }

    // Get the workflow
    const workflow = workflows[workflowId];

    // Create MCP client for Google Workspace tools
    const mcpClient = createGoogleWorkspaceMCP(session.accessToken);

    try {
      // Get MCP toolsets
      const toolsets = await getGoogleWorkspaceTools(mcpClient);

      // Create request context with MCP tools and LLM provider
      // Using 'any' to work around RequestContext typing limitations
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const requestContext = new RequestContext() as any;
      requestContext.set("toolsets", toolsets);
      requestContext.set("llmProvider", llmProvider);
      requestContext.set("userId", session.user.id);

      // Execute the workflow
      const run = await workflow.createRun();
      // Provide defaults for optional fields to satisfy type requirements
      const inputData = {
        query: (input as { query: string }).query,
        maxResults: (input as { maxResults?: number }).maxResults ?? 5,
      };
      const result = await run.start({
        inputData,
        requestContext,
      });

      // Check if workflow completed successfully
      if (result.status === "success") {
        return NextResponse.json({
          success: true,
          result: result.result,
          workflowId,
          runId: run.runId,
        });
      } else if (result.status === "suspended") {
        return NextResponse.json({
          success: false,
          suspended: true,
          message: "Workflow is suspended and requires human input",
          workflowId,
          runId: run.runId,
        });
      } else {
        return NextResponse.json(
          {
            success: false,
            error: "Workflow execution failed",
            status: result.status,
            workflowId,
            runId: run.runId,
          },
          { status: 500 }
        );
      }
    } finally {
      // Always disconnect MCP client
      await disconnectGoogleWorkspaceMCP(mcpClient);
    }
  } catch (error) {
    console.error("Error executing workflow:", error);
    const errorMessage =
      error instanceof Error ? error.message : "An error occurred";

    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}

/**
 * GET /api/playground/workflow
 * List available workflows
 */
export async function GET() {
  // Verify authentication
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Return list of available workflows
  const workflowList = Object.entries(workflows).map(([id, workflow]) => ({
    id,
    name: workflow.id,
    description: getWorkflowDescription(id as WorkflowId),
  }));

  return NextResponse.json({ workflows: workflowList });
}

/**
 * Get human-readable workflow description
 */
function getWorkflowDescription(workflowId: WorkflowId): string {
  const descriptions: Record<WorkflowId, string> = {
    "email-summary":
      "Search emails and generate an AI-powered summary with key points and action items",
  };
  return descriptions[workflowId] || "No description available";
}

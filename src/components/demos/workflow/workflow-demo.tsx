"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  useNodesState,
  useEdgesState,
  type Edge,
  type Node,
  ReactFlowProvider } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Play, Square } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { DemoWrapper } from "../demo-wrapper";
import { CustomNode, type CustomNodeData } from "./custom-node";
import { ExecutionPanel } from "./execution-panel";
import {
  exampleWorkflow,
  simulateExecution as _simulateExecution,
  nodeTypes as _availableNodeTypes,
  type NodeType as _NodeType,
  type ExecutionLog,
  getNodeTypeFromLabel,
  getNodeExecutionMessages } from "@/lib/demo-data/workflow";
import { workflowTemplates, type WorkflowTemplate } from "@/lib/demo-data/workflow-templates";

// Register custom node types
const nodeTypes = {
  custom: CustomNode };

// Convert example workflow to React Flow format
const initialNodes: Node<CustomNodeData>[] = exampleWorkflow.nodes.map((node) => ({
  id: node.id,
  type: "custom",
  position: node.position,
  data: {
    label: node.data.label,
    icon: node.data.icon,
    status: "idle",
    category:
      node.type === "webhook" || node.type === "schedule"
        ? "triggers"
        : node.type === "ai-agent" || node.type === "chat"
          ? "ai"
          : node.type === "condition" || node.type === "transform"
            ? "logic"
            : "actions" } }));

const initialEdges: Edge[] = exampleWorkflow.edges.map((edge) => ({
  id: edge.id,
  source: edge.source,
  target: edge.target,
  style: { stroke: "var(--border-light)" },
  animated: false }));

interface WorkflowDemoProps {
  className?: string;
  defaultTemplate?: string;
  hideTemplateSelector?: boolean;
}

function WorkflowDemoInner({ className, defaultTemplate, hideTemplateSelector }: WorkflowDemoProps) {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [logs, setLogs] = useState<ExecutionLog[]>([]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [activeTemplate, setActiveTemplate] = useState<WorkflowTemplate | null>(
    null
  );
  const cancelRef = useRef<(() => void) | null>(null);
  const initialLoadRef = useRef(false);

  // Load template on mount (either defaultTemplate or first template)
  useEffect(() => {
    if (initialLoadRef.current) return;
    initialLoadRef.current = true;

    if (defaultTemplate) {
      const template = workflowTemplates.find((t) => t.id === defaultTemplate);
      if (template) {
        handleLoadTemplate(template);
        return;
      }
    }
    if (workflowTemplates.length > 0) {
      handleLoadTemplate(workflowTemplates[0]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultTemplate]);

  // Execute workflow
  const handleExecute = useCallback(() => {
    if (isExecuting) {
      // Stop execution
      cancelRef.current?.();
      setIsExecuting(false);
      return;
    }

    setIsExecuting(true);
    setLogs([]);

    // Reset node statuses
    setNodes((nds) =>
      nds.map((n) => ({
        ...n,
        data: { ...n.data, status: "idle" as const } }))
    );

    // Get nodes in execution order (simplified: just by position)
    const sortedNodes = [...nodes].sort((a, b) => a.position.x - b.position.x);

    let currentIndex = 0;

    const executeNext = () => {
      if (currentIndex >= sortedNodes.length) {
        // Add final completion log
        setLogs((prev) => [
          ...prev,
          {
            id: `workflow-complete`,
            nodeId: "system",
            nodeLabel: "Workflow",
            timestamp: new Date(),
            status: "completed" as const,
            message: "Workflow execution completed successfully"
          }
        ]);
        setIsExecuting(false);
        return;
      }

      const node = sortedNodes[currentIndex];
      const nodeType = getNodeTypeFromLabel(node.data.label);

      // Set node to running
      setNodes((nds) =>
        nds.map((n) =>
          n.id === node.id
            ? { ...n, data: { ...n.data, status: "running" as const } }
            : n
        )
      );

      // Get descriptive messages based on node type
      const messages = getNodeExecutionMessages(nodeType, node.data.label);

      // Log start with descriptive message
      setLogs((prev) => [
        ...prev,
        {
          id: `${node.id}-start`,
          nodeId: node.id,
          nodeLabel: node.data.label,
          timestamp: new Date(),
          status: "running" as const,
          message: messages.start },
      ]);

      // Simulate execution time
      const duration = 800 + Math.random() * 1200; // 800-2000ms

      const timeout = setTimeout(() => {
        // Set node to completed
        setNodes((nds) =>
          nds.map((n) =>
            n.id === node.id
              ? { ...n, data: { ...n.data, status: "completed" as const } }
              : n
          )
        );

        // Log completion with descriptive message
        setLogs((prev) => [
          ...prev,
          {
            id: `${node.id}-complete`,
            nodeId: node.id,
            nodeLabel: node.data.label,
            timestamp: new Date(),
            status: "completed" as const,
            message: messages.complete,
            duration: Math.round(duration) },
        ]);

        currentIndex++;
        executeNext();
      }, duration);

      cancelRef.current = () => clearTimeout(timeout);
    };

    executeNext();
  }, [isExecuting, nodes, setNodes]);

  // Reset handler
  const handleReset = useCallback(() => {
    cancelRef.current?.();
    setNodes(initialNodes);
    setEdges(initialEdges);
    setLogs([]);
    setIsExecuting(false);
    setActiveTemplate(null);
  }, [setNodes, setEdges]);

  // Load template handler
  const handleLoadTemplate = useCallback(
    (template: WorkflowTemplate) => {
      cancelRef.current?.();
      setIsExecuting(false);
      setLogs([]);
      setActiveTemplate(template);

      // Convert template nodes to React Flow format
      const templateNodes: Node<CustomNodeData>[] = template.nodes.map(
        (node) => ({
          id: node.id,
          type: "custom",
          position: node.position,
          data: {
            label: node.data.label,
            icon: node.data.icon,
            status: "idle",
            category:
              node.type === "webhook" || node.type === "schedule"
                ? "triggers"
                : node.type === "ai-agent" || node.type === "chat"
                  ? "ai"
                  : node.type === "condition" || node.type === "transform"
                    ? "logic"
                    : "actions" } })
      );

      const templateEdges: Edge[] = template.edges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        style: { stroke: "var(--border-light)" },
        animated: false }));

      setNodes(templateNodes);
      setEdges(templateEdges);
    },
    [setNodes, setEdges]
  );

  return (
    <DemoWrapper
      title={activeTemplate ? activeTemplate.name : "Workflow Viewer"}
      description={
        activeTemplate
          ? activeTemplate.description
          : "Select a template and execute to see the workflow in action"
      }
      badge="mock"
      onReset={handleReset}
      className={className}
    >
      <div className="flex flex-col h-[400px] sm:h-[600px] lg:h-[800px]">
        {/* Template Selector - hidden when embedded */}
        {!hideTemplateSelector && (
          <div className="flex items-center justify-center gap-2 px-3 py-2 bg-surface border-b border-border shrink-0 overflow-x-auto">
            {workflowTemplates.map((template) => {
              const Icon = template.icon;
              const isActive = activeTemplate?.id === template.id;

              return (
                <button
                  key={template.id}
                  onClick={() => handleLoadTemplate(template)}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all duration-200 text-xs font-medium border",
                    isActive
                      ? "bg-primary text-white border-primary"
                      : "bg-surface text-text-muted hover:text-text-primary hover:bg-surface-light border-border"
                  )}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{template.name.replace(" Workflow", "").replace(" Pipeline", "")}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Toolbar */}
        <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-surface-light">
          <Button
            onClick={handleExecute}
            size="sm"
            variant={isExecuting ? "destructive" : "default"}
            className="gap-1.5"
          >
            {isExecuting ? (
              <>
                <Square className="w-3 h-3" />
                Stop
              </>
            ) : (
              <>
                <Play className="w-3 h-3" />
                Execute
              </>
            )}
          </Button>
          <span className="text-xs text-text-muted ml-auto">
            {nodes.length} nodes, {edges.length} connections
          </span>
        </div>

        {/* Main Content */}
        <div className="flex flex-1 min-h-0">
          {/* Canvas */}
          <div ref={reactFlowWrapper} className="flex-1 bg-background">
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              nodeTypes={nodeTypes}
              fitView
              fitViewOptions={{
                padding: 0.2,
                minZoom: 0.4,
                maxZoom: 1.2
              }}
              minZoom={0.3}
              maxZoom={1.5}
              className="bg-background"
              nodesDraggable={false}
              nodesConnectable={false}
              elementsSelectable={false}
              panOnDrag={true}
              zoomOnScroll={true}
              preventScrolling={true}
            >
              <Background
                color="var(--border)"
                gap={20}
                size={1}
              />
              <Controls
                className="!bg-surface !border-border !rounded-lg [&_button]:!bg-surface [&_button]:!border-border [&_button]:!text-text-muted"
              />
            </ReactFlow>
          </div>
        </div>

        {/* Execution Panel */}
        <ExecutionPanel logs={logs} isExecuting={isExecuting} />
      </div>
    </DemoWrapper>
  );
}

export function WorkflowDemo(props: WorkflowDemoProps) {
  return (
    <ReactFlowProvider>
      <WorkflowDemoInner {...props} />
    </ReactFlowProvider>
  );
}

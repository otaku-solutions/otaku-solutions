"use client";

import { useState, useCallback, useRef, useEffect, DragEvent } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  type Connection,
  type Edge,
  type Node,
  ReactFlowProvider } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Play, Square } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { DemoWrapper } from "../demo-wrapper";
import { CustomNode, type CustomNodeData } from "./custom-node";
import { NodePalette } from "./node-palette";
import { ExecutionPanel } from "./execution-panel";
import {
  exampleWorkflow,
  simulateExecution as _simulateExecution,
  nodeTypes as availableNodeTypes,
  type NodeType as _NodeType,
  type ExecutionLog } from "@/lib/demo-data/workflow";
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

  // Handle new connections
  const onConnect = useCallback(
    (params: Connection) => {
      setEdges((eds) =>
        addEdge(
          {
            ...params,
            style: { stroke: "var(--border-light)" } },
          eds
        )
      );
    },
    [setEdges]
  );

  // Handle drag over
  const onDragOver = useCallback((event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  // Handle drop
  const onDrop = useCallback(
    (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();

      const data = event.dataTransfer.getData("application/reactflow");
      if (!data) return;

      const parsedData = JSON.parse(data);
      const bounds = reactFlowWrapper.current?.getBoundingClientRect();
      if (!bounds) return;

      // Look up the actual node type from availableNodeTypes to get the icon component
      const nodeType = availableNodeTypes.find((n) => n.type === parsedData.type);
      if (!nodeType) return;

      const position = {
        x: event.clientX - bounds.left - 70,
        y: event.clientY - bounds.top - 25 };

      const newNode: Node<CustomNodeData> = {
        id: `node-${Date.now()}`,
        type: "custom",
        position,
        data: {
          label: nodeType.label,
          icon: nodeType.icon,
          status: "idle",
          category: nodeType.category } };

      setNodes((nds) => [...nds, newNode]);
    },
    [setNodes]
  );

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
        setIsExecuting(false);
        return;
      }

      const node = sortedNodes[currentIndex];

      // Set node to running
      setNodes((nds) =>
        nds.map((n) =>
          n.id === node.id
            ? { ...n, data: { ...n.data, status: "running" as const } }
            : n
        )
      );

      // Log start
      setLogs((prev) => [
        ...prev,
        {
          id: `${node.id}-start`,
          nodeId: node.id,
          nodeLabel: node.data.label,
          timestamp: new Date(),
          status: "running" as const,
          message: `Executing ${node.data.label}...` },
      ]);

      // Simulate execution time
      const duration = 500 + Math.random() * 1000;

      const timeout = setTimeout(() => {
        // Set node to completed
        setNodes((nds) =>
          nds.map((n) =>
            n.id === node.id
              ? { ...n, data: { ...n.data, status: "completed" as const } }
              : n
          )
        );

        // Log completion
        setLogs((prev) => [
          ...prev,
          {
            id: `${node.id}-complete`,
            nodeId: node.id,
            nodeLabel: node.data.label,
            timestamp: new Date(),
            status: "completed" as const,
            message: `${node.data.label} completed successfully`,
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
      title={activeTemplate ? activeTemplate.name : "Workflow Builder"}
      description={
        activeTemplate
          ? activeTemplate.description
          : "Drag nodes from the palette, connect them, and execute the workflow"
      }
      badge="mock"
      onReset={handleReset}
      className={className}
    >
      <div className="flex flex-col h-[450px] sm:h-[550px] md:h-[700px]">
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
          {/* Node Palette - hidden on mobile (drag-drop doesn't work well on touch) */}
          <NodePalette className="hidden md:block" />

          {/* Canvas */}
          <div ref={reactFlowWrapper} className="flex-1 bg-background">
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onDragOver={onDragOver}
              onDrop={onDrop}
              nodeTypes={nodeTypes}
              fitView
              className="bg-background"
            >
              <Background
                color="var(--border)"
                gap={20}
                size={1}
              />
              <Controls
                className="!bg-surface !border-border !rounded-lg [&_button]:!bg-surface [&_button]:!border-border [&_button]:!text-text-muted"
              />
              <MiniMap
                nodeColor={(node) => {
                  const category = (node.data as CustomNodeData)?.category;
                  if (category === "triggers") return "var(--success)";
                  if (category === "ai") return "var(--primary)";
                  if (category === "actions") return "var(--accent)";
                  if (category === "logic") return "var(--warning)";
                  return "var(--border)";
                }}
                className="!bg-surface !border-border !rounded-lg"
                style={{ width: 80, height: 50 }}
                maskColor="rgba(0, 0, 0, 0.8)"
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

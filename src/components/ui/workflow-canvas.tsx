"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { cn } from "@/lib/utils";

interface Node {
  id: string;
  x: number;
  y: number;
  label: string;
  type: "start" | "process" | "decision" | "end";
  status: "idle" | "active" | "completed";
}

interface Edge {
  id: string;
  source: string;
  target: string;
  active: boolean;
}

interface WorkflowCanvasProps {
  className?: string;
  activeStep?: string; // ID of the currently active node
}

export function WorkflowCanvas({ className, activeStep }: WorkflowCanvasProps) {
  // Define the workflow graph structure
  const [nodes, setNodes] = useState<Node[]>([
    { id: "start", x: 50, y: 150, label: "INPUT_TRIGGER", type: "start", status: "idle" },
    { id: "classify", x: 180, y: 150, label: "CLASSIFIER_AGENT", type: "process", status: "idle" },
    { id: "router", x: 310, y: 150, label: "ROUTER", type: "decision", status: "idle" },
    { id: "research", x: 440, y: 80, label: "RESEARCH_TOOL", type: "process", status: "idle" },
    { id: "draft", x: 440, y: 220, label: "DRAFT_AGENT", type: "process", status: "idle" },
    { id: "review", x: 570, y: 150, label: "REVIEW_CORE", type: "process", status: "idle" },
    { id: "end", x: 700, y: 150, label: "OUTPUT", type: "end", status: "idle" },
  ]);

  const [edges, _setEdges] = useState<Edge[]>([
    { id: "e1", source: "start", target: "classify", active: false },
    { id: "e2", source: "classify", target: "router", active: false },
    { id: "e3", source: "router", target: "research", active: false },
    { id: "e4", source: "router", target: "draft", active: false },
    { id: "e5", source: "research", target: "review", active: false },
    { id: "e6", source: "draft", target: "review", active: false },
    { id: "e7", source: "review", target: "end", active: false },
  ]);

  const svgRef = useRef<SVGSVGElement>(null);

  // Update node statuses when activeStep changes
  useEffect(() => {
    if (!activeStep) return;

    setNodes((prev) =>
      prev.map((n) => {
        if (n.id === activeStep) return { ...n, status: "active" };
        // Simple logic: if a node comes "before" the active one, mark complete. 
        // For visual simplicity in this demo, we&apos;ll handle this in the parent controller or just simple strict equality for 'active'
        // and 'completed' for ones we know are done.
        // Actually, let's just highlight the active one for now.
        return n.id === activeStep ? { ...n, status: "active" } : n;
      })
    );
    
    // Animate edges connected to active node
    const connectedEdges = edges.filter(e => e.target === activeStep);
    connectedEdges.forEach(edge => {
       anime({
        targets: `#edge-${edge.id} path`,
        strokeDashoffset: [anime.setDashoffset, 0],
        easing: 'easeInOutSine',
        duration: 800,
        opacity: [0.2, 1]
      });
    });

  }, [activeStep, edges]);

  return (
    <div className={cn("relative w-full h-full bg-background border border-border/50 rounded-sm overflow-hidden", className)}>
      {/* Grid Background */}
      <div className="absolute inset-0 bg-grid-tech opacity-[0.05]" />
      
      <svg 
        ref={svgRef}
        className="w-full h-full relative z-10"
        viewBox="0 0 750 300"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <filter id="glow-active" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Edges */}
        {edges.map((edge) => {
          const sourceNode = nodes.find((n) => n.id === edge.source)!;
          const targetNode = nodes.find((n) => n.id === edge.target)!;
          
          // Simple Bezier
          const d = `M ${sourceNode.x} ${sourceNode.y} C ${(sourceNode.x + targetNode.x) / 2} ${sourceNode.y}, ${(sourceNode.x + targetNode.x) / 2} ${targetNode.y}, ${targetNode.x} ${targetNode.y}`;

          return (
            <g key={edge.id} id={`edge-${edge.id}`}>
               {/* Background path */}
              <path d={d} fill="none" stroke="var(--border-light)" strokeWidth="1" opacity="0.2" />
               {/* Active path */}
              <path 
                d={d} 
                fill="none" 
                stroke={edge.target === activeStep ? "var(--primary)" : "transparent"} 
                strokeWidth="2"
                strokeDasharray="1000"
                strokeDashoffset="1000"
              />
            </g>
          );
        })}

        {/* Nodes */}
        {nodes.map((node) => {
          const isActive = node.id === activeStep;
          const _isCompleted = false; // We can add logic for this later

          return (
            <g 
              key={node.id} 
              className="transition-all duration-500"
              style={{ filter: isActive ? "url(#glow-active)" : "none" }}
            >
              {/* Node Shape */}
              {node.type === 'decision' ? (
                <rect 
                  x={node.x - 20} y={node.y - 20} width="40" height="40" 
                  transform={`rotate(45 ${node.x} ${node.y})`}
                  fill={isActive ? "var(--primary)" : "var(--surface)"}
                  stroke={isActive ? "var(--accent)" : "var(--border-light)"}
                  strokeWidth="1.5"
                  fillOpacity={isActive ? 0.2 : 1}
                />
              ) : (
                <rect 
                  x={node.x - 40} y={node.y - 20} width="80" height="40" rx="4"
                  fill={isActive ? "var(--primary)" : "var(--surface)"}
                  stroke={isActive ? "var(--accent)" : "var(--border-light)"}
                  strokeWidth="1.5"
                  fillOpacity={isActive ? 0.2 : 1}
                />
              )}

              {/* Label */}
              <text 
                x={node.x} 
                y={node.y + 40} 
                textAnchor="middle" 
                className={cn(
                  "text-[10px] font-mono tracking-wider fill-current",
                  isActive ? "text-accent" : "text-text-muted"
                )}
                fill="currentColor"
              >
                {node.label}
              </text>
              
              {/* Icon / Status Dot */}
              <circle 
                cx={node.x} cy={node.y} r="3"
                fill={isActive ? "var(--accent)" : "var(--text-muted)"}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

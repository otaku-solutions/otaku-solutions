"use client";

import { cn } from "@/lib/utils";

interface AutomationGridProps {
  className?: string;
}

export function AutomationGrid({ className }: AutomationGridProps) {
  return (
    <div className={cn("absolute inset-0 w-full h-full overflow-hidden", className)}>
      {/* SVG workflow diagrams */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          {/* Animated dash pattern */}
          <pattern id="flowDash" patternUnits="userSpaceOnUse" width="12" height="1">
            <line x1="0" y1="0" x2="6" y2="0" stroke="currentColor" strokeWidth="1" />
          </pattern>

          {/* Glow filter for nodes */}
          <filter id="nodeGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Gradient for primary accent */}
          <linearGradient id="primaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.2" />
          </linearGradient>

          <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {/* ============================================
            WORKFLOW DIAGRAM 1 - Top Right Area
            Sequential flow with boxes
            ============================================ */}
        <g className="opacity-[0.22]" transform="translate(1350, 80)">
          {/* Step boxes */}
          <rect x="0" y="0" width="100" height="44" rx="6" fill="none" stroke="var(--border-light)" strokeWidth="1" />
          <rect x="140" y="0" width="100" height="44" rx="6" fill="none" stroke="var(--border-light)" strokeWidth="1" />
          <rect x="280" y="0" width="100" height="44" rx="6" fill="none" stroke="var(--border-light)" strokeWidth="1" />

          {/* Connecting lines with animated dashes */}
          <line x1="100" y1="22" x2="140" y2="22" stroke="var(--primary)" strokeWidth="1" strokeDasharray="4 4">
            <animate attributeName="stroke-dashoffset" values="8;0" dur="1s" repeatCount="indefinite" />
          </line>
          <line x1="240" y1="22" x2="280" y2="22" stroke="var(--primary)" strokeWidth="1" strokeDasharray="4 4">
            <animate attributeName="stroke-dashoffset" values="8;0" dur="1s" repeatCount="indefinite" />
          </line>

          {/* Connection dots */}
          <circle cx="100" cy="22" r="3" fill="var(--primary)" />
          <circle cx="140" cy="22" r="3" fill="var(--primary)" />
          <circle cx="240" cy="22" r="3" fill="var(--primary)" />
          <circle cx="280" cy="22" r="3" fill="var(--primary)" />
        </g>

        {/* ============================================
            WORKFLOW DIAGRAM 2 - Left Side
            Branching flow pattern
            ============================================ */}
        <g className="opacity-[0.20]" transform="translate(80, 300)">
          {/* Main node */}
          <rect x="0" y="40" width="80" height="40" rx="6" fill="none" stroke="var(--border-light)" strokeWidth="1" />

          {/* Branch nodes */}
          <rect x="140" y="0" width="70" height="36" rx="6" fill="none" stroke="var(--border-light)" strokeWidth="1" />
          <rect x="140" y="80" width="70" height="36" rx="6" fill="none" stroke="var(--border-light)" strokeWidth="1" />

          {/* Merge node */}
          <rect x="270" y="40" width="80" height="40" rx="6" fill="none" stroke="var(--border-light)" strokeWidth="1" />

          {/* Connecting lines */}
          <path d="M 80 60 Q 110 60 110 18 L 140 18" fill="none" stroke="var(--accent)" strokeWidth="1" strokeDasharray="4 4">
            <animate attributeName="stroke-dashoffset" values="8;0" dur="1.2s" repeatCount="indefinite" />
          </path>
          <path d="M 80 60 Q 110 60 110 98 L 140 98" fill="none" stroke="var(--accent)" strokeWidth="1" strokeDasharray="4 4">
            <animate attributeName="stroke-dashoffset" values="8;0" dur="1.2s" repeatCount="indefinite" />
          </path>
          <path d="M 210 18 Q 240 18 240 60 L 270 60" fill="none" stroke="var(--accent)" strokeWidth="1" strokeDasharray="4 4">
            <animate attributeName="stroke-dashoffset" values="8;0" dur="1.2s" repeatCount="indefinite" />
          </path>
          <path d="M 210 98 Q 240 98 240 60 L 270 60" fill="none" stroke="var(--accent)" strokeWidth="1" strokeDasharray="4 4">
            <animate attributeName="stroke-dashoffset" values="8;0" dur="1.2s" repeatCount="indefinite" />
          </path>

          {/* Junction dots */}
          <circle cx="80" cy="60" r="3" fill="var(--accent)" />
          <circle cx="140" cy="18" r="2.5" fill="var(--accent)" />
          <circle cx="140" cy="98" r="2.5" fill="var(--accent)" />
          <circle cx="270" cy="60" r="3" fill="var(--accent)" />
        </g>

        {/* ============================================
            WORKFLOW DIAGRAM 3 - Bottom Right
            Agent network / connected nodes
            ============================================ */}
        <g className="opacity-[0.22]" transform="translate(1200, 700)">
          {/* Central node */}
          <rect x="100" y="60" width="90" height="50" rx="8" fill="none" stroke="var(--primary)" strokeWidth="1.5" />
          <circle cx="145" cy="85" r="12" fill="none" stroke="var(--primary)" strokeWidth="1" opacity="0.5" />

          {/* Surrounding agent nodes */}
          <rect x="0" y="20" width="60" height="36" rx="5" fill="none" stroke="var(--border-light)" strokeWidth="1" />
          <rect x="0" y="110" width="60" height="36" rx="5" fill="none" stroke="var(--border-light)" strokeWidth="1" />
          <rect x="230" y="20" width="60" height="36" rx="5" fill="none" stroke="var(--border-light)" strokeWidth="1" />
          <rect x="230" y="110" width="60" height="36" rx="5" fill="none" stroke="var(--border-light)" strokeWidth="1" />

          {/* Connection lines to center */}
          <line x1="60" y1="38" x2="100" y2="70" stroke="var(--border-light)" strokeWidth="1" strokeDasharray="3 3">
            <animate attributeName="stroke-dashoffset" values="6;0" dur="1.5s" repeatCount="indefinite" />
          </line>
          <line x1="60" y1="128" x2="100" y2="100" stroke="var(--border-light)" strokeWidth="1" strokeDasharray="3 3">
            <animate attributeName="stroke-dashoffset" values="6;0" dur="1.5s" repeatCount="indefinite" />
          </line>
          <line x1="230" y1="38" x2="190" y2="70" stroke="var(--border-light)" strokeWidth="1" strokeDasharray="3 3">
            <animate attributeName="stroke-dashoffset" values="6;0" dur="1.5s" repeatCount="indefinite" />
          </line>
          <line x1="230" y1="128" x2="190" y2="100" stroke="var(--border-light)" strokeWidth="1" strokeDasharray="3 3">
            <animate attributeName="stroke-dashoffset" values="6;0" dur="1.5s" repeatCount="indefinite" />
          </line>

          {/* Small node icons inside boxes */}
          <circle cx="30" cy="38" r="4" fill="var(--accent)" opacity="0.6" />
          <circle cx="30" cy="128" r="4" fill="var(--accent)" opacity="0.6" />
          <circle cx="260" cy="38" r="4" fill="var(--accent)" opacity="0.6" />
          <circle cx="260" cy="128" r="4" fill="var(--accent)" opacity="0.6" />
        </g>

        {/* ============================================
            WORKFLOW DIAGRAM 4 - Middle Left
            Vertical step flow
            ============================================ */}
        <g className="opacity-[0.18]" transform="translate(150, 550)">
          {/* Step boxes */}
          <rect x="0" y="0" width="120" height="40" rx="6" fill="none" stroke="var(--border-light)" strokeWidth="1" />
          <rect x="0" y="80" width="120" height="40" rx="6" fill="none" stroke="var(--border-light)" strokeWidth="1" />
          <rect x="0" y="160" width="120" height="40" rx="6" fill="none" stroke="var(--border-light)" strokeWidth="1" />

          {/* Vertical connecting lines */}
          <line x1="60" y1="40" x2="60" y2="80" stroke="var(--primary)" strokeWidth="1" strokeDasharray="4 4">
            <animate attributeName="stroke-dashoffset" values="0;-8" dur="1s" repeatCount="indefinite" />
          </line>
          <line x1="60" y1="120" x2="60" y2="160" stroke="var(--primary)" strokeWidth="1" strokeDasharray="4 4">
            <animate attributeName="stroke-dashoffset" values="0;-8" dur="1s" repeatCount="indefinite" />
          </line>

          {/* Arrow indicators */}
          <path d="M 55 75 L 60 80 L 65 75" fill="none" stroke="var(--primary)" strokeWidth="1" />
          <path d="M 55 155 L 60 160 L 65 155" fill="none" stroke="var(--primary)" strokeWidth="1" />

          {/* Step numbers */}
          <circle cx="20" cy="20" r="10" fill="none" stroke="var(--primary)" strokeWidth="1" opacity="0.5" />
          <circle cx="20" cy="100" r="10" fill="none" stroke="var(--primary)" strokeWidth="1" opacity="0.5" />
          <circle cx="20" cy="180" r="10" fill="none" stroke="var(--primary)" strokeWidth="1" opacity="0.5" />
        </g>

        {/* ============================================
            WORKFLOW DIAGRAM 5 - Top Left
            Simple horizontal process
            ============================================ */}
        <g className="opacity-[0.18]" transform="translate(100, 120)">
          <circle cx="0" cy="20" r="16" fill="none" stroke="var(--accent)" strokeWidth="1" />
          <line x1="16" y1="20" x2="60" y2="20" stroke="var(--accent)" strokeWidth="1" strokeDasharray="4 4">
            <animate attributeName="stroke-dashoffset" values="8;0" dur="1s" repeatCount="indefinite" />
          </line>
          <rect x="60" y="4" width="50" height="32" rx="4" fill="none" stroke="var(--border-light)" strokeWidth="1" />
          <line x1="110" y1="20" x2="150" y2="20" stroke="var(--accent)" strokeWidth="1" strokeDasharray="4 4">
            <animate attributeName="stroke-dashoffset" values="8;0" dur="1s" repeatCount="indefinite" />
          </line>
          <circle cx="166" cy="20" r="16" fill="none" stroke="var(--accent)" strokeWidth="1" />
        </g>

        {/* ============================================
            WORKFLOW DIAGRAM 6 - Right Middle
            Parallel execution paths
            ============================================ */}
        <g className="opacity-[0.20]" transform="translate(1400, 400)">
          {/* Start node */}
          <rect x="0" y="50" width="70" height="40" rx="6" fill="none" stroke="var(--border-light)" strokeWidth="1" />

          {/* Parallel paths */}
          <rect x="130" y="0" width="70" height="36" rx="5" fill="none" stroke="var(--border-light)" strokeWidth="1" />
          <rect x="130" y="52" width="70" height="36" rx="5" fill="none" stroke="var(--border-light)" strokeWidth="1" />
          <rect x="130" y="104" width="70" height="36" rx="5" fill="none" stroke="var(--border-light)" strokeWidth="1" />

          {/* End node */}
          <rect x="260" y="50" width="70" height="40" rx="6" fill="none" stroke="var(--border-light)" strokeWidth="1" />

          {/* Fan out lines */}
          <path d="M 70 60 L 100 60 L 100 18 L 130 18" fill="none" stroke="var(--primary)" strokeWidth="1" strokeDasharray="3 3">
            <animate attributeName="stroke-dashoffset" values="6;0" dur="1s" repeatCount="indefinite" />
          </path>
          <line x1="70" y1="70" x2="130" y2="70" stroke="var(--primary)" strokeWidth="1" strokeDasharray="3 3">
            <animate attributeName="stroke-dashoffset" values="6;0" dur="1s" repeatCount="indefinite" />
          </line>
          <path d="M 70 80 L 100 80 L 100 122 L 130 122" fill="none" stroke="var(--primary)" strokeWidth="1" strokeDasharray="3 3">
            <animate attributeName="stroke-dashoffset" values="6;0" dur="1s" repeatCount="indefinite" />
          </path>

          {/* Fan in lines */}
          <path d="M 200 18 L 230 18 L 230 60 L 260 60" fill="none" stroke="var(--primary)" strokeWidth="1" strokeDasharray="3 3">
            <animate attributeName="stroke-dashoffset" values="6;0" dur="1s" repeatCount="indefinite" />
          </path>
          <line x1="200" y1="70" x2="260" y2="70" stroke="var(--primary)" strokeWidth="1" strokeDasharray="3 3">
            <animate attributeName="stroke-dashoffset" values="6;0" dur="1s" repeatCount="indefinite" />
          </line>
          <path d="M 200 122 L 230 122 L 230 80 L 260 80" fill="none" stroke="var(--primary)" strokeWidth="1" strokeDasharray="3 3">
            <animate attributeName="stroke-dashoffset" values="6;0" dur="1s" repeatCount="indefinite" />
          </path>

          {/* Junction dots */}
          <circle cx="70" cy="70" r="3" fill="var(--primary)" />
          <circle cx="260" cy="70" r="3" fill="var(--primary)" />
        </g>

        {/* ============================================
            FLOATING CODE SNIPPETS - Very subtle
            ============================================ */}
        <g className="opacity-[0.08]" fontFamily="monospace" fontSize="10" fill="var(--text-muted)">
          {/* Code snippet 1 */}
          <text x="60" y="480">const agent = new Agent()</text>
          <text x="60" y="495">agent.execute(task)</text>

          {/* Code snippet 2 */}
          <text x="1500" y="280">workflow.step("process")</text>
          <text x="1500" y="295">  .then(validate)</text>
          <text x="1500" y="310">  .then(complete)</text>

          {/* Code snippet 3 */}
          <text x="900" y="900">async function run() {"{"}</text>
          <text x="900" y="915">  await pipeline.start()</text>
          <text x="900" y="930">{"}"}</text>
        </g>

        {/* ============================================
            SUBTLE GRID DOTS - Background texture
            ============================================ */}
        <g className="opacity-[0.06]">
          {Array.from({ length: 20 }).map((_, row) =>
            Array.from({ length: 30 }).map((_, col) => (
              <circle
                key={`dot-${row}-${col}`}
                cx={64 + col * 64}
                cy={54 + row * 54}
                r="1"
                fill="var(--text-muted)"
              />
            ))
          )}
        </g>
      </svg>
    </div>
  );
}

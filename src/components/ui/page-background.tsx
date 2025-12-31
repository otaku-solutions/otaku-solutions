"use client";

import { ParticleField } from "./particle-field";
import { AutomationGrid } from "./automation-grid";

export function PageBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Workflow diagrams and automation patterns */}
      <AutomationGrid />

      {/* Subtle star field on top */}
      <ParticleField
        particleCount={35}
        mouseInteraction={true}
        mouseRadius={120}
        mouseForce={0.15}
        scrollEffect={true}
      />
    </div>
  );
}

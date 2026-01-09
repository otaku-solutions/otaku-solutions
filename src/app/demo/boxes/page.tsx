"use client";

import { BackgroundBoxes } from "@/components/ui/background-boxes";

export default function BoxesDemoPage() {
  return (
    <div className="h-screen relative w-full overflow-hidden bg-slate-900 flex flex-col items-center justify-center">
      {/* Vignette overlay */}
      <div className="absolute inset-0 w-full h-full bg-slate-900 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />

      {/* The boxes - should appear behind the overlay */}
      <BackgroundBoxes className="z-10" />

      {/* Content */}
      <h1 className="md:text-5xl text-3xl text-white relative z-30 font-bold">
        Living <span className="text-indigo-400">Grid</span>
      </h1>
      <p className="text-center mt-4 text-neutral-400 relative z-30 max-w-md">
        Watch the trails drift. Hover to interact.
      </p>
    </div>
  );
}

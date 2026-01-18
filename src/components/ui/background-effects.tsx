"use client";

export function BackgroundEffects() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      {/* Base background */}
      <div className="absolute inset-0 bg-background" />

      {/* Primary glow - top left */}
      <div
        className="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] rounded-full"
        style={{
          background:
            "radial-gradient(circle, var(--glow-primary) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      {/* Secondary glow - bottom right */}
      <div
        className="absolute -bottom-[10%] -right-[10%] w-[50vw] h-[50vw] rounded-full"
        style={{
          background:
            "radial-gradient(circle, var(--glow-secondary) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Accent glow - center right */}
      <div
        className="absolute top-[30%] right-[5%] w-[35vw] h-[35vw] rounded-full"
        style={{
          background:
            "radial-gradient(circle, var(--glow-accent) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Grid pattern with radial fade */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(var(--grid-line) 1px, transparent 1px),
            linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
          maskImage:
            "radial-gradient(ellipse 60% 40% at 50% 50%, black 10%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 40% at 50% 50%, black 10%, transparent 100%)",
        }}
      />

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0"
        style={{
          opacity: "var(--noise-opacity)",
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          mixBlendMode: "overlay",
        }}
      />
    </div>
  );
}

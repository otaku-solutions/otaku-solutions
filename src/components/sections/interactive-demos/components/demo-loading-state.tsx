/**
 * Demo Loading State Component
 */

export function DemoLoadingState({ label }: { label: string }) {
  return (
    <div className="min-h-[400px] sm:min-h-[500px] md:min-h-[550px] flex flex-col items-center justify-center bg-background">
      {/* Simple loading dots */}
      <div className="flex items-center gap-1.5 mb-3">
        <div
          className="w-1.5 h-1.5 rounded-full bg-foreground/40 animate-pulse"
          style={{ animationDelay: "0ms", animationDuration: "1s" }}
        />
        <div
          className="w-1.5 h-1.5 rounded-full bg-foreground/40 animate-pulse"
          style={{ animationDelay: "200ms", animationDuration: "1s" }}
        />
        <div
          className="w-1.5 h-1.5 rounded-full bg-foreground/40 animate-pulse"
          style={{ animationDelay: "400ms", animationDuration: "1s" }}
        />
      </div>
      {/* Minimal text */}
      <span className="text-foreground/40 text-sm">{label}</span>
    </div>
  );
}

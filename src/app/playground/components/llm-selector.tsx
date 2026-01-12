"use client";

import { cn } from "@/lib/utils";
import { ModelQuickSelector, type Model } from "@/components/ai-elements/model-selector";

export type LLMProvider = "openai" | "anthropic";

interface LLMSelectorProps {
  provider: LLMProvider;
  onChange: (provider: LLMProvider) => void;
  disabled?: boolean;
  className?: string;
}

// Provider configuration with branding
const providerModels: Model[] = [
  {
    id: "openai",
    name: "OpenAI",
    provider: "OpenAI",
    description: "GPT-4o model",
  },
  {
    id: "anthropic",
    name: "Anthropic",
    provider: "Anthropic",
    description: "Claude model",
  },
];

// Provider-specific color classes for enhanced styling
const providerStyles: Record<LLMProvider, { selected: string; icon: string }> = {
  openai: {
    selected: "bg-emerald-500/20 border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/30",
    icon: "bg-emerald-500/20",
  },
  anthropic: {
    selected: "bg-orange-500/20 border-orange-500/40 text-orange-400 hover:bg-orange-500/30",
    icon: "bg-orange-500/20",
  },
};

export function LLMSelector({
  provider,
  onChange,
  disabled = false,
  className,
}: LLMSelectorProps) {
  // Use ModelQuickSelector with custom styling
  return (
    <div
      className={cn(
        "flex items-center gap-1 p-1 rounded-lg bg-surface border border-border",
        className
      )}
    >
      {providerModels.map((model) => {
        const isSelected = provider === model.id;
        const styles = providerStyles[model.id as LLMProvider];

        return (
          <button
            key={model.id}
            onClick={() => onChange(model.id as LLMProvider)}
            disabled={disabled}
            className={cn(
              "flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200",
              isSelected
                ? cn("border", styles.selected)
                : "text-text-muted hover:text-text-secondary hover:bg-surface-light",
              disabled && "opacity-50 cursor-not-allowed"
            )}
          >
            <div
              className={cn(
                "w-5 h-5 rounded flex items-center justify-center text-xs font-bold",
                isSelected ? styles.icon : "bg-surface-light"
              )}
            >
              {model.provider?.charAt(0) || model.name.charAt(0)}
            </div>
            <span className="hidden sm:inline">{model.name}</span>
          </button>
        );
      })}
    </div>
  );
}

// Also export a version using the AI Elements ModelQuickSelector directly
export function LLMQuickSelector({
  provider,
  onChange,
  disabled = false,
  className,
}: LLMSelectorProps) {
  return (
    <ModelQuickSelector
      models={providerModels}
      value={provider}
      onChange={(id) => onChange(id as LLMProvider)}
      disabled={disabled}
      className={className}
    />
  );
}

export default LLMSelector;

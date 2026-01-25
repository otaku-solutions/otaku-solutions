"use client";

import { cn } from "@/lib/utils";
import { Globe } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type LLMProvider = "openai" | "anthropic" | "google";

interface LLMSelectorProps {
  provider: LLMProvider;
  onChange: (provider: LLMProvider) => void;
  disabled?: boolean;
  className?: string;
}

// Provider configuration with model names
const providerModels = [
  {
    id: "anthropic",
    name: "Claude 3.5 sonnet",
  },
  {
    id: "openai",
    name: "GPT-4o",
  },
] as const;

export function LLMSelector({
  provider,
  onChange,
  disabled = false,
  className,
}: LLMSelectorProps) {
  return (
    <Select
      value={provider}
      onValueChange={(value) => onChange(value as LLMProvider)}
      disabled={disabled}
    >
      <SelectTrigger
        className={cn(
          "rounded-full border-0 bg-transparent focus:ring-0 h-9 px-3 gap-2",
          className
        )}
      >
        <Globe className="size-4 text-muted-foreground" />
        <div className="hidden lg:flex">
          <SelectValue placeholder="Select model" />
        </div>
      </SelectTrigger>
      <SelectContent>
        {providerModels.map((model) => (
          <SelectItem key={model.id} value={model.id}>
            {model.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export default LLMSelector;

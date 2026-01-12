"use client";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { CheckIcon, ChevronsUpDownIcon, SparklesIcon } from "lucide-react";
import { useState, type ComponentProps } from "react";

export type Model = {
  id: string;
  name: string;
  provider?: string;
  description?: string;
  contextLength?: number;
  capabilities?: string[];
};

export type ModelSelectorProps = Omit<ComponentProps<"div">, "onChange"> & {
  models: Model[];
  value?: string;
  onChange?: (modelId: string) => void;
  placeholder?: string;
  disabled?: boolean;
};

export const ModelSelector = ({
  className,
  models,
  value,
  onChange,
  placeholder = "Select a model...",
  disabled = false,
  ...props
}: ModelSelectorProps) => {
  const [open, setOpen] = useState(false);

  const selectedModel = models.find((m) => m.id === value);

  return (
    <div className={cn("not-prose", className)} {...props}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            disabled={disabled}
            className="w-full justify-between"
          >
            <span className="flex items-center gap-2 truncate">
              <SparklesIcon className="size-4 shrink-0 text-muted-foreground" />
              {selectedModel ? (
                <span className="truncate">
                  {selectedModel.name}
                  {selectedModel.provider && (
                    <span className="text-muted-foreground ml-1">
                      ({selectedModel.provider})
                    </span>
                  )}
                </span>
              ) : (
                <span className="text-muted-foreground">{placeholder}</span>
              )}
            </span>
            <ChevronsUpDownIcon className="ml-2 size-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
          <Command>
            <CommandInput placeholder="Search models..." />
            <CommandList>
              <CommandEmpty>No models found.</CommandEmpty>
              <CommandGroup>
                {models.map((model) => (
                  <CommandItem
                    key={model.id}
                    value={model.id}
                    onSelect={() => {
                      onChange?.(model.id);
                      setOpen(false);
                    }}
                    className="flex items-start gap-3 py-3"
                  >
                    <CheckIcon
                      className={cn(
                        "mt-0.5 size-4 shrink-0",
                        value === model.id ? "opacity-100" : "opacity-0"
                      )}
                    />
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{model.name}</span>
                        {model.provider && (
                          <span className="text-xs text-muted-foreground">
                            {model.provider}
                          </span>
                        )}
                      </div>
                      {model.description && (
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {model.description}
                        </p>
                      )}
                      {(model.contextLength || model.capabilities) && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {model.contextLength && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                              {(model.contextLength / 1000).toFixed(0)}k context
                            </span>
                          )}
                          {model.capabilities?.map((cap) => (
                            <span
                              key={cap}
                              className="text-[10px] px-1.5 py-0.5 rounded bg-primary/10 text-primary"
                            >
                              {cap}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
};

// Quick selector variant - just shows icons/abbreviations
export type ModelQuickSelectorProps = Omit<ComponentProps<"div">, "onChange"> & {
  models: Model[];
  value?: string;
  onChange?: (modelId: string) => void;
  disabled?: boolean;
};

export const ModelQuickSelector = ({
  className,
  models,
  value,
  onChange,
  disabled = false,
  ...props
}: ModelQuickSelectorProps) => (
  <div
    className={cn(
      "not-prose flex items-center gap-1 rounded-lg border bg-muted/30 p-1",
      className
    )}
    {...props}
  >
    {models.map((model) => (
      <Button
        key={model.id}
        variant={value === model.id ? "secondary" : "ghost"}
        size="sm"
        disabled={disabled}
        onClick={() => onChange?.(model.id)}
        className="h-7 px-2 text-xs"
      >
        {model.provider?.slice(0, 2).toUpperCase() || model.name.slice(0, 2).toUpperCase()}
      </Button>
    ))}
  </div>
);

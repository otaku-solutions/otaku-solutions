"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import type { CountryCode } from "libphonenumber-js";
import { cn } from "@/lib/utils";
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
import { COUNTRIES, getCountryByCode } from "../utils/phone-validation";

interface CountrySelectorProps {
  value: CountryCode;
  onChange: (code: CountryCode) => void;
  disabled?: boolean;
  className?: string;
}

export function CountrySelector({
  value,
  onChange,
  disabled,
  className,
}: CountrySelectorProps) {
  const [open, setOpen] = useState(false);
  const selectedCountry = getCountryByCode(value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild disabled={disabled}>
        <button
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-label="Select country"
          disabled={disabled}
          className={cn(
            "flex items-center gap-2 px-3 h-full min-w-[88px]",
            "text-left",
            "border-r border-white/[0.06]",
            "transition-colors duration-150",
            "hover:bg-white/[0.02]",
            "focus:outline-none",
            "disabled:opacity-40 disabled:cursor-not-allowed",
            className
          )}
        >
          {/* Country Code Badge */}
          <span className="flex items-center justify-center w-7 h-5 rounded bg-white/[0.06] text-[10px] font-semibold tracking-wider text-text-primary/80">
            {selectedCountry?.code}
          </span>

          {/* Dial Code */}
          <span className="text-[13px] font-medium tabular-nums text-text-secondary">
            {selectedCountry?.dialCode}
          </span>

          {/* Chevron */}
          <ChevronDown
            className={cn(
              "h-3 w-3 text-text-muted/50 transition-transform duration-200",
              open && "rotate-180"
            )}
          />
        </button>
      </PopoverTrigger>

      <PopoverContent
        className={cn(
          "w-[280px] p-0",
          "bg-[#151518] border-white/[0.08]",
          "shadow-[0_16px_70px_-12px_rgba(0,0,0,0.8)]"
        )}
        align="start"
        sideOffset={8}
      >
        <Command className="bg-transparent">
          <div className="border-b border-white/[0.06]">
            <CommandInput
              placeholder="Search countries..."
              className="h-11 text-[13px] placeholder:text-text-muted/50"
            />
          </div>
          <CommandList className="max-h-[280px] py-1">
            <CommandEmpty className="py-8 text-center text-[13px] text-text-muted">
              No country found
            </CommandEmpty>
            <CommandGroup>
              {COUNTRIES.map((country) => (
                <CommandItem
                  key={country.code}
                  value={`${country.name} ${country.code} ${country.dialCode}`}
                  onSelect={() => {
                    onChange(country.code);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 mx-1 rounded-md",
                    "cursor-pointer",
                    "transition-colors duration-100",
                    "aria-selected:bg-white/[0.06]",
                    value === country.code && "bg-primary/10"
                  )}
                >
                  {/* Country Code Badge */}
                  <span className="flex items-center justify-center w-8 h-5 rounded bg-white/[0.08] text-[10px] font-semibold tracking-wider text-text-primary/70">
                    {country.code}
                  </span>

                  {/* Country Name */}
                  <span className="flex-1 text-[13px] text-text-primary/90 truncate">
                    {country.name}
                  </span>

                  {/* Dial Code */}
                  <span className="text-[12px] tabular-nums text-text-muted/60">
                    {country.dialCode}
                  </span>

                  {/* Check Mark */}
                  {value === country.code && (
                    <Check className="h-3.5 w-3.5 text-primary" />
                  )}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

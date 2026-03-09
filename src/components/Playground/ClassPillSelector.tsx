"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { UtilityClass } from "@/data/utility-classes";

interface ClassPillSelectorProps {
  classes: UtilityClass[];
  selected: string[];
  onToggle: (className: string) => void;
  multiSelect?: boolean;
}

export function ClassPillSelector({
  classes,
  selected,
  onToggle,
  multiSelect = false,
}: ClassPillSelectorProps) {
  return (
    <div>
      {!multiSelect && (
        <p className="mb-2 text-[11px] text-muted-foreground">
          Single-select mode for this utility group.
        </p>
      )}
      <div className="flex flex-wrap gap-1.5">
        {classes.map((cls) => {
          const isSelected = selected.includes(cls.name);
          return (
            <button
              key={cls.name}
              title={cls.css}
              onClick={() => onToggle(cls.name)}
              className={cn(
                "relative inline-flex items-center gap-1 px-2.5 py-1 rounded-md border font-mono text-xs cursor-pointer",
                "transition-all duration-200 hover:scale-[1.04] active:scale-[0.97]",
                "focus:outline-none focus:ring-2 focus:ring-accent/50",
                isSelected
                  ? "bg-blue-500/20 text-blue-400 border-blue-500/40 shadow-sm shadow-blue-500/10 accent-glow"
                  : "bg-muted/50 text-muted-foreground border-border hover:bg-muted hover:text-foreground hover:border-blue-400/50 hover:shadow-sm hover:shadow-blue-500/5"
              )}
            >
              {cls.name}
              {isSelected && (
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-blue-500 flex items-center justify-center">
                  <Check className="w-2 h-2 text-white" />
                </span>
              )}
              {!isSelected && cls.isNew && (
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-background" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

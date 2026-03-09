"use client";

import { cn } from "@/lib/utils";

interface TogglePair {
  on: { name: string; css: string };
  off: { name: string; css: string };
}

interface ToggleControlProps {
  pairs: TogglePair[];
  activeStates: Record<string, boolean>;
  onToggle: (pairKey: string) => void;
}

export function ToggleControl({ pairs, activeStates, onToggle }: ToggleControlProps) {
  return (
    <div className="space-y-2">
      {pairs.map((pair) => {
        const key = `${pair.off.name}/${pair.on.name}`;
        const isOn = activeStates[key] ?? false;
        const current = isOn ? pair.on : pair.off;

        return (
          <div
            key={key}
            className="flex items-center gap-3 p-2 rounded-lg bg-muted/30 border border-border/50"
          >
            <button
              onClick={() => onToggle(key)}
              className={cn(
                "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent",
                "transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-background",
                isOn ? "bg-blue-500" : "bg-muted"
              )}
              role="switch"
              aria-checked={isOn}
            >
              <span
                className={cn(
                  "pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-lg",
                  "transform transition-transform duration-200",
                  isOn ? "translate-x-5" : "translate-x-0"
                )}
              />
            </button>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "font-mono text-xs px-1.5 py-0.5 rounded",
                    !isOn
                      ? "bg-blue-500/15 text-blue-400"
                      : "text-muted-foreground"
                  )}
                >
                  {pair.off.name}
                </span>
                <span className="text-muted-foreground text-[10px]">/</span>
                <span
                  className={cn(
                    "font-mono text-xs px-1.5 py-0.5 rounded",
                    isOn
                      ? "bg-blue-500/15 text-blue-400"
                      : "text-muted-foreground"
                  )}
                >
                  {pair.on.name}
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground font-mono mt-0.5 truncate">
                {current.css}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

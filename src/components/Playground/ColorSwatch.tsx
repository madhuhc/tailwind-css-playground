"use client";

import { cn } from "@/lib/utils";
import { useClipboard } from "@/hooks/useClipboard";
import { useToast } from "@/components/ui/Toast";

interface ColorSwatchProps {
  prefix: string;
  onSelect: (className: string) => void;
  selected?: string;
}

const COLOR_FAMILIES = [
  "slate", "gray", "zinc", "neutral", "stone",
  "red", "orange", "amber", "yellow", "lime",
  "green", "emerald", "teal", "cyan", "sky",
  "blue", "indigo", "violet", "purple", "fuchsia",
  "pink", "rose",
] as const;

const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;

export function ColorSwatch({ prefix, onSelect, selected }: ColorSwatchProps) {
  const { copy } = useClipboard();
  const { toast } = useToast();

  const handleClick = async (className: string) => {
    onSelect(className);
    const ok = await copy(className);
    if (ok) toast(`Copied ${className}`);
  };

  return (
    <div className="space-y-3">
      {COLOR_FAMILIES.map((family) => (
        <div key={family}>
          <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest mb-1 block">
            {family}
          </span>
          <div className="flex gap-1">
            {SHADES.map((shade) => {
              const className = `${prefix}-${family}-${shade}`;
              const isSelected = selected === className;
              const bgClass = `bg-${family}-${shade}`;

              return (
                <button
                  key={shade}
                  onClick={() => handleClick(className)}
                  title={className}
                  className={cn(
                    "w-7 h-7 rounded-md transition-all duration-150 hover:scale-110 active:scale-95",
                    "focus:outline-none focus:ring-2 focus:ring-accent/50",
                    bgClass,
                    isSelected && "ring-2 ring-white ring-offset-2 ring-offset-background scale-110"
                  )}
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

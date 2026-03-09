"use client";

import type { UtilityClass } from "@/data/utility-classes";

interface SliderControlProps {
  classes: UtilityClass[];
  selectedIndex: number;
  onChange: (index: number, className: string) => void;
  label?: string;
}

export function SliderControl({
  classes,
  selectedIndex,
  onChange,
  label,
}: SliderControlProps) {
  if (classes.length === 0) return null;

  const current = classes[selectedIndex] ?? classes[0];
  const maxIndex = classes.length - 1;

  return (
    <div className="space-y-3">
      {label && (
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          {label}
        </span>
      )}

      <input
        type="range"
        min={0}
        max={maxIndex}
        value={selectedIndex}
        onChange={(e) => {
          const idx = Number(e.target.value);
          onChange(idx, classes[idx].name);
        }}
        className="w-full h-1.5 rounded-full appearance-none cursor-pointer bg-muted accent-blue-500
          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
          [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-500
          [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:shadow-blue-500/30
          [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:hover:scale-125"
      />

      <div className="flex items-center justify-between text-[10px] text-muted-foreground font-mono">
        <span>{classes[0].name}</span>
        <span>{classes[maxIndex].name}</span>
      </div>

      <div className="text-center space-y-1">
        <div
          key={current.name}
          className="inline-block px-3 py-1 rounded-md bg-blue-500/15 text-blue-400 font-mono text-sm font-medium animate-in fade-in duration-150"
        >
          {current.name}
        </div>
        <p className="text-xs text-muted-foreground font-mono">{current.css}</p>
      </div>
    </div>
  );
}

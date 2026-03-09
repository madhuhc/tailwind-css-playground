"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Ruler, ArrowRight } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { CopyButton } from "@/components/ui/CopyButton";
import { cn } from "@/lib/utils";

type SpacingMode = "padding" | "margin" | "gap" | "width" | "height";

interface SpacingValue {
  key: string;
  rem: number;
  px: number;
}

const SPACING_SCALE: SpacingValue[] = [
  { key: "0", rem: 0, px: 0 },
  { key: "px", rem: 0.0625, px: 1 },
  { key: "0.5", rem: 0.125, px: 2 },
  { key: "1", rem: 0.25, px: 4 },
  { key: "1.5", rem: 0.375, px: 6 },
  { key: "2", rem: 0.5, px: 8 },
  { key: "2.5", rem: 0.625, px: 10 },
  { key: "3", rem: 0.75, px: 12 },
  { key: "3.5", rem: 0.875, px: 14 },
  { key: "4", rem: 1, px: 16 },
  { key: "5", rem: 1.25, px: 20 },
  { key: "6", rem: 1.5, px: 24 },
  { key: "7", rem: 1.75, px: 28 },
  { key: "8", rem: 2, px: 32 },
  { key: "9", rem: 2.25, px: 36 },
  { key: "10", rem: 2.5, px: 40 },
  { key: "11", rem: 2.75, px: 44 },
  { key: "12", rem: 3, px: 48 },
  { key: "14", rem: 3.5, px: 56 },
  { key: "16", rem: 4, px: 64 },
  { key: "20", rem: 5, px: 80 },
  { key: "24", rem: 6, px: 96 },
  { key: "28", rem: 7, px: 112 },
  { key: "32", rem: 8, px: 128 },
  { key: "36", rem: 9, px: 144 },
  { key: "40", rem: 10, px: 160 },
  { key: "44", rem: 11, px: 176 },
  { key: "48", rem: 12, px: 192 },
  { key: "52", rem: 13, px: 208 },
  { key: "56", rem: 14, px: 224 },
  { key: "60", rem: 15, px: 240 },
  { key: "64", rem: 16, px: 256 },
  { key: "72", rem: 18, px: 288 },
  { key: "80", rem: 20, px: 320 },
  { key: "96", rem: 24, px: 384 },
];

const MODE_PREFIXES: Record<SpacingMode, string> = {
  padding: "p",
  margin: "m",
  gap: "gap",
  width: "w",
  height: "h",
};

const MODE_CSS_PROP: Record<SpacingMode, string> = {
  padding: "padding",
  margin: "margin",
  gap: "gap",
  width: "width",
  height: "height",
};

export function SpacingVisualizer() {
  const [mode, setMode] = useState<SpacingMode>("padding");
  const [selectedKey, setSelectedKey] = useState<string>("4");

  const selectedValue = useMemo(
    () => SPACING_SCALE.find((s) => s.key === selectedKey) ?? SPACING_SCALE[0],
    [selectedKey]
  );

  const className = `${MODE_PREFIXES[mode]}-${selectedKey}`;
  const cssValue = `${MODE_CSS_PROP[mode]}: ${selectedValue.rem}rem; /* ${selectedValue.px}px */`;

  return (
    <SectionWrapper
      id="spacing-visualizer"
      title="Spacing Visualizer"
      description="Explore Tailwind's spacing scale — click any value to see it applied live with precise measurements."
    >
      <div className="space-y-6">
        {/* Mode selector */}
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(MODE_PREFIXES) as SpacingMode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={cn(
                "px-4 py-2 rounded-lg border text-sm font-medium capitalize transition-all cursor-pointer",
                "hover:scale-[1.03] active:scale-[0.97]",
                "focus:outline-none focus:ring-2 focus:ring-blue-500/50",
                mode === m
                  ? "bg-blue-500/20 text-blue-400 border-blue-500/40 shadow-sm shadow-blue-500/10"
                  : "bg-muted/50 text-muted-foreground border-border hover:bg-muted hover:text-foreground hover:border-blue-400/50"
              )}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Scale table */}
          <div className="rounded-xl border border-border bg-white dark:bg-zinc-950 overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
              <Ruler className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Spacing Scale
              </span>
            </div>
            <div>
              {SPACING_SCALE.map((val) => {
                const isSelected = val.key === selectedKey;
                const barWidth = Math.min(100, (val.px / 384) * 100);
                return (
                  <button
                    key={val.key}
                    onClick={() => setSelectedKey(val.key)}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-2 text-left transition-all cursor-pointer",
                      "hover:bg-muted/40 hover:border-l-2 hover:border-blue-400/40 focus:outline-none focus:bg-muted/40",
                      isSelected && "bg-blue-500/10"
                    )}
                  >
                    <span
                      className={cn(
                        "w-16 shrink-0 font-mono text-xs",
                        isSelected ? "text-blue-400 font-semibold" : "text-muted-foreground"
                      )}
                    >
                      {MODE_PREFIXES[mode]}-{val.key}
                    </span>
                    <div className="flex-1 h-5 relative">
                      <motion.div
                        className={cn(
                          "h-full rounded-sm",
                          isSelected ? "bg-blue-500/40" : "bg-zinc-700/60"
                        )}
                        initial={false}
                        animate={{ width: `${Math.max(barWidth, 1)}%` }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    </div>
                    <span className="w-14 text-right font-mono text-[11px] text-zinc-500 shrink-0">
                      {val.rem}rem
                    </span>
                    <span className="w-12 text-right font-mono text-[11px] text-zinc-600 shrink-0">
                      {val.px}px
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Demo box */}
          <div className="space-y-4">
            {/* Visual demo */}
            <div className="rounded-xl border border-border bg-white dark:bg-zinc-950 p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Live Preview
                </span>
                <CopyButton text={className} label="Class copied!" />
              </div>

              <div className="flex items-center justify-center min-h-[240px]">
                {mode === "padding" && (
                  <PaddingDemo value={selectedValue} />
                )}
                {mode === "margin" && (
                  <MarginDemo value={selectedValue} />
                )}
                {mode === "gap" && (
                  <GapDemo value={selectedValue} />
                )}
                {mode === "width" && (
                  <SizeDemo dimension="width" value={selectedValue} />
                )}
                {mode === "height" && (
                  <SizeDemo dimension="height" value={selectedValue} />
                )}
              </div>
            </div>

            {/* Info panel */}
            <div className="rounded-xl border border-border bg-white dark:bg-zinc-950 p-4">
              <div className="flex items-center gap-3 mb-3">
                <code className="px-3 py-1.5 rounded-lg bg-blue-500/15 text-blue-400 font-mono text-sm font-semibold">
                  <motion.span
                    key={className}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {className}
                  </motion.span>
                </code>
                <ArrowRight className="w-4 h-4 text-muted-foreground" />
                <code className="px-3 py-1.5 rounded-lg bg-muted/50 text-zinc-300 font-mono text-sm">
                  {cssValue}
                </code>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <InfoCell label="Class" value={className} />
                <InfoCell label="Rem" value={`${selectedValue.rem}rem`} />
                <InfoCell label="Pixels" value={`${selectedValue.px}px`} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function InfoCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center p-2 rounded-lg bg-muted/20">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-0.5">{label}</div>
      <div className="font-mono text-sm text-foreground">
        <motion.span
          key={value}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {value}
        </motion.span>
      </div>
    </div>
  );
}

function PaddingDemo({ value }: { value: SpacingValue }) {
  return (
    <div className="relative inline-flex">
      {/* Padding overlay */}
      <motion.div
        className="bg-blue-500/20 border border-dashed border-blue-500/40 rounded-lg relative"
        animate={{ padding: value.px }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
      >
        {/* Content box */}
        <div className="w-20 h-20 bg-blue-500 rounded flex items-center justify-center text-white text-xs font-bold">
          Content
        </div>

        {/* Measurement labels */}
        <AnimatePresence>
          {value.px > 0 && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 text-[10px] text-blue-400 font-mono whitespace-nowrap"
            >
              {value.px}px
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function MarginDemo({ value }: { value: SpacingValue }) {
  return (
    <div className="relative inline-flex bg-zinc-800/50 rounded-lg border border-zinc-700/50 p-1">
      <motion.div
        className="relative"
        animate={{ margin: value.px }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
      >
        <div className="w-20 h-20 bg-violet-500 rounded flex items-center justify-center text-white text-xs font-bold">
          Content
        </div>
        <AnimatePresence>
          {value.px > 0 && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute -top-4 left-1/2 -translate-x-1/2 text-[10px] text-violet-400 font-mono whitespace-nowrap"
            >
              {value.px}px margin
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function GapDemo({ value }: { value: SpacingValue }) {
  return (
    <div className="relative">
      <motion.div
        className="flex items-center"
        animate={{ gap: value.px }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
      >
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="w-14 h-14 bg-emerald-500 rounded flex items-center justify-center text-white text-xs font-bold shrink-0"
          >
            {n}
          </div>
        ))}
      </motion.div>
      <AnimatePresence>
        {value.px > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center mt-2 text-[10px] text-emerald-400 font-mono"
          >
            gap: {value.px}px
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SizeDemo({ dimension, value }: { dimension: "width" | "height"; value: SpacingValue }) {
  const cappedPx = Math.min(value.px, 300);
  const isWidth = dimension === "width";
  const bg = isWidth ? "bg-amber-500" : "bg-sky-500";
  const textColor = isWidth ? "text-amber-400" : "text-sky-400";

  return (
    <div className="relative flex items-center justify-center">
      <motion.div
        className={cn(bg, "rounded flex items-center justify-center text-white text-xs font-bold")}
        animate={{
          width: isWidth ? Math.max(cappedPx, 40) : 80,
          height: isWidth ? 80 : Math.max(cappedPx, 40),
        }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
      >
        {value.px}px
      </motion.div>
      <span className={cn("absolute -bottom-5 font-mono text-[10px]", textColor)}>
        {dimension}: {value.rem}rem ({value.px}px)
      </span>
    </div>
  );
}

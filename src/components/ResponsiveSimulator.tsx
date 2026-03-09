"use client";

import { useState, useRef, useCallback, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Smartphone,
  Tablet,
  Monitor,
  MonitorSmartphone,
  GripVertical,
  RotateCcw,
} from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { CopyButton } from "@/components/ui/CopyButton";
import { cn } from "@/lib/utils";

const BREAKPOINTS = [
  { name: "xs", label: "Mobile", width: 375, icon: Smartphone },
  { name: "sm", label: "sm (640px)", width: 640, icon: Smartphone },
  { name: "md", label: "md (768px)", width: 768, icon: Tablet },
  { name: "lg", label: "lg (1024px)", width: 1024, icon: Monitor },
  { name: "xl", label: "xl (1280px)", width: 1280, icon: MonitorSmartphone },
  { name: "2xl", label: "2xl (1536px)", width: 1536, icon: Monitor },
] as const;

const RESPONSIVE_PILLS = [
  "text-sm sm:text-base md:text-lg lg:text-xl",
  "p-2 sm:p-4 md:p-6 lg:p-8",
  "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  "flex-col sm:flex-row",
  "w-full sm:w-1/2 lg:w-1/3",
  "hidden sm:block",
  "gap-2 md:gap-4 lg:gap-6",
];

function getCurrentBreakpoint(width: number): string {
  if (width >= 1536) return "2xl";
  if (width >= 1280) return "xl";
  if (width >= 1024) return "lg";
  if (width >= 768) return "md";
  if (width >= 640) return "sm";
  return "xs";
}

export function ResponsiveSimulator() {
  const MIN_FRAME_WIDTH = 280;
  const [frameWidth, setFrameWidth] = useState(768);
  const [effectiveFrameWidth, setEffectiveFrameWidth] = useState(768);
  const [customClasses, setCustomClasses] = useState("p-4 sm:p-8 md:p-12 text-sm sm:text-lg md:text-2xl bg-blue-500 sm:bg-emerald-500 md:bg-violet-500 lg:bg-amber-500 text-white font-bold rounded-xl");
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const currentBreakpoint = useMemo(
    () => getCurrentBreakpoint(effectiveFrameWidth),
    [effectiveFrameWidth]
  );

  const maxWidth = useMemo(() => {
    if (typeof window === "undefined") return 1200;
    return Math.min(1536, window.innerWidth - 80);
  }, []);

  const clampWidth = useCallback(
    (width: number) => Math.min(maxWidth, Math.max(MIN_FRAME_WIDTH, width)),
    [maxWidth]
  );

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      isDragging.current = true;
      const startX = e.clientX;
      const startWidth = frameWidth;

      const handleMouseMove = (moveEvent: MouseEvent) => {
        if (!isDragging.current) return;
        const delta = moveEvent.clientX - startX;
        setFrameWidth(clampWidth(startWidth + delta));
      };

      const handleMouseUp = () => {
        isDragging.current = false;
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
        document.body.style.cursor = "";
        document.body.style.userSelect = "";
      };

      document.body.style.cursor = "col-resize";
      document.body.style.userSelect = "none";
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    },
    [clampWidth, frameWidth]
  );

  const srcdoc = useMemo(() => {
    return `<!DOCTYPE html>
<html>
<head>
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.2.0"><\/script>
  <style>
    body { margin:0; background:#f4f4f5; color:#18181b; font-family:system-ui,sans-serif; min-height:100vh; display:flex; align-items:center; justify-content:center; padding:1rem; }
    *, *::before, *::after { transition: all 0.3s cubic-bezier(0.4,0,0.2,1); }
  </style>
</head>
<body>
  <div class="${customClasses} transition-all duration-300">
    <div class="mb-2 text-xs opacity-60">Resize me →</div>
    <div>Responsive Preview</div>
    <div class="mt-2 text-xs opacity-75">Classes change at each breakpoint</div>
  </div>
</body>
</html>`;
  }, [customClasses]);

  useEffect(() => {
    if (iframeRef.current) {
      iframeRef.current.srcdoc = srcdoc;
    }
  }, [srcdoc]);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const measure = () => setEffectiveFrameWidth(Math.round(frame.getBoundingClientRect().width));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [frameWidth]);

  return (
    <SectionWrapper
      id="responsive-simulator"
      title="Responsive Simulator"
      description="Drag the viewport edge or pick a preset breakpoint to test responsive variants in real time."
    >
      <div className="space-y-5">
        {/* Class input + presets */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <input
                type="text"
                value={customClasses}
                onChange={(e) => setCustomClasses(e.target.value)}
                placeholder="Type responsive classes: sm:p-4 md:p-8 lg:text-xl"
                className={cn(
                  "w-full px-4 py-2.5 rounded-lg border border-border bg-muted/50",
                  "text-sm font-mono text-foreground placeholder:text-muted-foreground",
                  "focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                )}
              />
            </div>
            <button
              onClick={() => setCustomClasses("")}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border text-sm text-muted-foreground hover:text-foreground hover:bg-muted hover:border-blue-400/40 transition-all active:scale-[0.97] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          {/* Quick class pills */}
          <div className="flex flex-wrap gap-1.5">
            {RESPONSIVE_PILLS.map((pill) => (
              <button
                key={pill}
                onClick={() => setCustomClasses(pill)}
                className={cn(
                  "px-2.5 py-1 rounded-md border font-mono text-xs transition-all duration-200 cursor-pointer",
                  "hover:scale-[1.04] active:scale-[0.97]",
                  "focus:outline-none focus:ring-2 focus:ring-blue-500/50",
                  customClasses === pill
                    ? "bg-blue-500/20 text-blue-400 border-blue-500/40"
                    : "bg-muted/50 text-muted-foreground border-border hover:bg-muted hover:text-foreground hover:border-blue-400/50"
                )}
              >
                {pill}
              </button>
            ))}
          </div>
        </div>

        {/* Breakpoint presets */}
        <div className="flex flex-wrap items-center gap-2">
          {BREAKPOINTS.map((bp) => {
            const Icon = bp.icon;
            const isActive = currentBreakpoint === bp.name;
            return (
              <button
                key={bp.name}
                onClick={() => setFrameWidth(bp.width)}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer",
                  "hover:scale-[1.03] active:scale-[0.97]",
                  isActive
                    ? "bg-blue-500/20 text-blue-400 border-blue-500/40 shadow-sm shadow-blue-500/10"
                    : "bg-muted/50 text-muted-foreground border-border hover:bg-muted hover:text-foreground hover:border-blue-400/50"
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                {bp.label}
              </button>
            );
          })}
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Keyboard width control
          </label>
          <input
            type="range"
            min={MIN_FRAME_WIDTH}
            max={maxWidth}
            step={1}
            value={frameWidth}
            onChange={(e) => setFrameWidth(clampWidth(Number(e.target.value)))}
            className="w-full accent-blue-500"
            aria-label="Preview width"
          />
        </div>

        {/* Breakpoint ruler */}
        <div className="relative h-8 rounded-lg bg-muted/30 border border-border overflow-hidden">
          {BREAKPOINTS.filter((bp) => bp.name !== "xs").map((bp) => {
            const pct = Math.min(100, (bp.width / maxWidth) * 100);
            return (
              <div
                key={bp.name}
                className="absolute top-0 h-full border-l border-dashed border-zinc-600"
                style={{ left: `${pct}%` }}
              >
                <span className="absolute top-1 left-1.5 text-[9px] text-zinc-500 font-mono">
                  {bp.name}
                </span>
              </div>
            );
          })}
          <motion.div
            className="absolute top-0 h-full bg-blue-500/10 border-r-2 border-blue-500"
            animate={{ width: `${(frameWidth / maxWidth) * 100}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        </div>

        {/* Viewport frame */}
        <div ref={containerRef} className="relative">
          <div
            ref={frameRef}
            className="relative mx-auto border border-border rounded-xl overflow-hidden bg-zinc-100 dark:bg-[#09090b] transition-shadow duration-300"
            style={{ width: frameWidth, maxWidth: "100%" }}
          >
            {/* Top bar */}
            <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-white/80 dark:bg-zinc-950/80">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
              </div>
              <span className="text-xs font-mono text-muted-foreground">
                {Math.round(effectiveFrameWidth)}px —{" "}
                <span className="text-blue-400 font-semibold">{currentBreakpoint}</span>
              </span>
              <CopyButton text={customClasses} label="Classes copied!" />
            </div>

            {/* Iframe */}
            <iframe
              ref={iframeRef}
              title="Responsive Preview"
              className="w-full border-0"
              style={{ height: 300 }}
              sandbox="allow-scripts"
            />

            {/* Drag handle */}
            <button
              type="button"
              onMouseDown={handleMouseDown}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") {
                  e.preventDefault();
                  setFrameWidth((w) => clampWidth(w + 16));
                } else if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  setFrameWidth((w) => clampWidth(w - 16));
                } else if (e.key === "PageUp") {
                  e.preventDefault();
                  setFrameWidth((w) => clampWidth(w + 64));
                } else if (e.key === "PageDown") {
                  e.preventDefault();
                  setFrameWidth((w) => clampWidth(w - 64));
                } else if (e.key === "Home") {
                  e.preventDefault();
                  setFrameWidth(MIN_FRAME_WIDTH);
                } else if (e.key === "End") {
                  e.preventDefault();
                  setFrameWidth(maxWidth);
                }
              }}
              aria-label="Resize preview width"
              className={cn(
                "absolute top-0 right-0 w-4 h-full cursor-col-resize z-10",
                "flex items-center justify-center",
                "hover:bg-blue-500/10 transition-colors group",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
              )}
            >
              <GripVertical className="w-3 h-3 text-zinc-600 group-hover:text-blue-400 transition-colors" />
            </button>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

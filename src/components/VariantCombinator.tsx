"use client";

import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layers,
  X,
  Sparkles,
  MousePointer2,
  Focus,
  Hand,
  Moon,
  Users,
  Ban,
  ScanSearch,
  Smartphone,
  Tablet,
  Monitor,
  MonitorSmartphone,
} from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { CopyButton } from "@/components/ui/CopyButton";
import { cn } from "@/lib/utils";
import { getCompiledCSS } from "@/lib/tailwind-compiler";

const VARIANTS = [
  { name: "hover:", desc: "On hover" },
  { name: "focus:", desc: "On focus" },
  { name: "active:", desc: "On active/press" },
  { name: "dark:", desc: "Dark mode" },
  { name: "sm:", desc: "≥640px" },
  { name: "md:", desc: "≥768px" },
  { name: "lg:", desc: "≥1024px" },
  { name: "xl:", desc: "≥1280px" },
  { name: "2xl:", desc: "≥1536px" },
  { name: "group-hover:", desc: "Parent hovered" },
  { name: "first:", desc: "First child" },
  { name: "last:", desc: "Last child" },
  { name: "odd:", desc: "Odd child" },
  { name: "even:", desc: "Even child" },
  { name: "disabled:", desc: "Disabled state" },
  { name: "placeholder:", desc: "Placeholder text" },
  { name: "focus-within:", desc: "Child focused" },
  { name: "focus-visible:", desc: "Keyboard focus" },
];

const UTILITIES = [
  { name: "bg-blue-500", css: "background-color: oklch(0.623 0.214 259.815)" },
  { name: "text-white", css: "color: #fff" },
  { name: "font-bold", css: "font-weight: 700" },
  { name: "p-4", css: "padding: 1rem" },
  { name: "rounded-lg", css: "border-radius: 0.5rem" },
  { name: "shadow-lg", css: "box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1)" },
  { name: "scale-110", css: "transform: scale(1.1)" },
  { name: "opacity-50", css: "opacity: 0.5" },
  { name: "border-2", css: "border-width: 2px" },
  { name: "translate-x-4", css: "transform: translateX(1rem)" },
  { name: "rotate-6", css: "transform: rotate(6deg)" },
];

const BREAKPOINTS = [
  { name: "xs", label: "xs", width: 375, icon: Smartphone },
  { name: "sm", label: "sm", width: 640, icon: Smartphone },
  { name: "md", label: "md", width: 768, icon: Tablet },
  { name: "lg", label: "lg", width: 1024, icon: Monitor },
  { name: "xl", label: "xl", width: 1280, icon: MonitorSmartphone },
  { name: "2xl", label: "2xl", width: 1536, icon: Monitor },
] as const;

type Scenario = "auto" | "default" | "structure" | "placeholder" | "focus-within";
type SimState = {
  hover: boolean;
  focus: boolean;
  active: boolean;
  dark: boolean;
  groupHover: boolean;
  disabled: boolean;
  focusWithin: boolean;
};

function getCurrentBreakpoint(width: number): string {
  if (width >= 1536) return "2xl";
  if (width >= 1280) return "xl";
  if (width >= 1024) return "lg";
  if (width >= 768) return "md";
  if (width >= 640) return "sm";
  return "xs";
}

function escapeClassSelector(className: string): string {
  return className.replace(/([:/[\].%])/g, "\\$1");
}

function normalizeDeclarations(css: string): string[] {
  return css
    .split(";")
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => (entry.endsWith(";") ? entry : `${entry};`));
}

function resolveScenario(selectedVariants: string[], scenarioOverride: Scenario): Exclude<Scenario, "auto"> {
  if (scenarioOverride !== "auto") return scenarioOverride;
  if (selectedVariants.includes("placeholder:")) return "placeholder";
  if (selectedVariants.includes("focus-within:")) return "focus-within";
  if (selectedVariants.some((variant) => ["first:", "last:", "odd:", "even:"].includes(variant))) {
    return "structure";
  }
  return "default";
}

function variantNeedsSimulation(variant: string, simulation: SimState): boolean {
  if (variant === "hover:") return simulation.hover;
  if (variant === "focus:") return simulation.focus;
  if (variant === "active:") return simulation.active;
  if (variant === "dark:") return simulation.dark;
  if (variant === "group-hover:") return simulation.groupHover;
  if (variant === "disabled:") return simulation.disabled;
  if (variant === "focus-within:") return simulation.focusWithin;
  return false;
}

function buildPreviewMarkup(
  scenario: Exclude<Scenario, "auto">,
  previewClass: string,
  simulation: SimState
): string {
  const targetBase =
    "w-32 h-32 bg-zinc-700 rounded-lg flex items-center justify-center text-white font-mono text-sm border-2 border-transparent transition-all duration-300 outline-none";

  if (scenario === "structure") {
    return `<div class="w-full max-w-md px-4">
  <ol class="space-y-3">
    <li class="p-3 rounded-lg border border-zinc-700 bg-zinc-800 text-zinc-100 font-medium ${previewClass}">Item 1 (first, odd)</li>
    <li class="p-3 rounded-lg border border-zinc-700 bg-zinc-800 text-zinc-100 font-medium ${previewClass}">Item 2 (even)</li>
    <li class="p-3 rounded-lg border border-zinc-700 bg-zinc-800 text-zinc-100 font-medium ${previewClass}">Item 3 (odd)</li>
    <li class="p-3 rounded-lg border border-zinc-700 bg-zinc-800 text-zinc-100 font-medium ${previewClass}">Item 4 (last, even)</li>
  </ol>
</div>`;
  }

  if (scenario === "placeholder") {
    return `<div class="w-full max-w-md px-4">
  <input
    type="text"
    placeholder="Previewing placeholder variant"
    class="w-full px-4 py-3 rounded-lg border border-zinc-600 bg-zinc-900 text-zinc-100 outline-none transition-all duration-300 ${previewClass}"
    ${simulation.disabled ? "disabled" : ""}
  />
</div>`;
  }

  if (scenario === "focus-within") {
    return `<div class="w-full max-w-md px-4">
  <div class="rounded-xl border border-zinc-700 bg-zinc-900 p-3 transition-all duration-300 ${previewClass}">
    <label class="text-xs text-zinc-400 block mb-2">Focus a child field</label>
    <input
      type="text"
      placeholder="Tab or click here"
      class="w-full px-3 py-2 rounded-md border border-zinc-700 bg-zinc-950 text-zinc-100 outline-none"
      ${simulation.focusWithin ? "autofocus" : ""}
    />
  </div>
</div>`;
  }

  return `<div class="group">
  <button
    type="button"
    ${simulation.disabled ? "disabled" : ""}
    class="${targetBase} ${previewClass} ${simulation.disabled ? "cursor-not-allowed opacity-75" : "cursor-pointer"}"
    ${simulation.focus ? "autofocus" : ""}
  >
    Interact
  </button>
</div>`;
}

export function VariantCombinator() {
  const [selectedVariants, setSelectedVariants] = useState<string[]>([]);
  const [selectedUtility, setSelectedUtility] = useState<string>("bg-blue-500");
  const [frameWidth, setFrameWidth] = useState<number>(768);
  const [effectiveFrameWidth, setEffectiveFrameWidth] = useState<number>(768);
  const [scenarioOverride, setScenarioOverride] = useState<Scenario>("auto");
  const [simulation, setSimulation] = useState<SimState>({
    hover: false,
    focus: false,
    active: false,
    dark: false,
    groupHover: false,
    disabled: false,
    focusWithin: false,
  });
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  const toggleVariant = useCallback((variant: string) => {
    setSelectedVariants((prev) =>
      prev.includes(variant)
        ? prev.filter((v) => v !== variant)
        : [...prev, variant]
    );
  }, []);

  const combinedClass = useMemo(() => {
    const prefix = selectedVariants.join("");
    return `${prefix}${selectedUtility}`;
  }, [selectedVariants, selectedUtility]);

  const scenario = useMemo(
    () => resolveScenario(selectedVariants, scenarioOverride),
    [selectedVariants, scenarioOverride]
  );

  const previewClass = useMemo(() => {
    const activeVariants = selectedVariants.filter((variant) => !variantNeedsSimulation(variant, simulation));
    return `${activeVariants.join("")}${selectedUtility}`;
  }, [selectedVariants, selectedUtility, simulation]);

  const currentBreakpoint = useMemo(
    () => getCurrentBreakpoint(effectiveFrameWidth),
    [effectiveFrameWidth]
  );

  const compiledCSS = useMemo(() => {
    const utility = UTILITIES.find((u) => u.name === selectedUtility);
    const baseCss = utility?.css ?? getCompiledCSS(selectedUtility);
    const declarations = normalizeDeclarations(baseCss);
    const safeDeclarations =
      declarations.length > 0 ? declarations : ["/* No mapped declarations available */"];

    let selector = `.${escapeClassSelector(selectedUtility)}`;
    const mediaWrappers: string[] = [];
    const breakpoints: Record<string, number> = {
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      "2xl": 1536,
    };

    selectedVariants.forEach((variant) => {
      const clean = variant.replace(":", "");
      if (clean === "hover") selector = `${selector}:hover`;
      else if (clean === "focus") selector = `${selector}:focus`;
      else if (clean === "active") selector = `${selector}:active`;
      else if (clean === "disabled") selector = `${selector}:disabled`;
      else if (clean === "focus-within") selector = `${selector}:focus-within`;
      else if (clean === "focus-visible") selector = `${selector}:focus-visible`;
      else if (clean === "first") selector = `${selector}:first-child`;
      else if (clean === "last") selector = `${selector}:last-child`;
      else if (clean === "odd") selector = `${selector}:nth-child(odd)`;
      else if (clean === "even") selector = `${selector}:nth-child(even)`;
      else if (clean === "placeholder") selector = `${selector}::placeholder`;
      else if (clean === "group-hover") selector = `.group:hover ${selector}`;
      else if (clean === "dark") selector = `.dark ${selector}`;
      else if (breakpoints[clean]) mediaWrappers.push(`@media (min-width: ${breakpoints[clean]}px)`);
    });

    const baseRule = `${selector} {\n  ${safeDeclarations.join("\n  ")}\n}`;
    if (mediaWrappers.length === 0) return baseRule;

    return mediaWrappers.reverse().reduce((acc, media) => `${media} {\n${acc
      .split("\n")
      .map((line) => `  ${line}`)
      .join("\n")}\n}`, baseRule);
  }, [selectedVariants, selectedUtility]);

  const conditionStatus = useMemo(() => {
    return selectedVariants.map((variant) => {
      const clean = variant.replace(":", "");
      let met = false;
      let hint = "";

      if (clean === "hover") {
        met = simulation.hover;
        hint = met ? "Hover simulated" : "Enable Hover toggle";
      } else if (clean === "focus") {
        met = simulation.focus;
        hint = met ? "Focus simulated" : "Enable Focus toggle";
      } else if (clean === "active") {
        met = simulation.active;
        hint = met ? "Active simulated" : "Enable Active toggle";
      } else if (clean === "dark") {
        met = simulation.dark;
        hint = met ? "Dark mode simulated" : "Enable Dark toggle";
      } else if (clean === "group-hover") {
        met = simulation.groupHover;
        hint = met ? "Group hover simulated" : "Enable Group hover toggle";
      } else if (clean === "disabled") {
        met = simulation.disabled;
        hint = met ? "Disabled state simulated" : "Enable Disabled toggle";
      } else if (clean === "focus-within") {
        met = simulation.focusWithin || scenario === "focus-within";
        hint = met ? "Focus-within context ready" : "Use Focus within toggle";
      } else if (clean === "placeholder") {
        met = scenario === "placeholder";
        hint = met ? "Placeholder input shown" : "Switch to placeholder scenario";
      } else if (["first", "last", "odd", "even"].includes(clean)) {
        met = scenario === "structure";
        hint = met ? "List scenario shown" : "Switch to structure scenario";
      } else if (["sm", "md", "lg", "xl", "2xl"].includes(clean)) {
        const min: Record<string, number> = { sm: 640, md: 768, lg: 1024, xl: 1280, "2xl": 1536 };
        met = effectiveFrameWidth >= min[clean];
        hint = met ? `${clean} breakpoint active` : `Increase preview width to ${min[clean]}px`;
      } else {
        met = true;
        hint = "Condition applies in this scene";
      }

      return { variant, met, hint };
    });
  }, [selectedVariants, simulation, scenario, effectiveFrameWidth]);

  const interactionHint = useMemo(() => {
    if (selectedVariants.length === 0) {
      return "Select variants and utilities, then use simulation toggles and width controls to test behavior.";
    }
    const unmet = conditionStatus.filter((item) => !item.met);
    if (unmet.length === 0) {
      return "All selected variant conditions are currently met in the preview.";
    }
    return `Not active yet: ${unmet
      .slice(0, 3)
      .map((item) => `${item.variant} (${item.hint})`)
      .join(", ")}${unmet.length > 3 ? "..." : ""}`;
  }, [selectedVariants, conditionStatus]);

  const previewSrcdoc = useMemo(() => {
    const bgColor = simulation.dark ? "#09090b" : "#f4f4f5";
    const fgColor = simulation.dark ? "#e4e4e7" : "#18181b";
    const scene = buildPreviewMarkup(scenario, previewClass, simulation);
    return `<!DOCTYPE html>
<html ${simulation.dark ? 'class="dark"' : ""}>
<head>
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.2.0"><\/script>
  <style>
    body { margin:0; background:${bgColor}; color:${fgColor}; display:flex; align-items:center; justify-content:center; min-height:100vh; font-family:system-ui,sans-serif; }
    *, *::before, *::after { transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1); }
  </style>
</head>
<body>
  ${scene}
</body>
</html>`;
  }, [previewClass, simulation, scenario]);

  useEffect(() => {
    if (iframeRef.current) {
      iframeRef.current.srcdoc = previewSrcdoc;
    }
  }, [previewSrcdoc]);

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
      id="variant-combinator"
      title="Variant Combinator"
      description="Stack multiple variant prefixes with utility classes to create complex interactive states."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Controls */}
        <div className="space-y-5">
          {/* Variant pills */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Layers className="w-4 h-4 text-blue-400" />
              <h3 className="text-sm font-semibold text-foreground">Variants</h3>
              {selectedVariants.length > 0 && (
                <button
                  onClick={() => setSelectedVariants([])}
                  className="ml-auto text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  Clear all
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {VARIANTS.map((v) => {
                const isSelected = selectedVariants.includes(v.name);
                return (
                  <button
                    key={v.name}
                    onClick={() => toggleVariant(v.name)}
                    title={v.desc}
                    className={cn(
                      "px-2.5 py-1 rounded-md border font-mono text-xs transition-all duration-200 cursor-pointer",
                      "hover:scale-[1.04] active:scale-[0.97]",
                      "focus:outline-none focus:ring-2 focus:ring-blue-500/50",
                      isSelected
                        ? "bg-violet-500/20 text-violet-400 border-violet-500/40 shadow-sm shadow-violet-500/10"
                        : "bg-muted/50 text-muted-foreground border-border hover:bg-muted hover:text-foreground hover:border-violet-400/50"
                    )}
                  >
                    {v.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Utility pills */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-semibold text-foreground">Utility Class</h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {UTILITIES.map((u) => (
                <button
                  key={u.name}
                  onClick={() => setSelectedUtility(u.name)}
                  className={cn(
                    "px-2.5 py-1 rounded-md border font-mono text-xs transition-all duration-200 cursor-pointer",
                    "hover:scale-[1.04] active:scale-[0.97]",
                    "focus:outline-none focus:ring-2 focus:ring-emerald-500/50",
                    selectedUtility === u.name
                      ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40 shadow-sm shadow-emerald-500/10"
                      : "bg-muted/50 text-muted-foreground border-border hover:bg-muted hover:text-foreground hover:border-emerald-400/50"
                  )}
                >
                  {u.name}
                </button>
              ))}
            </div>
          </div>

          {/* Simulation controls */}
          <div className="rounded-xl border border-border bg-white dark:bg-zinc-950 p-4 space-y-3">
            <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
              Simulated Conditions
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: "hover", label: "Hover", icon: MousePointer2 },
                { id: "focus", label: "Focus", icon: Focus },
                { id: "active", label: "Active", icon: Hand },
                { id: "dark", label: "Dark", icon: Moon },
                { id: "groupHover", label: "Group Hover", icon: Users },
                { id: "disabled", label: "Disabled", icon: Ban },
                { id: "focusWithin", label: "Focus Within", icon: ScanSearch },
              ].map((control) => {
                const Icon = control.icon;
                const enabled = simulation[control.id as keyof SimState];
                return (
                  <button
                    key={control.id}
                    onClick={() =>
                      setSimulation((prev) => ({
                        ...prev,
                        [control.id]: !enabled,
                      }))
                    }
                    className={cn(
                      "inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-all cursor-pointer",
                      "focus:outline-none focus:ring-2 focus:ring-blue-500/50",
                      enabled
                        ? "bg-blue-500/15 border-blue-500/40 text-blue-400"
                        : "bg-muted/50 border-border text-muted-foreground hover:text-foreground hover:border-blue-400/50"
                    )}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {control.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scenario mode */}
          <div className="rounded-xl border border-border bg-white dark:bg-zinc-950 p-4">
            <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-3">
              Preview Scenario
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { value: "auto", label: "Auto" },
                { value: "default", label: "Default Target" },
                { value: "structure", label: "List Structure" },
                { value: "placeholder", label: "Input Placeholder" },
                { value: "focus-within", label: "Focus Within" },
              ].map((mode) => (
                <button
                  key={mode.value}
                  onClick={() => setScenarioOverride(mode.value as Scenario)}
                  className={cn(
                    "px-2.5 py-1 rounded-md border text-xs transition-all duration-200 cursor-pointer",
                    scenarioOverride === mode.value
                      ? "bg-violet-500/20 text-violet-400 border-violet-500/40"
                      : "bg-muted/50 text-muted-foreground border-border hover:bg-muted hover:text-foreground hover:border-violet-400/50"
                  )}
                >
                  {mode.label}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Active preview: <span className="text-foreground font-medium">{scenario}</span>
            </p>
          </div>

          {/* Combined output */}
          <div className="rounded-xl border border-border bg-white dark:bg-zinc-950 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Combined Class</span>
              <CopyButton text={combinedClass} label="Class copied!" />
            </div>
            <div className="flex flex-wrap items-center gap-1 min-h-[2rem]">
              <AnimatePresence mode="popLayout">
                {selectedVariants.map((v) => (
                  <motion.span
                    key={v}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-violet-500/20 text-violet-400 font-mono text-sm"
                  >
                    {v}
                    <button
                      onClick={() => toggleVariant(v)}
                      className="hover:text-violet-200 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </motion.span>
                ))}
              </AnimatePresence>
              <span className="font-mono text-sm text-emerald-400">{selectedUtility}</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">{interactionHint}</p>
          </div>

          {/* Condition status */}
          <div className="rounded-xl border border-border bg-white dark:bg-zinc-950 p-4">
            <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-2">
              Preview Conditions
            </div>
            {conditionStatus.length === 0 ? (
              <p className="text-xs text-muted-foreground">No variants selected.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {conditionStatus.map((item) => (
                  <span
                    key={item.variant}
                    title={item.hint}
                    className={cn(
                      "inline-flex items-center gap-1 px-2 py-1 rounded-md border text-xs font-mono",
                      item.met
                        ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
                        : "border-amber-500/40 bg-amber-500/15 text-amber-400"
                    )}
                  >
                    {item.variant}
                    <span>{item.met ? "met" : "pending"}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Preview + CSS */}
        <div className="space-y-6">
          {/* Viewport controls */}
          <div className="rounded-xl border border-border bg-white dark:bg-zinc-950 p-4 space-y-3">
            <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
              Viewport
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {BREAKPOINTS.map((bp) => {
                const Icon = bp.icon;
                const isActive = currentBreakpoint === bp.name;
                return (
                  <button
                    key={bp.name}
                    onClick={() => setFrameWidth(bp.width)}
                    className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium transition-all cursor-pointer",
                      isActive
                        ? "bg-blue-500/20 text-blue-400 border-blue-500/40"
                        : "bg-muted/50 text-muted-foreground border-border hover:bg-muted hover:text-foreground hover:border-blue-400/50"
                    )}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {bp.label}
                  </button>
                );
              })}
            </div>
            <div className="space-y-1">
              <input
                type="range"
                min={320}
                max={1536}
                step={1}
                value={frameWidth}
                onChange={(event) => setFrameWidth(Number(event.target.value))}
                className="w-full accent-blue-500"
              />
              <p className="text-xs text-muted-foreground">
                {Math.round(effectiveFrameWidth)}px - breakpoint <span className="text-blue-400 font-semibold">{currentBreakpoint}</span>
              </p>
            </div>
          </div>

          {/* Preview */}
          <div className="rounded-xl border border-border overflow-hidden bg-zinc-100 dark:bg-[#09090b]">
            <div className="flex items-center justify-between px-4 py-2 border-b border-border">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Live Preview</span>
              <span className="text-xs font-mono text-muted-foreground">
                {Math.round(effectiveFrameWidth)}px - {currentBreakpoint}
              </span>
            </div>
            <div className="py-4">
              <div
                ref={frameRef}
                className="mx-auto border border-border rounded-lg overflow-hidden bg-white/80 dark:bg-zinc-950/70"
                style={{ width: frameWidth, maxWidth: "100%" }}
              >
                <iframe
                  ref={iframeRef}
                  title="Variant Preview"
                  className="w-full border-0"
                  style={{ height: 240 }}
                  sandbox="allow-scripts"
                />
              </div>
            </div>
          </div>

          {/* CSS output */}
          <div className="rounded-xl border border-border overflow-hidden bg-white dark:bg-zinc-950">
            <div className="flex items-center justify-between px-4 py-2 border-b border-border">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Compiled CSS</span>
              <CopyButton text={compiledCSS} label="CSS copied!" />
            </div>
            <pre className="p-4 overflow-x-auto text-sm font-mono leading-relaxed text-zinc-700 dark:text-zinc-300">
              <code>{compiledCSS}</code>
            </pre>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

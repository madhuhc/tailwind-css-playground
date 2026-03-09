"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Code, RotateCcw, Plus, Minus, ArrowRight, AlignHorizontalJustifyCenter, AlignVerticalJustifyCenter, WrapText, Space } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { CopyButton } from "@/components/ui/CopyButton";
import { cn } from "@/lib/utils";

interface FlexItemConfig {
  id: number;
  grow: string;
  shrink: string;
  basis: string;
  order: string;
  selfAlign: string;
}

interface OptionGroup {
  label: string;
  options: { value: string; label: string }[];
}

const DIRECTION_OPTIONS: OptionGroup = {
  label: "Direction",
  options: [
    { value: "flex-row", label: "row" },
    { value: "flex-col", label: "col" },
    { value: "flex-row-reverse", label: "row-reverse" },
    { value: "flex-col-reverse", label: "col-reverse" },
  ],
};

const JUSTIFY_OPTIONS: OptionGroup = {
  label: "Justify Content",
  options: [
    { value: "justify-start", label: "start" },
    { value: "justify-end", label: "end" },
    { value: "justify-center", label: "center" },
    { value: "justify-between", label: "between" },
    { value: "justify-around", label: "around" },
    { value: "justify-evenly", label: "evenly" },
  ],
};

const ALIGN_OPTIONS: OptionGroup = {
  label: "Align Items",
  options: [
    { value: "items-start", label: "start" },
    { value: "items-end", label: "end" },
    { value: "items-center", label: "center" },
    { value: "items-baseline", label: "baseline" },
    { value: "items-stretch", label: "stretch" },
  ],
};

const WRAP_OPTIONS: OptionGroup = {
  label: "Flex Wrap",
  options: [
    { value: "flex-nowrap", label: "nowrap" },
    { value: "flex-wrap", label: "wrap" },
    { value: "flex-wrap-reverse", label: "wrap-rev" },
  ],
};

const GAP_OPTIONS: OptionGroup = {
  label: "Gap",
  options: [
    { value: "gap-0", label: "0" },
    { value: "gap-1", label: "1" },
    { value: "gap-2", label: "2" },
    { value: "gap-4", label: "4" },
    { value: "gap-8", label: "8" },
  ],
};

const ITEM_COLORS = [
  "bg-violet-500",
  "bg-sky-500",
  "bg-emerald-500",
  "bg-amber-500",
  "bg-rose-500",
];

const ITEM_GROW_OPTIONS = [
  { value: "", label: "default" },
  { value: "grow", label: "grow" },
  { value: "grow-0", label: "grow-0" },
];

const ITEM_SHRINK_OPTIONS = [
  { value: "", label: "default" },
  { value: "shrink", label: "shrink" },
  { value: "shrink-0", label: "shrink-0" },
];

const ITEM_BASIS_OPTIONS = [
  { value: "", label: "auto" },
  { value: "basis-0", label: "0" },
  { value: "basis-1/4", label: "1/4" },
  { value: "basis-1/3", label: "1/3" },
  { value: "basis-1/2", label: "1/2" },
  { value: "basis-full", label: "full" },
];

const ITEM_ORDER_OPTIONS = [
  { value: "", label: "none" },
  { value: "order-first", label: "first" },
  { value: "order-last", label: "last" },
  { value: "order-1", label: "1" },
  { value: "order-2", label: "2" },
  { value: "order-3", label: "3" },
];

const ITEM_SELF_OPTIONS = [
  { value: "", label: "auto" },
  { value: "self-start", label: "start" },
  { value: "self-end", label: "end" },
  { value: "self-center", label: "center" },
  { value: "self-stretch", label: "stretch" },
];

function createDefaultItem(id: number): FlexItemConfig {
  return { id, grow: "", shrink: "", basis: "", order: "", selfAlign: "" };
}

export function FlexboxBuilder() {
  const [direction, setDirection] = useState("flex-row");
  const [justify, setJustify] = useState("justify-start");
  const [align, setAlign] = useState("items-stretch");
  const [wrap, setWrap] = useState("flex-nowrap");
  const [gap, setGap] = useState("gap-4");
  const [items, setItems] = useState<FlexItemConfig[]>([
    createDefaultItem(1),
    createDefaultItem(2),
    createDefaultItem(3),
  ]);
  const [expandedItem, setExpandedItem] = useState<number | null>(null);
  const [showCode, setShowCode] = useState(false);
  const [resetPulse, setResetPulse] = useState(false);

  const containerClasses = `flex ${direction} ${justify} ${align} ${wrap} ${gap}`;

  const updateItem = (id: number, field: keyof FlexItemConfig, value: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const addItem = () => {
    if (items.length >= 5) return;
    const nextId = Math.max(...items.map((i) => i.id), 0) + 1;
    setItems((prev) => [...prev, createDefaultItem(nextId)]);
  };

  const removeItem = () => {
    if (items.length <= 1) return;
    setItems((prev) => prev.slice(0, -1));
  };

  const resetAll = () => {
    setDirection("flex-row");
    setJustify("justify-start");
    setAlign("items-stretch");
    setWrap("flex-nowrap");
    setGap("gap-4");
    setItems([createDefaultItem(1), createDefaultItem(2), createDefaultItem(3)]);
    setExpandedItem(null);
    setResetPulse(true);
    setTimeout(() => setResetPulse(false), 300);
  };

  const codeOutput = useMemo(() => {
    const itemsHtml = items
      .map((item, i) => {
        const cls = [
          ITEM_COLORS[i % ITEM_COLORS.length],
          "rounded-lg",
          "p-4",
          "text-white",
          "font-bold",
          item.grow,
          item.shrink,
          item.basis,
          item.order,
          item.selfAlign,
        ]
          .filter(Boolean)
          .join(" ");
        return `  <div class="${cls}">${i + 1}</div>`;
      })
      .join("\n");
    return `<div class="${containerClasses}">\n${itemsHtml}\n</div>`;
  }, [containerClasses, items]);

  return (
    <SectionWrapper
      id="flexbox-builder"
      title="Flexbox Builder"
      description="Visually build Flexbox layouts — tweak container and item properties, see results instantly."
    >
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Controls — 2 cols */}
        <div className="lg:col-span-2 space-y-6">
          {/* Container controls */}
          <div className="rounded-xl border border-border bg-white dark:bg-zinc-950 p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-foreground">Container</h3>
              <button
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>

            <PillGroup group={DIRECTION_OPTIONS} value={direction} onChange={setDirection} icon={<ArrowRight className="w-3 h-3" />} />
            <PillGroup group={JUSTIFY_OPTIONS} value={justify} onChange={setJustify} icon={<AlignHorizontalJustifyCenter className="w-3 h-3" />} />
            <PillGroup group={ALIGN_OPTIONS} value={align} onChange={setAlign} icon={<AlignVerticalJustifyCenter className="w-3 h-3" />} />
            <PillGroup group={WRAP_OPTIONS} value={wrap} onChange={setWrap} icon={<WrapText className="w-3 h-3" />} />
            <PillGroup group={GAP_OPTIONS} value={gap} onChange={setGap} icon={<Space className="w-3 h-3" />} />
          </div>

          {/* Item count */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Items:</span>
            <button
              onClick={removeItem}
              disabled={items.length <= 1}
              className="p-1.5 rounded-md border border-border hover:bg-muted disabled:opacity-30 transition-all"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="text-sm font-mono w-6 text-center">{items.length}</span>
            <button
              onClick={addItem}
              disabled={items.length >= 5}
              className="p-1.5 rounded-md border border-border hover:bg-muted disabled:opacity-30 transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Per-item controls */}
          <div className="space-y-2">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className={cn(
                  "rounded-lg border border-border overflow-hidden transition-all",
                  expandedItem === item.id ? "bg-white dark:bg-zinc-950" : "bg-white/50 dark:bg-zinc-950/50"
                )}
              >
                <button
                  onClick={() =>
                    setExpandedItem((prev) => (prev === item.id ? null : item.id))
                  }
                  className="w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-muted/30 transition-colors"
                >
                  <div
                    className={cn(
                      "w-4 h-4 rounded-sm shrink-0",
                      ITEM_COLORS[idx % ITEM_COLORS.length]
                    )}
                  />
                  <span className="text-xs font-medium">Item {idx + 1}</span>
                  <span className="ml-auto text-[10px] text-muted-foreground font-mono">
                    {[item.grow, item.shrink, item.basis, item.order, item.selfAlign]
                      .filter(Boolean)
                      .join(" ") || "defaults"}
                  </span>
                </button>
                {expandedItem === item.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-3 pb-3 space-y-2"
                  >
                    <MiniPillGroup label="Grow" options={ITEM_GROW_OPTIONS} value={item.grow} onChange={(v) => updateItem(item.id, "grow", v)} />
                    <MiniPillGroup label="Shrink" options={ITEM_SHRINK_OPTIONS} value={item.shrink} onChange={(v) => updateItem(item.id, "shrink", v)} />
                    <MiniPillGroup label="Basis" options={ITEM_BASIS_OPTIONS} value={item.basis} onChange={(v) => updateItem(item.id, "basis", v)} />
                    <MiniPillGroup label="Order" options={ITEM_ORDER_OPTIONS} value={item.order} onChange={(v) => updateItem(item.id, "order", v)} />
                    <MiniPillGroup label="Self" options={ITEM_SELF_OPTIONS} value={item.selfAlign} onChange={(v) => updateItem(item.id, "selfAlign", v)} />
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Preview + Code — 3 cols */}
        <div className="lg:col-span-3 space-y-6">
          {/* Live preview */}
          <div className={cn("rounded-xl border border-border bg-white dark:bg-zinc-950 overflow-hidden", resetPulse && "ring-2 ring-blue-500/50 transition-all")}>
            <div className="flex items-center justify-between px-4 py-2 border-b border-border">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Preview
              </span>
              <span className="font-mono text-[11px] text-blue-400">{containerClasses}</span>
            </div>
            <div className="p-6 min-h-[280px]">
              <motion.div
                className={cn(
                  containerClasses,
                  "min-h-[200px] rounded-lg border border-dashed border-zinc-700 p-3",
                  "transition-all duration-300"
                )}
                layout
              >
                {items.map((item, idx) => {
                  const itemClasses = [
                    item.grow,
                    item.shrink,
                    item.basis,
                    item.order,
                    item.selfAlign,
                  ]
                    .filter(Boolean)
                    .join(" ");

                  return (
                    <motion.div
                      key={item.id}
                      layout
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      className={cn(
                        ITEM_COLORS[idx % ITEM_COLORS.length],
                        "rounded-lg min-w-[48px] min-h-[48px] flex items-center justify-center",
                        "text-white font-bold text-lg px-4 py-3",
                        itemClasses
                      )}
                    >
                      {idx + 1}
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>

          {/* Code output */}
          <div className="rounded-xl border border-border bg-white dark:bg-zinc-950 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2 border-b border-border">
              <button
                onClick={() => setShowCode((s) => !s)}
                className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
              >
                <Code className="w-3.5 h-3.5" />
                HTML Output
              </button>
              <CopyButton text={codeOutput} label="HTML copied!" />
            </div>
            {showCode && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: "auto" }}
                exit={{ height: 0 }}
              >
                <pre className="p-4 overflow-x-auto text-sm font-mono leading-relaxed text-zinc-700 dark:text-zinc-300">
                  <code>{codeOutput}</code>
                </pre>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function PillGroup({
  group,
  value,
  onChange,
  icon,
}: {
  group: OptionGroup;
  value: string;
  onChange: (v: string) => void;
  icon?: React.ReactNode;
}) {
  return (
    <div>
      <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium mb-1.5 flex items-center gap-1.5">
        {icon}
        {group.label}
      </label>
      <div className="flex flex-wrap gap-1">
        {group.options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={cn(
              "px-2 py-1 rounded-md border font-mono text-[11px] transition-all cursor-pointer",
              "hover:scale-[1.04] active:scale-[0.97]",
              "focus:outline-none focus:ring-2 focus:ring-blue-500/40",
              value === opt.value
                ? "bg-blue-500/20 text-blue-400 border-blue-500/40"
                : "bg-muted/40 text-muted-foreground border-border hover:bg-muted hover:text-foreground hover:border-blue-400/50"
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function MiniPillGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] text-muted-foreground w-10 shrink-0">{label}</span>
      <div className="flex flex-wrap gap-1">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={cn(
              "px-1.5 py-0.5 rounded border font-mono text-[10px] transition-all cursor-pointer",
              "focus:outline-none focus:ring-1 focus:ring-blue-500/40",
              value === opt.value
                ? "bg-blue-500/20 text-blue-400 border-blue-500/40"
                : "bg-muted/30 text-zinc-500 border-border/50 hover:text-foreground hover:border-blue-400/40"
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

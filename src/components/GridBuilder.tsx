"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Grid3X3, Plus, Minus, Code, RotateCcw, Eye, EyeOff, Columns3, Rows3, Space, Workflow } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { CopyButton } from "@/components/ui/CopyButton";
import { cn } from "@/lib/utils";

interface GridItemConfig {
  id: number;
  colSpan: number;
  rowSpan: number;
}

const COLS_OPTIONS = [1, 2, 3, 4, 5, 6, 12];
const ROWS_OPTIONS = [1, 2, 3, 4, 5, 6];
const GAP_OPTIONS = [
  { value: "gap-0", label: "0" },
  { value: "gap-1", label: "1" },
  { value: "gap-2", label: "2" },
  { value: "gap-3", label: "3" },
  { value: "gap-4", label: "4" },
  { value: "gap-6", label: "6" },
  { value: "gap-8", label: "8" },
];
const FLOW_OPTIONS = [
  { value: "", label: "default" },
  { value: "grid-flow-row", label: "row" },
  { value: "grid-flow-col", label: "col" },
  { value: "grid-flow-dense", label: "dense" },
  { value: "grid-flow-row-dense", label: "row-dense" },
  { value: "grid-flow-col-dense", label: "col-dense" },
];

const ITEM_COLORS = [
  "bg-violet-500",
  "bg-sky-500",
  "bg-emerald-500",
  "bg-amber-500",
  "bg-rose-500",
  "bg-cyan-500",
  "bg-fuchsia-500",
  "bg-lime-500",
  "bg-orange-500",
  "bg-teal-500",
  "bg-indigo-500",
  "bg-pink-500",
];

function createItem(id: number): GridItemConfig {
  return { id, colSpan: 1, rowSpan: 1 };
}

export function GridBuilder() {
  const [cols, setCols] = useState(3);
  const [rows, setRows] = useState(3);
  const [gap, setGap] = useState("gap-4");
  const [flow, setFlow] = useState("");
  const [showLines, setShowLines] = useState(true);
  const [showCode, setShowCode] = useState(false);
  const [items, setItems] = useState<GridItemConfig[]>([
    createItem(1),
    createItem(2),
    createItem(3),
    createItem(4),
    createItem(5),
    createItem(6),
  ]);
  const [selectedItem, setSelectedItem] = useState<number | null>(null);
  const [resetPulse, setResetPulse] = useState(false);

  const containerClasses = useMemo(() => {
    return [
      "grid",
      `grid-cols-${cols}`,
      rows > 1 ? `grid-rows-${rows}` : "",
      gap,
      flow,
    ]
      .filter(Boolean)
      .join(" ");
  }, [cols, rows, gap, flow]);

  const addItem = () => {
    if (items.length >= 12) return;
    const nextId = Math.max(...items.map((i) => i.id), 0) + 1;
    setItems((prev) => [...prev, createItem(nextId)]);
  };

  const removeItem = () => {
    if (items.length <= 1) return;
    setItems((prev) => {
      const removed = prev[prev.length - 1];
      if (selectedItem === removed.id) setSelectedItem(null);
      return prev.slice(0, -1);
    });
  };

  const updateItem = (id: number, field: "colSpan" | "rowSpan", value: number) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const resetAll = () => {
    setCols(3);
    setRows(3);
    setGap("gap-4");
    setFlow("");
    setShowLines(true);
    setSelectedItem(null);
    setItems([
      createItem(1),
      createItem(2),
      createItem(3),
      createItem(4),
      createItem(5),
      createItem(6),
    ]);
    setResetPulse(true);
    setTimeout(() => setResetPulse(false), 300);
  };

  const codeOutput = useMemo(() => {
    const itemsHtml = items
      .map((item, idx) => {
        const cls = [
          ITEM_COLORS[idx % ITEM_COLORS.length],
          "rounded-lg",
          "p-4",
          "text-white",
          "font-bold",
          item.colSpan > 1 ? `col-span-${item.colSpan}` : "",
          item.rowSpan > 1 ? `row-span-${item.rowSpan}` : "",
        ]
          .filter(Boolean)
          .join(" ");
        return `  <div class="${cls}">${idx + 1}</div>`;
      })
      .join("\n");
    return `<div class="${containerClasses}">\n${itemsHtml}\n</div>`;
  }, [containerClasses, items]);

  return (
    <SectionWrapper
      id="grid-builder"
      title="Grid Builder"
      description="Build CSS Grid layouts visually — set columns, rows, gaps, and item spans."
    >
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Controls — 2 cols */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-xl border border-border bg-white dark:bg-zinc-950 p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Grid3X3 className="w-4 h-4 text-blue-400" />
                <h3 className="text-sm font-semibold text-foreground">Grid Container</h3>
              </div>
              <button
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>

            {/* Columns */}
            <ControlRow label="Columns" icon={<Columns3 className="w-3 h-3" />}>
              <div className="flex flex-wrap gap-1">
                {COLS_OPTIONS.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCols(c)}
                    className={cn(
                      "w-8 h-7 rounded border font-mono text-[11px] transition-all cursor-pointer",
                      "focus:outline-none focus:ring-1 focus:ring-blue-500/40",
                      cols === c
                        ? "bg-blue-500/20 text-blue-400 border-blue-500/40"
                        : "bg-muted/40 text-muted-foreground border-border hover:bg-muted hover:border-blue-400/50"
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </ControlRow>

            {/* Rows */}
            <ControlRow label="Rows" icon={<Rows3 className="w-3 h-3" />}>
              <div className="flex flex-wrap gap-1">
                {ROWS_OPTIONS.map((r) => (
                  <button
                    key={r}
                    onClick={() => setRows(r)}
                    className={cn(
                      "w-8 h-7 rounded border font-mono text-[11px] transition-all cursor-pointer",
                      "focus:outline-none focus:ring-1 focus:ring-blue-500/40",
                      rows === r
                        ? "bg-blue-500/20 text-blue-400 border-blue-500/40"
                        : "bg-muted/40 text-muted-foreground border-border hover:bg-muted hover:border-blue-400/50"
                    )}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </ControlRow>

            {/* Gap */}
            <ControlRow label="Gap" icon={<Space className="w-3 h-3" />}>
              <div className="flex flex-wrap gap-1">
                {GAP_OPTIONS.map((g) => (
                  <button
                    key={g.value}
                    onClick={() => setGap(g.value)}
                    className={cn(
                      "px-2 py-1 rounded border font-mono text-[11px] transition-all cursor-pointer",
                      "focus:outline-none focus:ring-1 focus:ring-blue-500/40",
                      gap === g.value
                        ? "bg-blue-500/20 text-blue-400 border-blue-500/40"
                        : "bg-muted/40 text-muted-foreground border-border hover:bg-muted hover:border-blue-400/50"
                    )}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </ControlRow>

            {/* Flow */}
            <ControlRow label="Auto Flow" icon={<Workflow className="w-3 h-3" />}>
              <div className="flex flex-wrap gap-1">
                {FLOW_OPTIONS.map((f) => (
                  <button
                    key={f.value}
                    onClick={() => setFlow(f.value)}
                    className={cn(
                      "px-2 py-1 rounded border font-mono text-[10px] transition-all cursor-pointer",
                      "focus:outline-none focus:ring-1 focus:ring-blue-500/40",
                      flow === f.value
                        ? "bg-blue-500/20 text-blue-400 border-blue-500/40"
                        : "bg-muted/40 text-muted-foreground border-border hover:bg-muted hover:border-blue-400/50"
                    )}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </ControlRow>

            {/* Grid lines toggle */}
            <button
              onClick={() => setShowLines((s) => !s)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border text-xs hover:bg-muted transition-all"
            >
              {showLines ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              Grid Lines {showLines ? "On" : "Off"}
            </button>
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
              disabled={items.length >= 12}
              className="p-1.5 rounded-md border border-border hover:bg-muted disabled:opacity-30 transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Per-item span controls */}
          <div className="rounded-xl border border-border bg-white dark:bg-zinc-950 p-4 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Item Spans
            </h4>
            {items.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item.id === selectedItem ? null : item.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedItem(item.id === selectedItem ? null : item.id);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-pressed={selectedItem === item.id}
                className={cn(
                  "flex items-center gap-3 p-2 rounded-lg border transition-all cursor-pointer",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60",
                  selectedItem === item.id
                    ? "bg-blue-500/10 border-blue-500/30"
                    : "border-border/50 hover:bg-muted/20"
                )}
              >
                <div className={cn("w-5 h-5 rounded-sm shrink-0 flex items-center justify-center text-[9px] font-bold text-white", ITEM_COLORS[idx % ITEM_COLORS.length])}>
                  {idx + 1}
                </div>
                <div className="flex items-center gap-2 flex-1">
                  <span className="text-[10px] text-muted-foreground w-7">col:</span>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5, 6].filter((n) => n <= cols).map((n) => (
                      <button
                        key={n}
                        onClick={(e) => { e.stopPropagation(); updateItem(item.id, "colSpan", n); }}
                        className={cn(
                          "w-5 h-5 rounded text-[9px] font-mono transition-all cursor-pointer",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60",
                          item.colSpan === n
                            ? "bg-blue-500/30 text-blue-400"
                            : "bg-muted/30 text-zinc-600 hover:text-foreground hover:bg-blue-500/10"
                        )}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                  <span className="text-[10px] text-muted-foreground w-7 ml-1">row:</span>
                  <div className="flex gap-0.5">
                    {[1, 2, 3].filter((n) => n <= rows).map((n) => (
                      <button
                        key={n}
                        onClick={(e) => { e.stopPropagation(); updateItem(item.id, "rowSpan", n); }}
                        className={cn(
                          "w-5 h-5 rounded text-[9px] font-mono transition-all cursor-pointer",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/60",
                          item.rowSpan === n
                            ? "bg-violet-500/30 text-violet-400"
                            : "bg-muted/30 text-zinc-600 hover:text-foreground hover:bg-violet-500/10"
                        )}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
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
            <div className="p-6 min-h-[320px]">
              <div className="relative">
                {/* Grid lines overlay */}
                {showLines && (
                  <div
                    className="absolute inset-0 pointer-events-none z-0"
                    style={{
                      display: "grid",
                      gridTemplateColumns: `repeat(${cols}, 1fr)`,
                      gridTemplateRows: `repeat(${rows}, minmax(60px, 1fr))`,
                    }}
                  >
                    {Array.from({ length: cols * rows }).map((_, i) => (
                      <div
                        key={i}
                        className="border border-dashed border-zinc-800/60 rounded"
                      />
                    ))}
                  </div>
                )}

                {/* Actual grid */}
                <div
                  className={cn(containerClasses, "relative z-10")}
                  style={{
                    gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                    gridTemplateRows: rows > 1 ? `repeat(${rows}, minmax(60px, 1fr))` : undefined,
                  }}
                >
                  {items.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      layout
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      onClick={() =>
                        setSelectedItem(item.id === selectedItem ? null : item.id)
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedItem(item.id === selectedItem ? null : item.id);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-pressed={selectedItem === item.id}
                      className={cn(
                        ITEM_COLORS[idx % ITEM_COLORS.length],
                        "rounded-lg flex items-center justify-center",
                        "text-white font-bold text-lg cursor-pointer",
                        "min-h-[60px] transition-all",
                        "hover:brightness-110 active:scale-[0.97]",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-zinc-950",
                        selectedItem === item.id && "ring-2 ring-white ring-offset-2 ring-offset-white dark:ring-offset-zinc-950"
                      )}
                      style={{
                        gridColumn: item.colSpan > 1 ? `span ${item.colSpan}` : undefined,
                        gridRow: item.rowSpan > 1 ? `span ${item.rowSpan}` : undefined,
                      }}
                    >
                      <div className="text-center">
                        <div>{idx + 1}</div>
                        {(item.colSpan > 1 || item.rowSpan > 1) && (
                          <div className="text-[9px] opacity-70 font-normal mt-0.5">
                            {item.colSpan > 1 && `col-span-${item.colSpan}`}
                            {item.colSpan > 1 && item.rowSpan > 1 && " "}
                            {item.rowSpan > 1 && `row-span-${item.rowSpan}`}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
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

function ControlRow({ label, children, icon }: { label: string; children: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <div>
      <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium mb-1.5 flex items-center gap-1.5">
        {icon}
        {label}
      </label>
      {children}
    </div>
  );
}

"use client";

import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Sun, Moon, Check, Copy, X, Sparkles } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { useClipboard } from "@/hooks/useClipboard";
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/utils";
import { colorPalette, type ColorFamily, type ColorShade } from "@/data/color-palette";

interface SelectedSwatch {
  family: ColorFamily;
  shade: ColorShade;
}

function SwatchButton({
  shade,
  isSelected,
  onClick,
}: {
  shade: ColorShade;
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full aspect-square rounded-md transition-all duration-200 relative group cursor-pointer",
        "hover:scale-110 hover:z-10 hover:shadow-lg hover:ring-2 hover:ring-white/40 active:scale-95",
        "focus:outline-none focus:ring-2 focus:ring-white/50 focus:z-10",
        isSelected && "ring-2 ring-white scale-110 z-10 shadow-xl"
      )}
      style={{ backgroundColor: shade.hex }}
      title={`${shade.className} — ${shade.hex}`}
    >
      <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <span
          className="text-[9px] font-bold px-1 rounded"
          style={{
            color: shade.shade >= 500 ? "#fff" : "#000",
            textShadow: shade.shade >= 500 ? "0 1px 2px rgba(0,0,0,0.3)" : "none",
          }}
        >
          {shade.shade}
        </span>
      </span>
    </button>
  );
}

export function ColorExplorer() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selected, setSelected] = useState<SelectedSwatch | null>(null);
  const [darkPreview, setDarkPreview] = useState(true);
  const { copy } = useClipboard();
  const { toast } = useToast();

  const filteredFamilies = useMemo(() => {
    if (!searchQuery.trim()) return colorPalette;
    const q = searchQuery.toLowerCase();
    return colorPalette.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.id.toLowerCase().includes(q) ||
        f.shades.some((s) => s.hex.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const handleCopy = useCallback(
    async (value: string, label: string) => {
      const ok = await copy(value);
      if (ok) toast(`${label} copied!`);
    },
    [copy, toast]
  );

  const handleSwatchClick = useCallback(
    (family: ColorFamily, shade: ColorShade) => {
      if (
        selected?.family.id === family.id &&
        selected?.shade.shade === shade.shade
      ) {
        setSelected(null);
      } else {
        setSelected({ family, shade });
      }
    },
    [selected]
  );

  return (
    <SectionWrapper
      id="color-explorer"
      title="Color Palette Explorer"
      description="Explore all Tailwind CSS v4.2 colors — click any swatch to inspect and copy values."
      badge="v4.2"
    >
      <div className="space-y-6">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search colors (e.g. blue, #3b82f6)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={cn(
                "w-full pl-9 pr-4 py-2 rounded-lg border border-border bg-muted/50",
                "text-sm text-foreground placeholder:text-muted-foreground",
                "focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50",
                "transition-all"
              )}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            onClick={() => setDarkPreview((d) => !d)}
            className={cn(
              "inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm font-medium cursor-pointer",
              "transition-all hover:bg-muted hover:border-blue-400/40 active:scale-[0.97]",
              "focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            )}
          >
            {darkPreview ? (
              <>
                <Moon className="w-4 h-4" /> Dark Background
              </>
            ) : (
              <>
                <Sun className="w-4 h-4" /> Light Background
              </>
            )}
          </button>
        </div>

        {/* Color Grid */}
        <div
          tabIndex={0}
          onKeyDown={(e) => {
            if (!selected) return;
            const familyIndex = filteredFamilies.findIndex(
              (f) => f.id === selected.family.id
            );
            const shadeIndex = selected.family.shades.findIndex(
              (s) => s.shade === selected.shade.shade
            );
            if (familyIndex < 0 || shadeIndex < 0) return;
            const family = filteredFamilies[familyIndex];
            const shades = family.shades;
            if (e.key === "ArrowRight" && shadeIndex < shades.length - 1) {
              e.preventDefault();
              setSelected({ family, shade: shades[shadeIndex + 1] });
            } else if (e.key === "ArrowLeft" && shadeIndex > 0) {
              e.preventDefault();
              setSelected({ family, shade: shades[shadeIndex - 1] });
            } else if (
              e.key === "ArrowDown" &&
              familyIndex < filteredFamilies.length - 1
            ) {
              e.preventDefault();
              const nextFamily = filteredFamilies[familyIndex + 1];
              const nextShade =
                nextFamily.shades[shadeIndex] ?? nextFamily.shades[0];
              setSelected({ family: nextFamily, shade: nextShade });
            } else if (e.key === "ArrowUp" && familyIndex > 0) {
              e.preventDefault();
              const prevFamily = filteredFamilies[familyIndex - 1];
              const prevShade =
                prevFamily.shades[shadeIndex] ?? prevFamily.shades[0];
              setSelected({ family: prevFamily, shade: prevShade });
            }
          }}
          className={cn(
            "rounded-xl border border-border p-4 md:p-6 transition-colors duration-300 overflow-x-auto outline-none focus:ring-2 focus:ring-blue-500/50 focus:ring-offset-2 focus:ring-offset-background",
            darkPreview ? "bg-zinc-950" : "bg-white"
          )}
        >
          {filteredFamilies.length === 0 ? (
            <p className="text-center text-muted-foreground py-8 text-sm">
              No colors match &ldquo;{searchQuery}&rdquo;
            </p>
          ) : (
            <div className="space-y-3 min-w-[600px]">
              {filteredFamilies.map((family) => (
                <div key={family.id} className="flex items-center gap-3">
                  <div className="w-20 shrink-0 flex items-center gap-1.5">
                    <span
                      className={cn(
                        "text-xs font-semibold capitalize",
                        darkPreview ? "text-zinc-400" : "text-zinc-600"
                      )}
                    >
                      {family.name}
                    </span>
                    {family.isNew && (
                      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                        <Sparkles className="w-2.5 h-2.5" />
                        NEW
                      </span>
                    )}
                  </div>
                  <div className="flex-1 grid grid-cols-11 gap-1.5">
                    {family.shades.map((shade) => (
                      <SwatchButton
                        key={shade.shade}
                        shade={shade}
                        isSelected={
                          selected?.family.id === family.id &&
                          selected?.shade.shade === shade.shade
                        }
                        onClick={() => handleSwatchClick(family, shade)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Selected swatch detail panel */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <div className="rounded-xl border border-border bg-white dark:bg-zinc-950 p-5">
                <div className="flex items-start gap-5">
                  {/* Large swatch preview - left of text details */}
                  <div
                    className="w-20 h-20 rounded-xl shadow-lg border border-border shrink-0"
                    style={{ backgroundColor: selected.shade.hex }}
                  />

                  {/* Info */}
                  <div className="flex-1 space-y-3 min-w-0">
                    <div className="flex items-center gap-2 mb-3">
                      <h4 className="text-lg font-semibold">
                        {selected.family.name} {selected.shade.shade}
                      </h4>
                      <button
                        onClick={() => setSelected(null)}
                        className="ml-auto text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <CopyableValue
                        label="Class Name"
                        value={selected.shade.className}
                        onCopy={() =>
                          handleCopy(selected.shade.className, "Class name")
                        }
                      />
                      <CopyableValue
                        label="CSS Variable"
                        value={selected.shade.cssVariable}
                        onCopy={() =>
                          handleCopy(selected.shade.cssVariable, "CSS variable")
                        }
                      />
                      <CopyableValue
                        label="Hex Value"
                        value={selected.shade.hex}
                        onCopy={() =>
                          handleCopy(selected.shade.hex, "Hex value")
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SectionWrapper>
  );
}

function CopyableValue({
  label,
  value,
  onCopy,
}: {
  label: string;
  value: string;
  onCopy: () => void;
}) {
  const [justCopied, setJustCopied] = useState(false);

  const handleClick = () => {
    onCopy();
    setJustCopied(true);
    setTimeout(() => setJustCopied(false), 1500);
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        "group flex flex-col items-start gap-1 p-3 rounded-lg border border-border bg-muted/30 cursor-pointer",
        "hover:bg-muted/60 hover:border-blue-400/40 transition-all text-left w-full",
        "focus:outline-none focus:ring-2 focus:ring-blue-500/50"
      )}
    >
      <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
        {label}
      </span>
      <span className="font-mono text-sm text-foreground flex items-center gap-2 w-full">
        <span className="truncate flex-1">{value}</span>
        {justCopied ? (
          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
        ) : (
          <Copy className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
        )}
      </span>
    </button>
  );
}

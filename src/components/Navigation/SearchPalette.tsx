"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { categories, specialSections, type Category } from "@/data/categories";
import { utilityCategories } from "@/data/utility-classes";
import { cn } from "@/lib/utils";

interface SearchPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

type SearchResult = {
  id: string;
  name: string;
  type: "category" | "special" | "utility";
  sectionId: string;
  meta?: string;
};

function matchesQuery(item: Category, query: string): boolean {
  if (!query.trim()) return true;
  const q = query.toLowerCase().trim();
  return (
    item.name.toLowerCase().includes(q) ||
    item.description.toLowerCase().includes(q)
  );
}

export function SearchPalette({ isOpen, onClose }: SearchPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const results: SearchResult[] = useMemo(() => {
    const filteredCategories = categories.filter((c) => matchesQuery(c, query));
    const filteredSpecials = specialSections.filter((s) => matchesQuery(s, query));
    const utilityResults: SearchResult[] = utilityCategories.flatMap((category) =>
      category.subcategories.flatMap((subcategory) =>
        subcategory.classes
          .filter((cls) => {
            const q = query.toLowerCase().trim();
            if (!q) return false;
            return (
              cls.name.toLowerCase().includes(q) ||
              cls.css.toLowerCase().includes(q) ||
              subcategory.name.toLowerCase().includes(q) ||
              category.id.toLowerCase().includes(q)
            );
          })
          .slice(0, 20)
          .map((cls) => ({
            id: `${category.id}:${cls.name}`,
            sectionId: category.id,
            name: cls.name,
            type: "utility" as const,
            meta: `${category.id} / ${subcategory.name}`,
          }))
      )
    );

    return [
      ...filteredCategories.map((c) => ({
        id: c.id,
        sectionId: c.id,
        name: c.name,
        type: "category" as const,
      })),
      ...filteredSpecials.map((s) => ({
        id: s.id,
        sectionId: s.id,
        name: s.name,
        type: "special" as const,
      })),
      ...utilityResults,
    ] as SearchResult[];
  }, [query]);
  const safeSelectedIndex = Math.min(selectedIndex, Math.max(0, results.length - 1));

  const selectResult = useCallback(
    (result: SearchResult) => {
      const el = document.getElementById(result.sectionId);
      if (el) el.scrollIntoView({ behavior: "smooth" });
      setQuery("");
      setSelectedIndex(0);
      onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(i + 1, results.length - 1));
        return;
      }

      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(i - 1, 0));
        return;
      }

      if (e.key === "Enter" && results[safeSelectedIndex]) {
        e.preventDefault();
        selectResult(results[safeSelectedIndex]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, results, safeSelectedIndex, selectResult]);

  useEffect(() => {
    const selectedEl = listRef.current?.querySelector(
      `[data-index="${safeSelectedIndex}"]`
    );
    selectedEl?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [safeSelectedIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 bg-black/50 z-70"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed left-1/2 top-[20%] -translate-x-1/2 z-71 w-full max-w-xl mx-4 rounded-xl border border-border bg-background shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-2 border-b border-border">
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search categories, utilities..."
                className="w-full px-3 py-2.5 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none text-sm"
                autoComplete="off"
              />
            </div>
            <div
              ref={listRef}
              className="max-h-[min(60vh,400px)] overflow-y-auto p-2"
            >
              {results.length === 0 ? (
                <div className="py-8 text-center text-sm text-muted-foreground">
                  No results found
                </div>
              ) : (
                <div className="flex flex-col gap-0.5">
                  {results.map((result, index) => (
                    <button
                      key={`${result.type}-${result.id}`}
                      data-index={index}
                      onClick={() => selectResult(result)}
                      className={cn(
                        "flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-sm transition-colors",
                        safeSelectedIndex === index
                          ? result.type === "category"
                            ? "bg-blue-500/10 text-blue-400"
                            : result.type === "special"
                              ? "bg-violet-500/10 text-violet-400"
                              : "bg-emerald-500/10 text-emerald-400"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      <div className="min-w-0">
                        <div className="truncate">{result.name}</div>
                        {result.meta && (
                          <div className="truncate text-[10px] text-muted-foreground">{result.meta}</div>
                        )}
                      </div>
                      <span className="ml-auto text-[10px] text-muted-foreground shrink-0">
                        {result.type === "category"
                          ? "Learn"
                          : result.type === "special"
                            ? "Tool"
                            : "Utility"}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

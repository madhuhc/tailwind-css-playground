"use client";

import { useMemo, useState } from "react";
import { Search, Filter, Printer } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { CopyButton } from "@/components/ui/CopyButton";
import { utilityCategories } from "@/data/utility-classes";
import { cn } from "@/lib/utils";
import { useClipboard } from "@/hooks/useClipboard";
import { useToast } from "@/components/ui/Toast";

function highlightMatch(text: string, query: string): React.ReactNode {
  if (!query) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-amber-300/30 dark:bg-amber-500/20 text-inherit rounded px-0.5">{text.slice(idx, idx + query.length)}</mark>
      {text.slice(idx + query.length)}
    </>
  );
}

const ROWS_PER_PAGE = 100;

interface FlattenedClass {
  className: string;
  css: string;
  category: string;
  subcategory: string;
  isNew?: boolean;
}

function flattenUtilityCategories(): FlattenedClass[] {
  const result: FlattenedClass[] = [];
  for (const category of utilityCategories) {
    const categoryLabel = category.id.charAt(0).toUpperCase() + category.id.slice(1);
    for (const subcategory of category.subcategories) {
      for (const cls of subcategory.classes) {
        result.push({
          className: cls.name,
          css: cls.css,
          category: categoryLabel,
          subcategory: subcategory.name,
          isNew: cls.isNew,
        });
      }
    }
  }
  return result;
}

const allClasses = flattenUtilityCategories();
const categories = utilityCategories.map((c) => ({
  id: c.id,
  label: c.id.charAt(0).toUpperCase() + c.id.slice(1),
}));

export function CheatSheet() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(ROWS_PER_PAGE);
  const [isPrintMode, setIsPrintMode] = useState(false);
  const { copy } = useClipboard();
  const { toast } = useToast();

  const filteredClasses = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return allClasses.filter((item) => {
      const matchesSearch =
        !query ||
        item.className.toLowerCase().includes(query) ||
        item.css.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.subcategory.toLowerCase().includes(query);
      const matchesCategory =
        !selectedCategory || item.category.toLowerCase() === selectedCategory.toLowerCase();
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const visibleClasses = filteredClasses.slice(0, visibleCount);
  const hasMore = visibleCount < filteredClasses.length;
  const totalCount = filteredClasses.length;
  const displayClasses = isPrintMode ? filteredClasses : visibleClasses;

  const loadMore = () => {
    setVisibleCount((prev) => Math.min(prev + ROWS_PER_PAGE, filteredClasses.length));
  };

  const handlePrint = () => {
    setIsPrintMode(true);
    setTimeout(() => {
      window.print();
      setIsPrintMode(false);
    }, 100);
  };

  return (
    <SectionWrapper
      id="cheat-sheet"
      title="Cheat Sheet"
      description="Quick reference for every Tailwind CSS v4.2 utility class"
    >
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #cheat-sheet-print-area,
          #cheat-sheet-print-area * { visibility: visible; }
          #cheat-sheet-print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            padding: 0;
          }
          .print-hide { display: none !important; }
          .print-table { width: 100%; }
          .print-table th, .print-table td { padding: 0.5rem; border: 1px solid #e5e7eb; }
          .print-table th { background: #f3f4f6; font-weight: 600; }
        }
      `}</style>

      <div id="cheat-sheet-print-area" className={cn(isPrintMode && "print-mode")}>
        {/* Filters - hidden when printing */}
        <div className="print-hide sticky top-0 z-10 bg-background pb-4 space-y-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by class name or CSS property..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(ROWS_PER_PAGE);
                }}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-zinc-100 dark:bg-white/5 border border-border focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors"
              />
            </div>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-100 dark:bg-white/5 border border-border hover:bg-zinc-200 dark:hover:bg-white/10 hover:border-blue-400/40 transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Print
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground shrink-0" />
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  setSelectedCategory(null);
                  setVisibleCount(ROWS_PER_PAGE);
                }}
                className={cn(
                  "px-3 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer",
                  !selectedCategory
                    ? "bg-accent text-accent-foreground"
                    : "bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200 dark:hover:bg-white/10 hover:ring-1 hover:ring-blue-400/40"
                )}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setVisibleCount(ROWS_PER_PAGE);
                  }}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer",
                    selectedCategory === cat.id
                      ? "bg-accent text-accent-foreground"
                      : "bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200 dark:hover:bg-white/10 hover:ring-1 hover:ring-blue-400/40"
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

            <p className="text-sm text-muted-foreground">
            Showing {displayClasses.length} of {totalCount} classes
          </p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[600px] print-table">
            <thead className="sticky top-0 z-10 bg-zinc-50 dark:bg-zinc-900/95 backdrop-blur print:bg-gray-100">
              <tr>
                <th className="text-left py-3 px-4 font-semibold">Class Name</th>
                <th className="text-left py-3 px-4 font-semibold">CSS Property/Value</th>
                <th className="text-left py-3 px-4 font-semibold print-hide">Category</th>
                <th className="w-10 py-3 px-2 print-hide" aria-label="Copy" />
              </tr>
            </thead>
            <tbody>
              {displayClasses.map((item, index) => (
                <tr
                  key={`${item.className}-${item.category}-${item.subcategory}`}
                  onClick={() => { copy(item.className); toast("Class copied!"); }}
                  className={cn(
                    "border-t border-border/50 transition-colors cursor-pointer",
                    index % 2 === 1 ? "bg-zinc-50 dark:bg-white/2" : "bg-transparent",
                    "hover:bg-zinc-100 dark:hover:bg-white/5"
                  )}
                >
                  <td className="py-2.5 px-4">
                    <div className="flex items-center gap-2">
                      <code className="text-sm font-mono text-foreground">{highlightMatch(item.className, searchQuery)}</code>
                      {item.isNew && (
                        <span className="px-1.5 py-0.5 text-[10px] font-semibold rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          NEW
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-2.5 px-4">
                    <code className="text-sm font-mono text-muted-foreground break-all">
                      {highlightMatch(item.css, searchQuery)}
                    </code>
                  </td>
                  <td className="py-2.5 px-4 text-sm text-muted-foreground print-hide">
                    {item.category} / {item.subcategory}
                  </td>
                  <td className="py-2.5 px-2 print-hide" onClick={(e) => e.stopPropagation()}>
                    <CopyButton text={item.className} label="Class copied!" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Load More - hidden when printing */}
        {hasMore && (
          <div className="print-hide mt-4 flex justify-center">
            <button
              onClick={loadMore}
              className="px-6 py-2.5 rounded-lg bg-zinc-100 dark:bg-white/5 border border-border hover:bg-zinc-200 dark:hover:bg-white/10 hover:border-blue-400/40 transition-all cursor-pointer font-medium"
            >
              Load More ({filteredClasses.length - visibleCount} remaining)
            </button>
          </div>
        )}
      </div>
    </SectionWrapper>
  );
}

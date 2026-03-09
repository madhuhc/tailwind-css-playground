"use client";

import { X, Search, Menu } from "lucide-react";
import { categories, specialSections } from "@/data/categories";
import { utilityCategories } from "@/data/utility-classes";
import { DarkModeToggle } from "@/components/ui/DarkModeToggle";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onMenuToggle: () => void;
  onSearchOpen: () => void;
  activeId: string;
}

export function Sidebar({
  isOpen,
  onClose,
  onMenuToggle,
  onSearchOpen,
  activeId,
}: SidebarProps) {
  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    onClose();
  };

  const activeCategoryIndex = categories.findIndex((c) => c.id === activeId);
  const activeSpecialIndex = specialSections.findIndex((s) => s.id === activeId);

  const getClassCount = (categoryId: string) => {
    const uc = utilityCategories.find((u) => u.id === categoryId);
    return uc
      ? uc.subcategories.reduce((acc, sub) => acc + sub.classes.length, 0)
      : 0;
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Mobile floating menu button */}
      <button
        onClick={onMenuToggle}
        className="fixed top-4 left-4 z-50 md:hidden p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white shadow-lg shadow-black/20 cursor-pointer hover:bg-zinc-800 transition-colors"
        aria-label="Toggle menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      <aside
        className={cn(
          "fixed top-[3px] bottom-0 left-0 z-40 w-60 border-r border-border bg-background overflow-y-auto transition-transform duration-300",
          "md:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-4">
          {/* Sidebar header: logo + controls */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => handleClick("hero")}
              className="flex items-center gap-1.5 cursor-pointer"
            >
              <span className="text-base font-bold bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">
                Tailwind Playground
              </span>
            </button>
            <div className="flex items-center gap-1">
              <button
                onClick={onClose}
                className="p-1 rounded hover:bg-muted md:hidden cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Search + Dark mode row */}
          <div className="flex items-center gap-2 mb-6">
            <button
              onClick={onSearchOpen}
              className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg border border-border text-xs text-muted-foreground hover:bg-muted hover:border-blue-400/40 transition-all cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search...</span>
              <kbd className="ml-auto text-[10px] font-mono px-1 py-0.5 rounded border border-border bg-muted">
                ⌘K
              </kbd>
            </button>
            <DarkModeToggle />
          </div>

          {/* Learn section */}
          <div className="mb-6">
            <h3 className="sticky top-0 z-10 bg-background py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-2">
              Learn
            </h3>
            <nav className="flex flex-col gap-0.5">
              {categories.map((cat, index) => {
                const Icon = cat.icon;
                const classCount = getClassCount(cat.id);
                const dotState =
                  activeCategoryIndex === -1
                    ? "muted"
                    : index < activeCategoryIndex
                      ? "past"
                      : index === activeCategoryIndex
                        ? "active"
                        : "muted";
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleClick(cat.id)}
                    className={cn(
                      "flex items-center gap-2.5 px-2 py-1.5 rounded-md text-sm transition-all text-left w-full cursor-pointer",
                      activeId === cat.id
                        ? "bg-blue-500/10 text-blue-400 border-l-2 border-blue-400 accent-glow"
                        : "text-muted-foreground border-l-2 border-transparent hover:bg-muted hover:text-foreground hover:border-blue-400/40"
                    )}
                  >
                    <span
                      className={cn(
                        "w-1.5 h-1.5 shrink-0 rounded-full",
                        dotState === "past" && "bg-emerald-400",
                        dotState === "active" && "bg-blue-400 animate-pulse",
                        dotState === "muted" && "bg-muted-foreground/30"
                      )}
                    />
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{cat.name}</span>
                    {cat.badge ? (
                      <span className="ml-auto px-1.5 py-0.5 text-[9px] font-bold rounded bg-blue-500/20 text-blue-400">
                        {cat.badge}
                      </span>
                    ) : (
                      classCount > 0 && (
                        <span className="ml-auto text-[10px] text-muted-foreground/60 font-mono">
                          {classCount}
                        </span>
                      )
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Interactive Tools section */}
          <div className="mb-6">
            <h3 className="sticky top-0 z-10 bg-background py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-2">
              Interactive Tools
            </h3>
            <nav className="flex flex-col gap-0.5">
              {specialSections.map((section, index) => {
                const Icon = section.icon;
                const dotState =
                  activeSpecialIndex === -1
                    ? "muted"
                    : index < activeSpecialIndex
                      ? "past"
                      : index === activeSpecialIndex
                        ? "active"
                        : "muted";
                return (
                  <button
                    key={section.id}
                    onClick={() => handleClick(section.id)}
                    className={cn(
                      "flex items-center gap-2.5 px-2 py-1.5 rounded-md text-sm transition-all text-left w-full cursor-pointer",
                      activeId === section.id
                        ? "bg-violet-500/10 text-violet-400 border-l-2 border-violet-400 accent-glow-violet"
                        : "text-muted-foreground border-l-2 border-transparent hover:bg-muted hover:text-foreground hover:border-violet-400/40"
                    )}
                  >
                    <span
                      className={cn(
                        "w-1.5 h-1.5 shrink-0 rounded-full",
                        dotState === "past" && "bg-emerald-400",
                        dotState === "active" && "bg-violet-400 animate-pulse",
                        dotState === "muted" && "bg-muted-foreground/30"
                      )}
                    />
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{section.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </aside>
    </>
  );
}

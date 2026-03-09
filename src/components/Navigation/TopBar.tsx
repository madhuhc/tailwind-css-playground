"use client";

import { Search, Menu } from "lucide-react";
import { DarkModeToggle } from "@/components/ui/DarkModeToggle";

interface TopBarProps {
  onSearchOpen: () => void;
  onMenuToggle: () => void;
}

export function TopBar({ onSearchOpen, onMenuToggle }: TopBarProps) {
  return (
    <header className="fixed top-[3px] left-0 right-0 z-50 bg-white dark:bg-zinc-950 border-b border-border">
      <div className="flex items-center justify-between h-14 px-4 md:px-6">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuToggle}
            className="p-2 rounded-lg hover:bg-muted md:hidden"
            aria-label="Toggle menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <a href="#hero" className="flex items-center gap-2">
            <span className="text-lg font-bold bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">
              Tailwind Playground
            </span>
            <span className="hidden sm:inline-flex px-2 py-0.5 text-[10px] font-semibold rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
              v4.2
            </span>
          </a>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onSearchOpen}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border text-sm text-muted-foreground hover:bg-muted transition-colors"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono rounded border border-border bg-muted">
              ⌘K
            </kbd>
          </button>
          <DarkModeToggle />
        </div>
      </div>
    </header>
  );
}

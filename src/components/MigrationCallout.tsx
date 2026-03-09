"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ArrowRight } from "lucide-react";
import { useClipboard } from "@/hooks/useClipboard";
import { useToast } from "@/components/ui/Toast";
import type { MigrationChange } from "@/data/migration-changes";

interface MigrationCalloutProps {
  changes: MigrationChange[];
}

export function MigrationCallout({ changes }: MigrationCalloutProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { copy } = useClipboard();
  const { toast } = useToast();

  if (changes.length === 0) return null;

  return (
    <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 overflow-hidden">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex items-center gap-3 px-4 py-3 text-left transition-all cursor-pointer hover:bg-amber-500/10"
      >
        <div className="w-1 h-8 rounded-full bg-amber-500 shrink-0" />

        <motion.div
          animate={{ rotate: isOpen ? 90 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronRight className="w-4 h-4 text-amber-500" />
        </motion.div>

        <span className="text-sm font-medium text-amber-200">
          v3 → v4.2 Changes
        </span>

        <span className="ml-auto inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-bold">
          {changes.length}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-2 border-t border-amber-500/20 pt-3">
              {changes.map((change, i) => (
                <div
                  key={i}
                  className="flex flex-col gap-1 p-2.5 rounded-lg bg-background/50"
                >
                  <div className="flex items-center gap-2 flex-wrap">
                    <code className="text-xs font-mono px-1.5 py-0.5 rounded bg-red-500/15 text-red-400 line-through">
                      {change.old}
                    </code>

                    <ArrowRight className="w-3 h-3 text-muted-foreground shrink-0" />

                    <code
                      onClick={() => { copy(change.new); toast("Copied!"); }}
                      className="text-xs font-mono px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 cursor-pointer hover:ring-1 hover:ring-emerald-500/40 transition-all"
                    >
                      {change.new}
                    </code>
                  </div>

                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    {change.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

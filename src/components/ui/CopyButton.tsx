"use client";

import { Copy, Check } from "lucide-react";
import { useClipboard } from "@/hooks/useClipboard";
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/utils";

interface CopyButtonProps {
  text: string;
  className?: string;
  label?: string;
}

export function CopyButton({ text, className, label = "Copied!" }: CopyButtonProps) {
  const { copied, copy } = useClipboard();
  const { toast } = useToast();

  const handleCopy = async () => {
    const ok = await copy(text);
    if (ok) toast(label);
  };

  return (
    <button
      onClick={handleCopy}
      className={cn(
        "p-1.5 rounded-md transition-all cursor-pointer hover:bg-white/10 hover:border-blue-400/40 focus:outline-none focus:ring-2 focus:ring-accent",
        className
      )}
      aria-label="Copy to clipboard"
    >
      {copied ? (
        <Check className="w-4 h-4 text-emerald-400" />
      ) : (
        <Copy className="w-4 h-4 text-muted-foreground" />
      )}
    </button>
  );
}

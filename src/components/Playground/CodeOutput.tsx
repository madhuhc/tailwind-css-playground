"use client";

import { useState, useMemo } from "react";
import { useClipboard } from "@/hooks/useClipboard";
import { useToast } from "@/components/ui/Toast";
import { Copy, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface CodeOutputProps {
  html: string;
  css: string;
}

type Tab = "html" | "css";

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function wrap(text: string, color: string): string {
  return `<span style="color:${color}">${text}</span>`;
}

function highlightHtml(code: string): string {
  const parts: string[] = [];
  let i = 0;

  while (i < code.length) {
    if (code[i] === "<") {
      const closeIdx = code.indexOf(">", i);
      if (closeIdx === -1) {
        parts.push(escapeHtml(code.slice(i)));
        break;
      }

      const tag = code.slice(i, closeIdx + 1);
      parts.push(highlightTag(tag));
      i = closeIdx + 1;
    } else {
      const nextTag = code.indexOf("<", i);
      const text = nextTag === -1 ? code.slice(i) : code.slice(i, nextTag);
      parts.push(escapeHtml(text));
      i = nextTag === -1 ? code.length : nextTag;
    }
  }

  return parts.join("");
}

function highlightTag(tag: string): string {
  const isClosing = tag.startsWith("</");
  const isSelfClosing = tag.endsWith("/>");

  const inner = tag
    .slice(isClosing ? 2 : 1, isSelfClosing ? -2 : -1)
    .trim();

  const spaceIdx = inner.indexOf(" ");
  const tagName = spaceIdx === -1 ? inner : inner.slice(0, spaceIdx);
  const attrsStr = spaceIdx === -1 ? "" : inner.slice(spaceIdx);

  const parts: string[] = [];
  parts.push(wrap("&lt;" + (isClosing ? "/" : ""), "#a1a1aa"));
  parts.push(wrap(escapeHtml(tagName), "#7dd3fc"));

  if (attrsStr) {
    const trimmed = attrsStr.trimStart();
    const attrRegex = /([\w-]+)\s*=\s*"([^"]*)"/g;
    let lastIdx = 0;
    let match;

    while ((match = attrRegex.exec(trimmed)) !== null) {
      if (match.index > lastIdx) {
        parts.push(escapeHtml(trimmed.slice(lastIdx, match.index)));
      }
      parts.push(" ");
      parts.push(wrap(escapeHtml(match[1]), "#86efac"));
      parts.push(wrap("=", "#a1a1aa"));
      parts.push(wrap(`"${escapeHtml(match[2])}"`, "#fbbf24"));
      lastIdx = match.index + match[0].length;
    }

    if (lastIdx < trimmed.length) {
      parts.push(escapeHtml(trimmed.slice(lastIdx)));
    }
  }

  parts.push(wrap((isSelfClosing ? "/" : "") + "&gt;", "#a1a1aa"));
  return parts.join("");
}

function highlightCss(code: string): string {
  return code
    .split("\n")
    .map((line) => {
      const colonIdx = line.indexOf(":");
      if (colonIdx === -1) return escapeHtml(line);

      const prop = line.slice(0, colonIdx);
      const rest = line.slice(colonIdx + 1);
      const semiIdx = rest.lastIndexOf(";");

      const value = semiIdx === -1 ? rest : rest.slice(0, semiIdx);
      const semi = semiIdx === -1 ? "" : ";";

      return (
        wrap(escapeHtml(prop), "#7dd3fc") +
        wrap(":", "#a1a1aa") +
        wrap(escapeHtml(value), "#fbbf24") +
        (semi ? wrap(";", "#a1a1aa") : "")
      );
    })
    .join("\n");
}

export function CodeOutput({ html, css }: CodeOutputProps) {
  const [tab, setTab] = useState<Tab>("html");
  const { copied, copy } = useClipboard();
  const { toast } = useToast();

  const content = tab === "html" ? html : css;

  const highlighted = useMemo(
    () => (tab === "html" ? highlightHtml(html) : highlightCss(css)),
    [tab, html, css]
  );

  const lines = highlighted.split("\n");

  return (
    <div className="rounded-xl border border-border overflow-hidden bg-white dark:bg-zinc-950">
      <div className="flex items-center justify-between border-b border-border px-1">
        <div className="flex">
          {(["html", "css"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "px-3 py-2 text-xs font-medium uppercase tracking-wider transition-colors cursor-pointer",
                tab === t
                  ? "text-foreground border-b-2 border-blue-500"
                  : "text-muted-foreground hover:text-foreground hover:border-b-2 hover:border-blue-500/30"
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <button
          onClick={async () => {
            const ok = await copy(content);
            if (ok) toast(`${tab.toUpperCase()} copied!`);
          }}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all cursor-pointer hover:bg-muted text-muted-foreground hover:text-foreground"
        >
          {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      <div className="relative">
        {tab === "css" && !css.trim() ? (
          <div className="p-4 text-sm text-muted-foreground italic">
            Select a class to see the compiled CSS
          </div>
        ) : (
          <pre className="p-4 overflow-x-auto text-sm font-mono leading-relaxed">
            <code>
              {lines.map((line, i) => (
                <div key={i} className="flex">
                  <span className="inline-block w-8 shrink-0 text-right pr-3 text-muted-foreground/40 select-none">
                    {i + 1}
                  </span>
                  <span
                    className="text-zinc-700 dark:text-zinc-300"
                    dangerouslySetInnerHTML={{ __html: line || "&nbsp;" }}
                  />
                </div>
              ))}
            </code>
          </pre>
        )}
      </div>
    </div>
  );
}

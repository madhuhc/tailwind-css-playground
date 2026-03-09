"use client";

import { useRef, useMemo } from "react";

interface LivePreviewProps {
  classes: string[];
  previewType: "box" | "text" | "color" | "container" | "custom";
  customHtml?: string;
}

function buildPreviewContent(
  classes: string[],
  previewType: LivePreviewProps["previewType"],
  customHtml?: string
): string {
  const classStr = classes.join(" ");

  if (customHtml && customHtml.includes("{{class}}")) {
    return customHtml.replace(/\{\{class\}\}/g, classStr || "/* none */");
  }

  switch (previewType) {
    case "box":
      return `<div class="min-h-[120px] flex items-center justify-center" style="background-image: repeating-conic-gradient(#e5e7eb 0% 25%, #f3f4f6 0% 50%); background-size: 16px 16px;">
  <div class="bg-blue-500 w-24 h-24 rounded ${classStr} transition-all duration-300"></div>
</div>`;
    case "text":
      return `<div class="p-6 flex items-center justify-center min-h-[120px]">
  <p class="${classStr} transition-all duration-300 max-w-md">The quick brown fox jumps over the lazy dog</p>
</div>`;
    case "color":
      return `<div class="p-6 flex items-center justify-center gap-3 flex-wrap min-h-[120px]">
  <div class="${classStr} w-16 h-16 rounded-lg transition-all duration-300"></div>
  <div class="${classStr} w-16 h-16 rounded-full transition-all duration-300 opacity-75"></div>
  <div class="${classStr} w-16 h-16 rounded transition-all duration-300 opacity-50"></div>
</div>`;
    case "container":
      return `<div class="p-6 min-h-[120px]">
  <div class="${classStr} gap-3 transition-all duration-300">
    <div class="bg-violet-500 rounded-lg h-12 min-w-[48px] flex items-center justify-center text-white text-xs font-medium px-3">A</div>
    <div class="bg-sky-500 rounded-lg h-12 min-w-[48px] flex items-center justify-center text-white text-xs font-medium px-3">B</div>
    <div class="bg-emerald-500 rounded-lg h-12 min-w-[48px] flex items-center justify-center text-white text-xs font-medium px-3">C</div>
    <div class="bg-amber-500 rounded-lg h-12 min-w-[48px] flex items-center justify-center text-white text-xs font-medium px-3">D</div>
  </div>
</div>`;
    case "custom":
      return customHtml
        ? customHtml
        : `<div class="p-6 min-h-[120px]"><div class="${classStr} transition-all duration-300">Custom preview</div></div>`;
    default:
      return "";
  }
}

export function LivePreview({ classes, previewType, customHtml }: LivePreviewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const srcdoc = useMemo(() => {
    const content = buildPreviewContent(classes, previewType, customHtml);

    return `<!DOCTYPE html>
<html>
<head>
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.2.0"><\/script>
  <style>
    body {
      margin: 0;
      background: #f4f4f5;
      color: #18181b;
      font-family: system-ui, -apple-system, sans-serif;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    body > div { width: 100%; }
    *, *::before, *::after {
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
  </style>
</head>
<body>
  <div>${content}</div>
</body>
</html>`;
  }, [classes, previewType, customHtml]);

  return (
    <div
      className="relative rounded-xl border border-border overflow-hidden bg-zinc-100 dark:bg-[#09090b]"
      style={{
        height: 260,
        resize: "vertical",
        overflow: "auto",
        minHeight: 200,
        maxHeight: 600,
      }}
    >
      <iframe
        ref={iframeRef}
        key={srcdoc}
        srcDoc={srcdoc}
        title="Live Preview"
        className="w-full h-full border-0 min-h-[200px]"
        sandbox="allow-scripts"
      />
    </div>
  );
}

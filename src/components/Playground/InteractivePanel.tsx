"use client";

import { useState, useMemo, useCallback } from "react";

import { MousePointer } from "lucide-react";
import { LivePreview } from "./LivePreview";
import { ClassPillSelector } from "./ClassPillSelector";
import { SliderControl } from "./SliderControl";
import { CodeOutput } from "./CodeOutput";
import { cn } from "@/lib/utils";
import type { UtilitySubCategory } from "@/data/utility-classes";
import { getCompiledCSS } from "@/lib/tailwind-compiler";

interface InteractivePanelProps {
  subcategories: UtilitySubCategory[];
  previewType: "box" | "text" | "color" | "container" | "custom";
  customPreviewHtml?: string;
}

function normalizeHtmlSnippet(snippet: string): string {
  const lines = snippet.replace(/\r\n/g, "\n").split("\n");

  while (lines.length > 0 && lines[0].trim() === "") lines.shift();
  while (lines.length > 0 && lines[lines.length - 1].trim() === "") lines.pop();

  const nonEmpty = lines.filter((line) => line.trim() !== "");
  const minIndent =
    nonEmpty.length > 0
      ? Math.min(
          ...nonEmpty.map((line) => {
            const match = line.match(/^(\s*)/);
            return match ? match[1].length : 0;
          })
        )
      : 0;

  return lines
    .map((line) => (line.length >= minIndent ? line.slice(minIndent) : line))
    .join("\n");
}

function buildHtmlString(
  classes: string[],
  previewType: InteractivePanelProps["previewType"],
  subcategoryPreviewHtml?: string
): string {
  const classStr = classes.join(" ");
  if (!classStr) return "";

  if (subcategoryPreviewHtml && subcategoryPreviewHtml.includes("{{class}}")) {
    return normalizeHtmlSnippet(
      subcategoryPreviewHtml.replace(/\{\{class\}\}/g, classStr)
    );
  }

  switch (previewType) {
    case "text":
      return normalizeHtmlSnippet(`<p class="${classStr}">
  The quick brown fox jumps over the lazy dog
</p>`);
    case "container":
      return normalizeHtmlSnippet(`<div class="${classStr}">
  <div>1</div>
  <div>2</div>
  <div>3</div>
</div>`);
    case "color":
      return normalizeHtmlSnippet(`<div class="${classStr} w-16 h-16 rounded-lg"></div>`);
    case "box":
      return normalizeHtmlSnippet(`<div class="${classStr}"></div>`);
    default:
      return normalizeHtmlSnippet(`<div class="${classStr}"></div>`);
  }
}

function escapeClassSelector(className: string): string {
  return className.replace(/([:/[\].%])/g, "\\$1");
}

function normalizeCssDeclarations(css: string): string[] {
  return css
    .split(";")
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => (entry.endsWith(";") ? entry : `${entry};`));
}

export function InteractivePanel({
  subcategories,
  previewType,
  customPreviewHtml,
}: InteractivePanelProps) {
  const [activeSubcatIndex, setActiveSubcatIndex] = useState(0);
  const [selectedClasses, setSelectedClasses] = useState<Record<number, string[]>>({});
  const [sliderIndices, setSliderIndices] = useState<Record<number, number>>({});

  const activeSub = subcategories[activeSubcatIndex];
  const currentSelected = useMemo(
    () => selectedClasses[activeSubcatIndex] ?? [],
    [selectedClasses, activeSubcatIndex]
  );
  const currentSliderIndex = useMemo(
    () => sliderIndices[activeSubcatIndex] ?? 0,
    [sliderIndices, activeSubcatIndex]
  );
  const allowMultiSelect = activeSub?.multiSelect ?? true;

  const activePreviewHtml = activeSub?.previewHtml ?? customPreviewHtml;

  const handlePillToggle = useCallback(
    (className: string) => {
      setSelectedClasses((prev) => {
        const current = prev[activeSubcatIndex] ?? [];
        const exists = current.includes(className);

        const updated = allowMultiSelect
          ? exists
            ? current.filter((c) => c !== className)
            : [...current, className]
          : exists
            ? []
            : [className];

        return { ...prev, [activeSubcatIndex]: updated };
      });
    },
    [activeSubcatIndex, allowMultiSelect]
  );

  const handleSliderChange = useCallback(
    (index: number, className: string) => {
      setSliderIndices((prev) => ({ ...prev, [activeSubcatIndex]: index }));
      setSelectedClasses((prev) => ({
        ...prev,
        [activeSubcatIndex]: [className],
      }));
    },
    [activeSubcatIndex]
  );

  const htmlOutput = useMemo(
    () => buildHtmlString(currentSelected, previewType, activePreviewHtml),
    [currentSelected, previewType, activePreviewHtml]
  );

  const cssOutput = useMemo(() => {
    if (!activeSub) return "";
    return currentSelected
      .map((name) => {
        const declarations = normalizeCssDeclarations(getCompiledCSS(name));
        if (declarations.length === 0) return "";
        return `.${escapeClassSelector(name)} {\n  ${declarations.join("\n  ")}\n}`;
      })
      .filter(Boolean)
      .join("\n\n");
  }, [currentSelected, activeSub]);

  const showSlider = activeSub && activeSub.classes.length > 20;

  const effectivePreviewType = activePreviewHtml ? "custom" as const : previewType;

  return (
    <div className="space-y-6">
      {subcategories.length > 1 && (
        <div className="flex gap-1.5 flex-wrap pb-1">
          {subcategories.map((sub, i) => (
            <button
              key={sub.name}
              onClick={() => setActiveSubcatIndex(i)}
              className={cn(
                "relative px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 cursor-pointer",
                i === activeSubcatIndex
                  ? "text-blue-400"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {sub.name}
              {i === activeSubcatIndex && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500 rounded-full" />
              )}
            </button>
          ))}
        </div>
      )}

      {currentSelected.length > 0 && (
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">
            {currentSelected.length} class{currentSelected.length !== 1 ? "es" : ""}{" "}
            selected
          </span>
          <button
            onClick={() =>
              setSelectedClasses((prev) => ({ ...prev, [activeSubcatIndex]: [] }))
            }
            className="text-xs text-red-400 hover:text-red-300 cursor-pointer transition-colors"
          >
            Clear
          </button>
        </div>
      )}

      <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-6">
        <LivePreview
          classes={currentSelected}
          previewType={effectivePreviewType}
          customHtml={activePreviewHtml}
        />

        <div className="space-y-6">
          {activeSub && (
            <>
              {showSlider && (
                <SliderControl
                  classes={activeSub.classes}
                  selectedIndex={currentSliderIndex}
                  onChange={handleSliderChange}
                  label={activeSub.name}
                />
              )}

              <ClassPillSelector
                classes={activeSub.classes}
                selected={currentSelected}
                onToggle={handlePillToggle}
                multiSelect={allowMultiSelect}
              />
            </>
          )}

          {currentSelected.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-8 px-4 rounded-xl border-2 border-dashed border-border text-center">
              <MousePointer className="w-6 h-6 text-muted-foreground/50" />
              <p className="text-sm text-muted-foreground">
                Click a class above to see it in action
              </p>
            </div>
          ) : (
            <CodeOutput html={htmlOutput} css={cssOutput} />
          )}
        </div>
      </div>
    </div>
  );
}

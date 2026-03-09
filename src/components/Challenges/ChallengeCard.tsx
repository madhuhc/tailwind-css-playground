"use client";

import { useState, useCallback, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trophy,
  Lightbulb,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Star,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Challenge } from "./challenges-data";
import { challenges } from "./challenges-data";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

const TAILWIND_CDN =
  '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.2.0"><\/script>';

function buildPreviewDocument(html: string): string {
  return `<!DOCTYPE html>
<html>
<head>
  ${TAILWIND_CDN}
  <style>
    body { margin: 0; padding: 16px; background: #18181b; color: #fafafa; font-family: system-ui, sans-serif; min-height: 100%; }
    *, *::before, *::after { box-sizing: border-box; }
  </style>
</head>
<body>
  ${html}
</body>
</html>`;
}

function extractClassesFromHtml(html: string): Set<string> {
  const classRegex = /class="([^"]*)"/g;
  const classes = new Set<string>();
  let match;
  while ((match = classRegex.exec(html)) !== null) {
    match[1]
      .split(/\s+/)
      .filter(Boolean)
      .forEach((c) => classes.add(c.trim()));
  }
  return classes;
}

type ElementSnapshot = {
  tag: string;
  classes: Set<string>;
};

function extractElements(html: string): ElementSnapshot[] {
  const tagRegex = /<([a-zA-Z][a-zA-Z0-9-]*)([^>]*)>/g;
  const elements: ElementSnapshot[] = [];
  let match: RegExpExecArray | null;

  while ((match = tagRegex.exec(html)) !== null) {
    const [full, tagName, attrs] = match;
    if (full.startsWith("</")) continue;
    const classAttr = attrs.match(/\sclass="([^"]*)"/);
    const classSet = new Set(
      (classAttr?.[1] ?? "")
        .split(/\s+/)
        .map((c) => c.trim())
        .filter(Boolean)
    );
    elements.push({ tag: tagName.toLowerCase(), classes: classSet });
  }

  return elements;
}

function getClassCoverageRatio(targetHtml: string, userHtml: string): number {
  const targetClasses = extractClassesFromHtml(targetHtml);
  const userClasses = extractClassesFromHtml(userHtml);
  if (targetClasses.size === 0) return 1;
  let matchCount = 0;
  for (const c of targetClasses) {
    if (userClasses.has(c)) matchCount++;
  }
  return matchCount / targetClasses.size;
}

function getStructuralMatchRatio(targetHtml: string, userHtml: string): number {
  const targetElements = extractElements(targetHtml);
  const userElements = extractElements(userHtml);
  if (targetElements.length === 0) return 1;

  let tagMatches = 0;
  let classMatches = 0;

  targetElements.forEach((targetEl, index) => {
    const userEl = userElements[index];
    if (!userEl) return;

    if (userEl.tag === targetEl.tag) tagMatches++;

    if (targetEl.classes.size === 0) {
      classMatches += 1;
      return;
    }

    let perElementMatch = 0;
    for (const cls of targetEl.classes) {
      if (userEl.classes.has(cls)) perElementMatch++;
    }
    classMatches += perElementMatch / targetEl.classes.size;
  });

  const tagScore = tagMatches / targetElements.length;
  const classScore = classMatches / targetElements.length;
  return tagScore * 0.4 + classScore * 0.6;
}

function getChallengeMatchScore(targetHtml: string, userHtml: string): number {
  const classCoverage = getClassCoverageRatio(targetHtml, userHtml);
  const structural = getStructuralMatchRatio(targetHtml, userHtml);
  return classCoverage * 0.45 + structural * 0.55;
}

const MATCH_THRESHOLD = 0.9;

interface ChallengeCardProps {
  challenge: Challenge;
  defaultExpanded?: boolean;
}

export function ChallengeCard({
  challenge,
  defaultExpanded = false,
}: ChallengeCardProps) {
  const [userCode, setUserCode] = useState(challenge.starterHtml);
  const [hintIndex, setHintIndex] = useState(-1);
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [isCompleted, setIsCompleted] = useState(false);
  const confettiFiredRef = useRef(false);

  const targetDoc = useMemo(
    () => buildPreviewDocument(challenge.targetHtml),
    [challenge.targetHtml]
  );
  const userDoc = useMemo(
    () => buildPreviewDocument(userCode),
    [userCode]
  );

  const matchRatio = useMemo(
    () => getChallengeMatchScore(challenge.targetHtml, userCode),
    [challenge.targetHtml, userCode]
  );

  useEffect(() => {
    if (matchRatio >= MATCH_THRESHOLD && !confettiFiredRef.current) {
      confettiFiredRef.current = true;
      setIsCompleted(true);
      import("canvas-confetti").then(({ default: confetti }) => {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      });
    }
  }, [matchRatio]);

  const showHint = useCallback(() => {
    setHintIndex((i) =>
      i < challenge.hints.length - 1 ? i + 1 : challenge.hints.length - 1
    );
  }, [challenge.hints.length]);

  const resetCode = useCallback(() => {
    setUserCode(challenge.starterHtml);
    setHintIndex(-1);
    setIsCompleted(false);
    confettiFiredRef.current = false;
  }, [challenge.starterHtml]);

  const difficultyConfig = {
    beginner: {
      label: "Beginner",
      className: "bg-emerald-500/15 text-emerald-500 border-emerald-500/30",
    },
    intermediate: {
      label: "Intermediate",
      className: "bg-amber-500/15 text-amber-500 border-amber-500/30",
    },
    advanced: {
      label: "Advanced",
      className: "bg-rose-500/15 text-rose-500 border-rose-500/30",
    },
  } as const;

  const config = difficultyConfig[challenge.difficulty];

  return (
    <motion.div
      layout
      className="rounded-xl border border-border bg-card overflow-hidden"
      initial={false}
      animate={{ height: "auto" }}
    >
      <button
        type="button"
        onClick={() => setIsExpanded((e) => !e)}
        className="w-full flex items-center justify-between gap-4 p-4 text-left hover:bg-muted/50 transition-all cursor-pointer"
        aria-expanded={isExpanded}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={cn(
              "flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium shrink-0",
              config.className
            )}
          >
            <Star className="w-3.5 h-3.5" />
            {config.label}
          </div>
          <h3 className="font-semibold text-foreground truncate">
            {challenge.title}
          </h3>
          {isCompleted && (
            <span className="flex items-center gap-1 text-emerald-500 text-sm font-medium shrink-0">
              <Check className="w-4 h-4" />
              Completed
            </span>
          )}
        </div>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 shrink-0 text-muted-foreground" />
        ) : (
          <ChevronDown className="w-5 h-5 shrink-0 text-muted-foreground" />
        )}
      </button>

      <div className="h-1 rounded-full bg-muted overflow-hidden mx-4 -mt-1 mb-1">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full"
          initial={{ width: "0%" }}
          animate={{ width: `${Math.round(matchRatio * 100)}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="p-4 pt-0 space-y-4">
              <p className="text-sm text-muted-foreground">
                {challenge.description}
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">
                    Target
                  </p>
                  <div className="rounded-lg border border-border overflow-hidden bg-white dark:bg-zinc-950">
                    <iframe
                      srcDoc={targetDoc}
                      title="Target preview"
                      className="w-full border-0"
                      style={{ height: 280 }}
                      sandbox="allow-scripts"
                    />
                  </div>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">
                    Your code
                  </p>
                  <textarea
                    value={userCode}
                    onChange={(e) => setUserCode(e.target.value)}
                    className="w-full h-[280px] p-4 font-mono text-sm rounded-lg border border-border bg-white dark:bg-zinc-950 text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background"
                    spellCheck={false}
                    placeholder="Add Tailwind classes..."
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">
                  Live preview
                </p>
                <div className="rounded-lg border border-border overflow-hidden bg-white dark:bg-zinc-950">
                  <iframe
                    srcDoc={userDoc}
                    title="Your preview"
                    className="w-full border-0"
                    style={{ height: 200 }}
                    sandbox="allow-scripts"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={resetCode}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-background text-sm font-medium hover:bg-muted hover:border-blue-400/40 transition-all cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </button>
                <button
                  type="button"
                  onClick={showHint}
                  disabled={hintIndex >= challenge.hints.length - 1}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-background text-sm font-medium hover:bg-muted hover:border-amber-400/40 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Lightbulb className="w-4 h-4" />
                  {hintIndex < 0
                    ? "Show Hint"
                    : hintIndex < challenge.hints.length - 1
                      ? "Next Hint"
                      : "No more hints"}
                </button>
              </div>

              <AnimatePresence>
                {hintIndex >= 0 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-4"
                  >
                    <p className="text-sm font-medium text-amber-600 dark:text-amber-400 flex items-start gap-2">
                      <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
                      {challenge.hints[hintIndex]}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function ChallengesSection() {
  return (
    <SectionWrapper
      id="challenges"
      title="Build a Component"
      description="Put your Tailwind skills to the test. Recreate each component by adding the right classes. Match the target to unlock confetti!"
      badge="Challenges"
    >
      <div className="flex items-center gap-2 mb-6">
        <Trophy className="w-6 h-6 text-amber-500" />
        <p className="text-sm text-muted-foreground">
          Complete challenges to master Tailwind CSS
        </p>
      </div>
      <div className="space-y-4">
        {challenges.map((challenge, index) => (
          <ChallengeCard
            key={challenge.id}
            challenge={challenge}
            defaultExpanded={index === 0}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}

"use client";

import { motion } from "framer-motion";
import { Github, ChevronDown, ArrowRight } from "lucide-react";

const HEADLINE = "Master Tailwind CSS v4.2";
const SUBTITLE =
  "An interactive, open-source playground to learn every utility class by doing";

const FLOATING_PILLS = [
  "flex",
  "grid",
  "p-4",
  "bg-blue-500",
  "rounded-xl",
  "dark:bg-zinc-900",
];

function scrollToLayout() {
  document.getElementById("layout")?.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-zinc-100 dark:bg-zinc-950"
    >
      {/* Animated gradient blobs */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-blue-500/30 opacity-60 blur-[128px]"
          animate={{
            x: [0, 80, -40, 0],
            y: [0, -60, 40, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -right-32 top-1/3 h-80 w-80 rounded-full bg-violet-500/35 opacity-50 blur-[120px]"
          animate={{
            x: [0, -60, 50, 0],
            y: [0, 50, -30, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-400/25 opacity-50 blur-[100px]"
          animate={{
            x: [0, 40, -60, 0],
            y: [0, -40, 30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Dot pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0 dot-pattern opacity-30 dark:opacity-20"
        aria-hidden
      />

      {/* Floating class pills */}
      <div className="pointer-events-none absolute inset-0">
        {FLOATING_PILLS.map((pill, i) => (
          <FloatingPill key={pill} text={pill} index={i} />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <h1 className="mb-6 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          <span className="gradient-text">{HEADLINE}</span>
        </h1>

        {/* Subtitle — always visible, no delayed animation */}
        <p className="mb-12 max-w-2xl text-lg text-zinc-600 sm:text-xl dark:text-zinc-400">
          {SUBTITLE}
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <button
            onClick={scrollToLayout}
            className="group flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-500 via-violet-500 to-emerald-500 px-8 py-4 text-lg font-semibold text-white shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(139,92,246,0.5)] active:scale-[0.98] cursor-pointer"
          >
            Start Learning
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
          <a
            href="https://github.com/madhuhc/tailwind-css-playground"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-xl border-2 border-zinc-600 bg-transparent px-8 py-4 text-lg font-semibold text-zinc-600 transition-all duration-300 hover:scale-105 hover:border-zinc-500 hover:bg-zinc-200/50 hover:text-zinc-900 active:scale-[0.98] cursor-pointer dark:border-zinc-600 dark:text-zinc-300 dark:hover:border-zinc-500 dark:hover:bg-zinc-800/50 dark:hover:text-white"
          >
            <Github className="h-5 w-5" />
            Star on GitHub
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <button
          onClick={scrollToLayout}
          aria-label="Scroll to content"
          className="flex flex-col items-center gap-1 text-zinc-500 transition-colors hover:text-zinc-700 cursor-pointer dark:hover:text-zinc-300"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-6 w-6" />
          </motion.div>
        </button>
      </motion.div>
    </section>
  );
}

function FloatingPill({ text, index }: { text: string; index: number }) {
  const positions: Array<{ top: string; left?: string; right?: string }> = [
    { top: "10%", left: "5%" },
    { top: "20%", right: "20%" },
    { top: "60%", left: "10%" },
    { top: "70%", right: "15%" },
    { top: "15%", left: "40%" },
    { top: "80%", left: "30%" },
  ];
  const pos = positions[index % positions.length];
  const delay = index * 0.5;

  return (
    <motion.div
      className="absolute rounded-lg border border-zinc-600/30 bg-white/5 px-3 py-1.5 font-mono text-base text-zinc-500 backdrop-blur-sm dark:border-blue-500/20 dark:bg-zinc-900/40 dark:text-zinc-500 dark:shadow-[0_0_12px_rgba(59,130,246,0.15)]"
      style={pos}
      initial={{ opacity: 0 }}
      animate={{
        y: [0, -14, 0, 14, 0],
        x: [0, 10, 0, -10, 0],
        opacity: [0.5, 0.7, 0.5, 0.7, 0.5],
      }}
      transition={{
        duration: 20 + index * 3,
        repeat: Infinity,
        ease: "linear",
        delay: delay * 0.8,
        times: [0, 0.25, 0.5, 0.75, 1],
      }}
    >
      {text}
    </motion.div>
  );
}

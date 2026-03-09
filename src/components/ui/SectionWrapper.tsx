"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface SectionWrapperProps {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
  badge?: string;
  index?: number;
}

export function SectionWrapper({
  id,
  title,
  description,
  children,
  badge,
  index,
}: SectionWrapperProps) {
  const prefersReducedMotion = useReducedMotion();

  const initialAnimation = prefersReducedMotion
    ? {}
    : typeof index === "number"
      ? index % 2 === 1
        ? { opacity: 0, y: 30 }
        : { opacity: 0, x: -20 }
      : { opacity: 0, y: 30 };

  const animateTo = typeof index === "number"
    ? index % 2 === 1
      ? { opacity: 1, y: 0 }
      : { opacity: 1, x: 0 }
    : { opacity: 1, y: 0 };

  return (
    <section id={id} className="scroll-mt-20 py-16 md:py-24">
      <motion.div
        initial={initialAnimation}
        whileInView={animateTo}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="mb-8">
          <div className="section-divider mb-8" />
          <div className="relative flex items-center gap-3 mb-2">
            {typeof index === "number" && (
              <span
                className="absolute -top-2 -left-2 text-[80px] md:text-[120px] font-black text-muted-foreground/5 select-none pointer-events-none leading-none"
                aria-hidden
              >
                {String(index + 1).padStart(2, "0")}
              </span>
            )}
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              {title}
            </h2>
            {badge && (
              <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                {badge}
              </span>
            )}
          </div>
          {description && (
            <p className="text-muted-foreground text-base md:text-lg max-w-2xl">
              {description}
            </p>
          )}
        </div>
        {children}
      </motion.div>
    </section>
  );
}

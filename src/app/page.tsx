"use client";

import { useState, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import { ProgressIndicator } from "@/components/Navigation/ProgressIndicator";
import { Sidebar } from "@/components/Navigation/Sidebar";
import { SearchPalette } from "@/components/Navigation/SearchPalette";
import { CategorySections } from "@/components/CategorySections";
import { Footer } from "@/components/Footer";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { categories, specialSections } from "@/data/categories";

const VariantCombinator = dynamic(
  () =>
    import("@/components/VariantCombinator").then((m) => m.VariantCombinator),
  { ssr: false }
);
const ColorExplorer = dynamic(
  () => import("@/components/ColorExplorer").then((m) => m.ColorExplorer),
  { ssr: false }
);
const ResponsiveSimulator = dynamic(
  () =>
    import("@/components/ResponsiveSimulator").then(
      (m) => m.ResponsiveSimulator
    ),
  { ssr: false }
);
const SpacingVisualizer = dynamic(
  () =>
    import("@/components/SpacingVisualizer").then((m) => m.SpacingVisualizer),
  { ssr: false }
);
const FlexboxBuilder = dynamic(
  () => import("@/components/FlexboxBuilder").then((m) => m.FlexboxBuilder),
  { ssr: false }
);
const GridBuilder = dynamic(
  () => import("@/components/GridBuilder").then((m) => m.GridBuilder),
  { ssr: false }
);
const ChallengesSection = dynamic(
  () =>
    import("@/components/Challenges").then((m) => m.ChallengesSection),
  { ssr: false }
);
const CheatSheet = dynamic(
  () => import("@/components/CheatSheet").then((m) => m.CheatSheet),
  { ssr: false }
);

const allSectionIds = [
  ...categories.map((c) => c.id),
  ...specialSections.map((s) => s.id),
];

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const activeId = useScrollSpy(allSectionIds, 80);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setSidebarOpen(false);
      }
    },
    []
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <>
      <ProgressIndicator />
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onMenuToggle={() => setSidebarOpen((prev) => !prev)}
        onSearchOpen={() => setSearchOpen(true)}
        activeId={activeId}
      />
      <SearchPalette
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />

      <main className="md:pl-60">
        <Hero />

        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <CategorySections />

          <VariantCombinator />
          <ColorExplorer />
          <ResponsiveSimulator />
          <SpacingVisualizer />
          <FlexboxBuilder />
          <GridBuilder />
          <ChallengesSection />
          <CheatSheet />
        </div>

        <Footer />
      </main>
    </>
  );
}

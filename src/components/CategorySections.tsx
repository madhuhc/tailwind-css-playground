"use client";

import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { InteractivePanel } from "@/components/Playground/InteractivePanel";
import { MigrationCallout } from "@/components/MigrationCallout";
import { utilityCategories } from "@/data/utility-classes";
import { categories } from "@/data/categories";
import { migrationChanges } from "@/data/migration-changes";

/**
 * Maps migration change category strings to section IDs.
 * Migration categories: Configuration, Gradients, Utilities, Layout, Typography,
 * Colors, Borders, Plugins, Flexbox, Logical Properties, Opacity, Architecture, etc.
 */
function matchesCategoryMigration(migrationCategory: string, sectionId: string): boolean {
  const cat = migrationCategory.toLowerCase();
  const section = sectionId.toLowerCase();

  const explicitMappings: Record<string, string[]> = {
    "core-concepts": ["configuration", "config", "utilities", "architecture", "plugins"],
    backgrounds: ["gradients", "colors"],
    layout: ["layout", "flexbox"],
    typography: ["typography"],
    borders: ["borders"],
    effects: ["opacity"],
    "new-v4": ["logical properties"],
  };

  for (const [targetSection, migrationKeys] of Object.entries(explicitMappings)) {
    if (targetSection !== section) continue;
    if (migrationKeys.some((key) => cat.includes(key))) return true;
  }

  // Fallback: migration category includes section id (e.g. "Backgrounds" includes "background")
  return cat.includes(section) || section.includes(cat);
}

export function CategorySections() {
  return (
    <>
      {categories.map((cat, index) => {
        const utilityData = utilityCategories.find((u) => u.id === cat.id);
        if (!utilityData) return null;

        const relevantMigrations = migrationChanges.filter(
          (m) =>
            m.category.toLowerCase() === cat.id.toLowerCase() ||
            matchesCategoryMigration(m.category, cat.id)
        );

        return (
          <SectionWrapper
            key={cat.id}
            id={cat.id}
            title={cat.name}
            description={cat.description}
            badge={cat.badge}
            index={index}
          >
            {relevantMigrations.length > 0 && (
              <div className="mb-8">
                <MigrationCallout changes={relevantMigrations} />
              </div>
            )}
            <InteractivePanel
              subcategories={utilityData.subcategories}
              previewType={utilityData.previewType}
              customPreviewHtml={utilityData.previewHtml}
            />
          </SectionWrapper>
        );
      })}
    </>
  );
}

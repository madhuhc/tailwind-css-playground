import { utilityCategories, type UtilityClass } from "@/data/utility-classes";

let lookupMap: Map<string, string> | null = null;

function buildLookupMap(): Map<string, string> {
  const map = new Map<string, string>();
  for (const category of utilityCategories) {
    for (const subcategory of category.subcategories) {
      for (const cls of subcategory.classes) {
        map.set(cls.name, cls.css);
      }
    }
  }
  return map;
}

function getLookupMap(): Map<string, string> {
  if (!lookupMap) {
    lookupMap = buildLookupMap();
  }
  return lookupMap;
}

export function getCompiledCSS(className: string): string {
  const normalized = className.trim();
  const map = getLookupMap();

  const directMatch = map.get(normalized);
  if (directMatch) {
    return directMatch;
  }

  const withoutVariant = normalized.includes(":")
    ? normalized.split(":").pop()!
    : null;
  if (withoutVariant) {
    const baseMatch = map.get(withoutVariant);
    if (baseMatch) {
      return baseMatch;
    }
  }

  const arbitraryMatch = normalized.match(
    /^([a-z-]+)-\[(.+)\]$/
  );
  if (arbitraryMatch) {
    const [, property, value] = arbitraryMatch;
    const propertyMap: Record<string, string[]> = {
      w: ["width"],
      h: ["height"],
      p: ["padding"],
      m: ["margin"],
      px: ["padding-left", "padding-right"],
      py: ["padding-top", "padding-bottom"],
      mx: ["margin-left", "margin-right"],
      my: ["margin-top", "margin-bottom"],
      pt: ["padding-top"],
      pr: ["padding-right"],
      pb: ["padding-bottom"],
      pl: ["padding-left"],
      mt: ["margin-top"],
      mr: ["margin-right"],
      mb: ["margin-bottom"],
      ml: ["margin-left"],
      top: ["top"],
      right: ["right"],
      bottom: ["bottom"],
      left: ["left"],
      inset: ["inset"],
      gap: ["gap"],
      text: ["font-size"],
      bg: ["background-color"],
      border: ["border-width"],
      rounded: ["border-radius"],
      "max-w": ["max-width"],
      "min-w": ["min-width"],
      "max-h": ["max-height"],
      "min-h": ["min-height"],
      "grid-cols": ["grid-template-columns"],
      "grid-rows": ["grid-template-rows"],
      "leading": ["line-height"],
      "tracking": ["letter-spacing"],
      z: ["z-index"],
      opacity: ["opacity"],
      duration: ["transition-duration"],
      delay: ["transition-delay"],
      scale: ["transform"],
      rotate: ["transform"],
      "translate-x": ["transform"],
      "translate-y": ["transform"],
    };

    const cssProps = propertyMap[property];
    if (cssProps) {
      if (property === "scale") return `transform: scale(${value})`;
      if (property === "rotate") return `transform: rotate(${value})`;
      if (property === "translate-x") return `transform: translateX(${value})`;
      if (property === "translate-y") return `transform: translateY(${value})`;
      return cssProps.map((cssProp) => `${cssProp}: ${value}`).join("; ");
    }
    return `/* Unknown arbitrary utility: ${normalized} */`;
  }

  const negativeMatch = normalized.match(/^-(.+)$/);
  if (negativeMatch) {
    const positiveClass = negativeMatch[1];
    const positiveCSS = map.get(positiveClass);
    if (positiveCSS) {
      return positiveCSS.replace(
        /:\s*([\d.]+)(rem|px|em|%)/g,
        ": -$1$2"
      );
    }
  }

  return `/* Unknown utility: "${normalized}" — try Tailwind's docs or use an arbitrary value like ${normalized}-[value] */`;
}

export function getClassInfo(
  className: string
): UtilityClass | undefined {
  for (const category of utilityCategories) {
    for (const subcategory of category.subcategories) {
      for (const cls of subcategory.classes) {
        if (cls.name === className) {
          return cls;
        }
      }
    }
  }
  return undefined;
}

export function searchClasses(query: string): UtilityClass[] {
  const normalizedQuery = query.toLowerCase().trim();
  if (!normalizedQuery) return [];

  const results: UtilityClass[] = [];
  for (const category of utilityCategories) {
    for (const subcategory of category.subcategories) {
      for (const cls of subcategory.classes) {
        if (
          cls.name.toLowerCase().includes(normalizedQuery) ||
          cls.css.toLowerCase().includes(normalizedQuery)
        ) {
          results.push(cls);
        }
      }
    }
  }
  return results;
}

export function getAllClasses(): UtilityClass[] {
  const all: UtilityClass[] = [];
  for (const category of utilityCategories) {
    for (const subcategory of category.subcategories) {
      all.push(...subcategory.classes);
    }
  }
  return all;
}

export function getNewV4Classes(): UtilityClass[] {
  return getAllClasses().filter((cls) => cls.isNew);
}

import {
  Layout,
  Space,
  Ruler,
  Type,
  Paintbrush,
  Square,
  Sparkles,
  SlidersHorizontal,
  Play,
  RotateCw,
  MousePointer,
  Table,
  Pen,
  Eye,
  Boxes,
  Palette,
  Smartphone,
  Move,
  Grid3X3,
  Trophy,
  BookOpen,
  Layers,
  type LucideIcon,
} from "lucide-react";

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  badge?: string;
}

export const categories: Category[] = [
  {
    id: "layout",
    name: "Layout",
    description: "Display, Flexbox, Grid, Container, Position, Float, Z-Index",
    icon: Layout,
  },
  {
    id: "spacing",
    name: "Spacing",
    description: "Padding, Margin, Space Between, Gap",
    icon: Space,
  },
  {
    id: "sizing",
    name: "Sizing",
    description: "Width, Height, Min/Max, Inline/Block sizing",
    icon: Ruler,
  },
  {
    id: "typography",
    name: "Typography",
    description: "Font, Size, Weight, Alignment, Color, Decoration",
    icon: Type,
  },
  {
    id: "backgrounds",
    name: "Backgrounds",
    description: "Color, Gradient, Image, Size, Position",
    icon: Paintbrush,
  },
  {
    id: "borders",
    name: "Borders",
    description: "Width, Color, Radius, Style, Ring, Outline",
    icon: Square,
  },
  {
    id: "effects",
    name: "Effects",
    description: "Shadow, Opacity, Blur, Blend Modes",
    icon: Sparkles,
  },
  {
    id: "filters",
    name: "Filters",
    description: "Blur, Brightness, Contrast, Grayscale, Backdrop",
    icon: SlidersHorizontal,
  },
  {
    id: "transitions",
    name: "Transitions & Animation",
    description: "Transition, Duration, Timing, Animate utilities",
    icon: Play,
  },
  {
    id: "transforms",
    name: "Transforms",
    description: "Scale, Rotate, Translate, Skew, 3D Perspective",
    icon: RotateCw,
  },
  {
    id: "interactivity",
    name: "Interactivity",
    description: "Cursor, Pointer Events, Resize, Scroll, User Select",
    icon: MousePointer,
  },
  {
    id: "tables",
    name: "Tables & SVG",
    description: "Table Layout, Border Collapse, Fill, Stroke",
    icon: Table,
  },
  {
    id: "accessibility",
    name: "Accessibility",
    description: "Screen Reader Only utilities",
    icon: Eye,
  },
  {
    id: "new-v4",
    name: "NEW in v4.2",
    description: "Logical Properties, Container Queries, 3D Transforms, color-mix()",
    icon: Boxes,
    badge: "NEW",
  },
  {
    id: "core-concepts",
    name: "Core Concepts",
    description: "Variants, Arbitrary Values, @theme, @utility, CSS-first Config",
    icon: Layers,
  },
];

export const specialSections: Category[] = [
  {
    id: "variant-combinator",
    name: "Variant Combinator",
    description: "Stack and combine variant prefixes interactively",
    icon: Pen,
  },
  {
    id: "color-explorer",
    name: "Color Explorer",
    description: "Explore the full Tailwind v4.2 color palette",
    icon: Palette,
  },
  {
    id: "responsive-simulator",
    name: "Responsive Simulator",
    description: "Test responsive variants with a resizable viewport",
    icon: Smartphone,
  },
  {
    id: "spacing-visualizer",
    name: "Spacing Visualizer",
    description: "Visual ruler showing Tailwind's spacing scale",
    icon: Move,
  },
  {
    id: "flexbox-builder",
    name: "Flexbox Builder",
    description: "Interactive visual Flexbox layout builder",
    icon: Layout,
  },
  {
    id: "grid-builder",
    name: "Grid Builder",
    description: "Interactive CSS Grid layout builder",
    icon: Grid3X3,
  },
  {
    id: "challenges",
    name: "Build Challenges",
    description: "Hands-on component building exercises",
    icon: Trophy,
  },
  {
    id: "cheat-sheet",
    name: "Cheat Sheet",
    description: "Searchable quick reference for all utilities",
    icon: BookOpen,
  },
];

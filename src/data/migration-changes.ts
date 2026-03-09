export interface MigrationChange {
  old: string;
  new: string;
  description: string;
  category: string;
}

export const migrationChanges: MigrationChange[] = [
  {
    old: '@tailwind base;\n@tailwind components;\n@tailwind utilities;',
    new: '@import "tailwindcss";',
    description:
      "The three @tailwind directives have been replaced with a single CSS import statement.",
    category: "Configuration",
  },
  {
    old: "tailwind.config.js\nmodule.exports = { theme: { extend: { ... } } }",
    new: '@theme {\n  --color-brand: #3b82f6;\n  --font-display: "Inter";\n}',
    description:
      "JavaScript config files are replaced by the CSS-native @theme directive for theme customization.",
    category: "Configuration",
  },
  {
    old: 'content: ["./src/**/*.{js,ts,jsx,tsx}"]',
    new: "(automatic — no config needed)",
    description:
      "Tailwind v4 automatically detects your template files. No manual content configuration required.",
    category: "Configuration",
  },
  {
    old: "@apply in tailwind.config.js plugins",
    new: "@utility my-class { ... }",
    description:
      "Custom utilities defined via plugins now use the @utility directive directly in CSS.",
    category: "Configuration",
  },
  {
    old: "bg-gradient-to-r",
    new: "bg-linear-to-r",
    description:
      'Gradient direction utilities renamed from "gradient" to "linear" for clarity.',
    category: "Gradients",
  },
  {
    old: "bg-gradient-to-l",
    new: "bg-linear-to-l",
    description: "Left-direction gradient renamed to use linear prefix.",
    category: "Gradients",
  },
  {
    old: "bg-gradient-to-t",
    new: "bg-linear-to-t",
    description: "Top-direction gradient renamed to use linear prefix.",
    category: "Gradients",
  },
  {
    old: "bg-gradient-to-b",
    new: "bg-linear-to-b",
    description: "Bottom-direction gradient renamed to use linear prefix.",
    category: "Gradients",
  },
  {
    old: "bg-gradient-to-tr",
    new: "bg-linear-to-tr",
    description: "Top-right diagonal gradient renamed to use linear prefix.",
    category: "Gradients",
  },
  {
    old: "bg-gradient-to-tl",
    new: "bg-linear-to-tl",
    description: "Top-left diagonal gradient renamed to use linear prefix.",
    category: "Gradients",
  },
  {
    old: "bg-gradient-to-br",
    new: "bg-linear-to-br",
    description: "Bottom-right diagonal gradient renamed to use linear prefix.",
    category: "Gradients",
  },
  {
    old: "bg-gradient-to-bl",
    new: "bg-linear-to-bl",
    description: "Bottom-left diagonal gradient renamed to use linear prefix.",
    category: "Gradients",
  },
  {
    old: "flex-shrink-0",
    new: "shrink-0",
    description:
      "The flex-shrink utility has been simplified. Use shrink-0 instead of flex-shrink-0.",
    category: "Flexbox",
  },
  {
    old: "flex-shrink",
    new: "shrink",
    description:
      "The flex-shrink utility has been simplified. Use shrink instead of flex-shrink.",
    category: "Flexbox",
  },
  {
    old: "flex-grow",
    new: "grow",
    description:
      "The flex-grow utility has been simplified. Use grow instead of flex-grow.",
    category: "Flexbox",
  },
  {
    old: "flex-grow-0",
    new: "grow-0",
    description:
      "The flex-grow-0 utility has been simplified. Use grow-0 instead of flex-grow-0.",
    category: "Flexbox",
  },
  {
    old: "overflow-ellipsis",
    new: "text-ellipsis",
    description:
      "Renamed to text-ellipsis for consistency with other text overflow utilities.",
    category: "Typography",
  },
  {
    old: "decoration-clone",
    new: "box-decoration-clone",
    description:
      "Renamed with box- prefix to avoid confusion with text-decoration utilities.",
    category: "Backgrounds",
  },
  {
    old: "decoration-slice",
    new: "box-decoration-slice",
    description:
      "Renamed with box- prefix to avoid confusion with text-decoration utilities.",
    category: "Backgrounds",
  },
  {
    old: "start-0 / end-0",
    new: "inline-s-0 / inline-e-0",
    description:
      "Logical inset properties renamed to inline-s-*/inline-e-* for consistency with new logical property naming.",
    category: "Logical Properties",
  },
  {
    old: "text-opacity-50",
    new: "text-blue-500/50",
    description:
      "Separate opacity utilities replaced with the color/opacity modifier syntax.",
    category: "Opacity",
  },
  {
    old: "bg-opacity-75",
    new: "bg-blue-500/75",
    description:
      "Background opacity is now controlled via the color/opacity modifier syntax.",
    category: "Opacity",
  },
  {
    old: "border-opacity-50",
    new: "border-blue-500/50",
    description:
      "Border opacity is now controlled via the color/opacity modifier syntax.",
    category: "Opacity",
  },
  {
    old: "placeholder-opacity-50",
    new: "placeholder-gray-400/50",
    description:
      "Placeholder opacity utilities replaced with the color/opacity modifier syntax.",
    category: "Opacity",
  },
  {
    old: "ring-opacity-50",
    new: "ring-blue-500/50",
    description:
      "Ring opacity is now controlled via the color/opacity modifier syntax.",
    category: "Opacity",
  },
  {
    old: "divide-opacity-25",
    new: "divide-gray-200/25",
    description:
      "Divide opacity is now controlled via the color/opacity modifier syntax.",
    category: "Opacity",
  },
  {
    old: "@layer base { ... }",
    new: "@layer theme, base, components, utilities;",
    description:
      "v4 uses CSS cascade layers natively. A new 'theme' layer is added for design tokens.",
    category: "Architecture",
  },
  {
    old: "postcss.config.js with tailwindcss plugin",
    new: "@import \"tailwindcss\";\n(PostCSS plugin optional — Vite plugin available)",
    description:
      "Tailwind v4 works as a native CSS import. A Vite plugin is the recommended build integration.",
    category: "Configuration",
  },
];

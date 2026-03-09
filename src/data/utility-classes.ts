export interface UtilityClass {
  name: string;
  css: string;
  isNew?: boolean;
}

export interface UtilitySubCategory {
  name: string;
  classes: UtilityClass[];
  previewHtml?: string;
  multiSelect?: boolean;
}

export interface UtilityCategory {
  id: string;
  subcategories: UtilitySubCategory[];
  previewType: "box" | "text" | "color" | "container" | "custom";
  previewHtml?: string;
}

export const utilityCategories: UtilityCategory[] = [
  // ─────────────────────────────────────────────
  // 1. LAYOUT
  // ─────────────────────────────────────────────
  {
    id: "layout",
    previewType: "container",
    subcategories: [
      {
        name: "Display",
        classes: [
          { name: "block", css: "display: block" },
          { name: "inline-block", css: "display: inline-block" },
          { name: "inline", css: "display: inline" },
          { name: "flex", css: "display: flex" },
          { name: "inline-flex", css: "display: inline-flex" },
          { name: "grid", css: "display: grid" },
          { name: "inline-grid", css: "display: inline-grid" },
          { name: "table", css: "display: table" },
          { name: "table-row", css: "display: table-row" },
          { name: "table-cell", css: "display: table-cell" },
          { name: "contents", css: "display: contents" },
          { name: "list-item", css: "display: list-item" },
          { name: "flow-root", css: "display: flow-root" },
          { name: "hidden", css: "display: none" },
        ],
        previewHtml: `<div class="p-4 min-h-[180px]">
  <div class="border-2 border-dashed border-gray-400 rounded-lg p-3 {{class}} gap-3">
    <div class="bg-violet-500 rounded-lg px-4 py-3 text-white text-sm font-medium text-center">1</div>
    <div class="bg-sky-500 rounded-lg px-4 py-3 text-white text-sm font-medium text-center">2</div>
    <div class="bg-emerald-500 rounded-lg px-4 py-3 text-white text-sm font-medium text-center">3</div>
  </div>
  <div class="mt-3 text-center text-xs text-gray-500">Parent container has: <code class="bg-gray-200 rounded px-1">{{class}}</code></div>
</div>`,
      },
      {
        name: "Position",
        classes: [
          { name: "static", css: "position: static" },
          { name: "fixed", css: "position: fixed" },
          { name: "absolute", css: "position: absolute" },
          { name: "relative", css: "position: relative" },
          { name: "sticky", css: "position: sticky" },
          { name: "inset-0", css: "inset: 0px" },
          { name: "inset-x-0", css: "left: 0px; right: 0px" },
          { name: "inset-y-0", css: "top: 0px; bottom: 0px" },
          { name: "top-0", css: "top: 0px" },
          { name: "right-0", css: "right: 0px" },
          { name: "bottom-0", css: "bottom: 0px" },
          { name: "left-0", css: "left: 0px" },
          { name: "top-1", css: "top: 0.25rem" },
          { name: "top-2", css: "top: 0.5rem" },
          { name: "top-4", css: "top: 1rem" },
          { name: "top-8", css: "top: 2rem" },
          { name: "-top-1", css: "top: -0.25rem" },
          { name: "-top-2", css: "top: -0.5rem" },
        ],
        previewHtml: `<div class="p-4 min-h-[200px]">
  <div class="relative border-2 border-dashed border-gray-400 rounded-lg h-[160px] bg-gray-100">
    <div class="absolute top-2 left-2 text-[10px] text-gray-400 font-mono">relative parent</div>
    <div class="bg-sky-200 rounded p-2 m-2 text-xs text-sky-700 font-mono">Static sibling</div>
    <div class="{{class}} bg-violet-500 text-white rounded-lg px-3 py-2 text-sm font-medium shadow-lg w-fit">{{class}}</div>
  </div>
  <div class="mt-2 text-center text-xs text-gray-500">The purple box has: <code class="bg-gray-200 rounded px-1">{{class}}</code></div>
</div>`,
      },
      {
        name: "Float",
        classes: [
          { name: "float-right", css: "float: right" },
          { name: "float-left", css: "float: left" },
          { name: "float-none", css: "float: none" },
          { name: "float-start", css: "float: inline-start" },
          { name: "float-end", css: "float: inline-end" },
          { name: "clear-left", css: "clear: left" },
          { name: "clear-right", css: "clear: right" },
          { name: "clear-both", css: "clear: both" },
          { name: "clear-none", css: "clear: none" },
        ],
        previewHtml: `<div class="p-4 min-h-[180px]">
  <div class="border-2 border-dashed border-gray-400 rounded-lg p-4 text-sm text-gray-600 leading-relaxed">
    <div class="{{class}} bg-violet-500 text-white rounded-lg w-20 h-20 flex items-center justify-center text-xs font-medium m-2 shadow-md">Float</div>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.</p>
  </div>
  <div class="mt-2 text-center text-xs text-gray-500">The purple box has: <code class="bg-gray-200 rounded px-1">{{class}}</code></div>
</div>`,
      },
      {
        name: "Z-Index",
        classes: [
          { name: "z-0", css: "z-index: 0" },
          { name: "z-10", css: "z-index: 10" },
          { name: "z-20", css: "z-index: 20" },
          { name: "z-30", css: "z-index: 30" },
          { name: "z-40", css: "z-index: 40" },
          { name: "z-50", css: "z-index: 50" },
          { name: "z-auto", css: "z-index: auto" },
          { name: "-z-10", css: "z-index: -10" },
        ],
        previewHtml: `<div class="p-4 min-h-[200px] flex items-center justify-center">
  <div class="relative h-[140px] w-[260px]">
    <div class="absolute top-0 left-0 w-24 h-24 bg-sky-500 rounded-lg shadow-lg flex items-center justify-center text-white text-xs font-medium z-10">z-10</div>
    <div class="absolute top-6 left-12 w-24 h-24 bg-violet-500 rounded-lg shadow-lg flex items-center justify-center text-white text-xs font-medium {{class}}">{{class}}</div>
    <div class="absolute top-12 left-24 w-24 h-24 bg-emerald-500 rounded-lg shadow-lg flex items-center justify-center text-white text-xs font-medium z-30">z-30</div>
  </div>
</div>`,
      },
      {
        name: "Overflow",
        classes: [
          { name: "overflow-auto", css: "overflow: auto" },
          { name: "overflow-hidden", css: "overflow: hidden" },
          { name: "overflow-clip", css: "overflow: clip" },
          { name: "overflow-visible", css: "overflow: visible" },
          { name: "overflow-scroll", css: "overflow: scroll" },
          { name: "overflow-x-auto", css: "overflow-x: auto" },
          { name: "overflow-y-auto", css: "overflow-y: auto" },
          { name: "overflow-x-hidden", css: "overflow-x: hidden" },
          { name: "overflow-y-hidden", css: "overflow-y: hidden" },
          { name: "overflow-x-scroll", css: "overflow-x: scroll" },
          { name: "overflow-y-scroll", css: "overflow-y: scroll" },
        ],
        previewHtml: `<div class="p-4 min-h-[200px] flex items-center justify-center">
  <div class="{{class}} w-48 h-32 border-2 border-dashed border-gray-400 rounded-lg bg-gray-50 p-3">
    <div class="text-sm text-gray-700 leading-relaxed">
      <p class="font-semibold text-violet-600 mb-1">Overflowing content</p>
      <p>This text is intentionally longer than the container to demonstrate overflow behavior. It keeps going and going to show how different overflow classes handle content that exceeds its container boundaries.</p>
      <div class="mt-2 bg-violet-100 rounded p-2 w-[300px] text-xs text-violet-700">This box is wider than the container (300px)</div>
    </div>
  </div>
</div>`,
      },
      {
        name: "Visibility",
        classes: [
          { name: "visible", css: "visibility: visible" },
          { name: "invisible", css: "visibility: hidden" },
          { name: "collapse", css: "visibility: collapse" },
        ],
        previewHtml: `<div class="p-4 min-h-[160px] flex items-center justify-center">
  <div class="flex gap-4 items-center">
    <div class="bg-sky-500 rounded-lg w-16 h-16 flex items-center justify-center text-white text-sm font-medium shadow">1</div>
    <div class="{{class}} bg-violet-500 rounded-lg w-16 h-16 flex items-center justify-center text-white text-sm font-medium shadow">2</div>
    <div class="bg-emerald-500 rounded-lg w-16 h-16 flex items-center justify-center text-white text-sm font-medium shadow">3</div>
  </div>
  <div class="mt-4 text-center text-xs text-gray-500">Box 2 has: <code class="bg-gray-200 rounded px-1">{{class}}</code> — notice it still takes up space when invisible</div>
</div>`,
      },
      {
        name: "Object Fit",
        classes: [
          { name: "object-contain", css: "object-fit: contain" },
          { name: "object-cover", css: "object-fit: cover" },
          { name: "object-fill", css: "object-fit: fill" },
          { name: "object-none", css: "object-fit: none" },
          { name: "object-scale-down", css: "object-fit: scale-down" },
        ],
        previewHtml: `<div class="p-4 min-h-[200px] flex items-center justify-center">
  <div class="border-2 border-dashed border-gray-400 rounded-lg w-48 h-36 overflow-hidden bg-gray-100">
    <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&h=200&fit=crop" alt="Landscape" class="{{class}} w-full h-full" />
  </div>
  <div class="ml-4 text-xs text-gray-500">
    <p>Container: 192×144px</p>
    <p>Image: 400×200px</p>
    <p class="mt-1 font-medium text-violet-600">{{class}}</p>
  </div>
</div>`,
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 2. SPACING
  // ─────────────────────────────────────────────
  {
    id: "spacing",
    previewType: "box",
    subcategories: [
      {
        name: "Padding",
        classes: [
          { name: "p-0", css: "padding: 0px" },
          { name: "p-px", css: "padding: 1px" },
          { name: "p-0.5", css: "padding: 0.125rem" },
          { name: "p-1", css: "padding: 0.25rem" },
          { name: "p-1.5", css: "padding: 0.375rem" },
          { name: "p-2", css: "padding: 0.5rem" },
          { name: "p-2.5", css: "padding: 0.625rem" },
          { name: "p-3", css: "padding: 0.75rem" },
          { name: "p-3.5", css: "padding: 0.875rem" },
          { name: "p-4", css: "padding: 1rem" },
          { name: "p-5", css: "padding: 1.25rem" },
          { name: "p-6", css: "padding: 1.5rem" },
          { name: "p-7", css: "padding: 1.75rem" },
          { name: "p-8", css: "padding: 2rem" },
          { name: "p-9", css: "padding: 2.25rem" },
          { name: "p-10", css: "padding: 2.5rem" },
          { name: "p-11", css: "padding: 2.75rem" },
          { name: "p-12", css: "padding: 3rem" },
          { name: "p-14", css: "padding: 3.5rem" },
          { name: "p-16", css: "padding: 4rem" },
          { name: "px-0", css: "padding-left: 0px; padding-right: 0px" },
          { name: "px-1", css: "padding-left: 0.25rem; padding-right: 0.25rem" },
          { name: "px-2", css: "padding-left: 0.5rem; padding-right: 0.5rem" },
          { name: "px-3", css: "padding-left: 0.75rem; padding-right: 0.75rem" },
          { name: "px-4", css: "padding-left: 1rem; padding-right: 1rem" },
          { name: "px-5", css: "padding-left: 1.25rem; padding-right: 1.25rem" },
          { name: "px-6", css: "padding-left: 1.5rem; padding-right: 1.5rem" },
          { name: "px-8", css: "padding-left: 2rem; padding-right: 2rem" },
          { name: "px-10", css: "padding-left: 2.5rem; padding-right: 2.5rem" },
          { name: "px-12", css: "padding-left: 3rem; padding-right: 3rem" },
          { name: "px-16", css: "padding-left: 4rem; padding-right: 4rem" },
          { name: "py-0", css: "padding-top: 0px; padding-bottom: 0px" },
          { name: "py-1", css: "padding-top: 0.25rem; padding-bottom: 0.25rem" },
          { name: "py-2", css: "padding-top: 0.5rem; padding-bottom: 0.5rem" },
          { name: "py-3", css: "padding-top: 0.75rem; padding-bottom: 0.75rem" },
          { name: "py-4", css: "padding-top: 1rem; padding-bottom: 1rem" },
          { name: "py-5", css: "padding-top: 1.25rem; padding-bottom: 1.25rem" },
          { name: "py-6", css: "padding-top: 1.5rem; padding-bottom: 1.5rem" },
          { name: "py-8", css: "padding-top: 2rem; padding-bottom: 2rem" },
          { name: "py-10", css: "padding-top: 2.5rem; padding-bottom: 2.5rem" },
          { name: "py-12", css: "padding-top: 3rem; padding-bottom: 3rem" },
          { name: "py-16", css: "padding-top: 4rem; padding-bottom: 4rem" },
          { name: "pt-0", css: "padding-top: 0px" },
          { name: "pt-1", css: "padding-top: 0.25rem" },
          { name: "pt-2", css: "padding-top: 0.5rem" },
          { name: "pt-4", css: "padding-top: 1rem" },
          { name: "pt-6", css: "padding-top: 1.5rem" },
          { name: "pt-8", css: "padding-top: 2rem" },
          { name: "pt-12", css: "padding-top: 3rem" },
          { name: "pt-16", css: "padding-top: 4rem" },
          { name: "pr-0", css: "padding-right: 0px" },
          { name: "pr-1", css: "padding-right: 0.25rem" },
          { name: "pr-2", css: "padding-right: 0.5rem" },
          { name: "pr-4", css: "padding-right: 1rem" },
          { name: "pr-6", css: "padding-right: 1.5rem" },
          { name: "pr-8", css: "padding-right: 2rem" },
          { name: "pb-0", css: "padding-bottom: 0px" },
          { name: "pb-1", css: "padding-bottom: 0.25rem" },
          { name: "pb-2", css: "padding-bottom: 0.5rem" },
          { name: "pb-4", css: "padding-bottom: 1rem" },
          { name: "pb-6", css: "padding-bottom: 1.5rem" },
          { name: "pb-8", css: "padding-bottom: 2rem" },
          { name: "pl-0", css: "padding-left: 0px" },
          { name: "pl-1", css: "padding-left: 0.25rem" },
          { name: "pl-2", css: "padding-left: 0.5rem" },
          { name: "pl-4", css: "padding-left: 1rem" },
          { name: "pl-6", css: "padding-left: 1.5rem" },
          { name: "pl-8", css: "padding-left: 2rem" },
        ],
        previewHtml: `<div class="p-6 flex items-center justify-center min-h-[260px]">
  <div class="relative">
    <div class="{{class}} bg-green-100 border-2 border-green-400 rounded-lg transition-all duration-300" style="min-width: 180px; min-height: 120px; display: flex; align-items: center; justify-content: center;">
      <div class="bg-sky-400 rounded text-white text-xs font-bold px-6 py-4 text-center" style="min-width:80px;">
        content
      </div>
    </div>
    <div class="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-mono text-green-600 font-semibold bg-green-50 px-2 py-0.5 rounded border border-green-300 whitespace-nowrap">padding</div>
  </div>
</div>
<div class="flex items-center justify-center gap-6 text-[11px] text-gray-500 pb-3">
  <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-sm bg-green-100 border border-green-400 inline-block"></span> padding</span>
  <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-sm bg-sky-400 inline-block"></span> content</span>
</div>`,
      },
      {
        name: "Margin",
        classes: [
          { name: "m-0", css: "margin: 0px" },
          { name: "m-px", css: "margin: 1px" },
          { name: "m-0.5", css: "margin: 0.125rem" },
          { name: "m-1", css: "margin: 0.25rem" },
          { name: "m-1.5", css: "margin: 0.375rem" },
          { name: "m-2", css: "margin: 0.5rem" },
          { name: "m-2.5", css: "margin: 0.625rem" },
          { name: "m-3", css: "margin: 0.75rem" },
          { name: "m-4", css: "margin: 1rem" },
          { name: "m-5", css: "margin: 1.25rem" },
          { name: "m-6", css: "margin: 1.5rem" },
          { name: "m-8", css: "margin: 2rem" },
          { name: "m-10", css: "margin: 2.5rem" },
          { name: "m-12", css: "margin: 3rem" },
          { name: "m-14", css: "margin: 3.5rem" },
          { name: "m-16", css: "margin: 4rem" },
          { name: "m-auto", css: "margin: auto" },
          { name: "-m-1", css: "margin: -0.25rem" },
          { name: "-m-2", css: "margin: -0.5rem" },
          { name: "-m-4", css: "margin: -1rem" },
          { name: "mx-0", css: "margin-left: 0px; margin-right: 0px" },
          { name: "mx-1", css: "margin-left: 0.25rem; margin-right: 0.25rem" },
          { name: "mx-2", css: "margin-left: 0.5rem; margin-right: 0.5rem" },
          { name: "mx-3", css: "margin-left: 0.75rem; margin-right: 0.75rem" },
          { name: "mx-4", css: "margin-left: 1rem; margin-right: 1rem" },
          { name: "mx-5", css: "margin-left: 1.25rem; margin-right: 1.25rem" },
          { name: "mx-6", css: "margin-left: 1.5rem; margin-right: 1.5rem" },
          { name: "mx-8", css: "margin-left: 2rem; margin-right: 2rem" },
          { name: "mx-auto", css: "margin-left: auto; margin-right: auto" },
          { name: "my-0", css: "margin-top: 0px; margin-bottom: 0px" },
          { name: "my-1", css: "margin-top: 0.25rem; margin-bottom: 0.25rem" },
          { name: "my-2", css: "margin-top: 0.5rem; margin-bottom: 0.5rem" },
          { name: "my-3", css: "margin-top: 0.75rem; margin-bottom: 0.75rem" },
          { name: "my-4", css: "margin-top: 1rem; margin-bottom: 1rem" },
          { name: "my-6", css: "margin-top: 1.5rem; margin-bottom: 1.5rem" },
          { name: "my-8", css: "margin-top: 2rem; margin-bottom: 2rem" },
          { name: "my-auto", css: "margin-top: auto; margin-bottom: auto" },
          { name: "mt-0", css: "margin-top: 0px" },
          { name: "mt-1", css: "margin-top: 0.25rem" },
          { name: "mt-2", css: "margin-top: 0.5rem" },
          { name: "mt-4", css: "margin-top: 1rem" },
          { name: "mt-6", css: "margin-top: 1.5rem" },
          { name: "mt-8", css: "margin-top: 2rem" },
          { name: "mt-12", css: "margin-top: 3rem" },
          { name: "mt-16", css: "margin-top: 4rem" },
          { name: "mt-auto", css: "margin-top: auto" },
          { name: "-mt-1", css: "margin-top: -0.25rem" },
          { name: "-mt-2", css: "margin-top: -0.5rem" },
          { name: "mr-0", css: "margin-right: 0px" },
          { name: "mr-1", css: "margin-right: 0.25rem" },
          { name: "mr-2", css: "margin-right: 0.5rem" },
          { name: "mr-4", css: "margin-right: 1rem" },
          { name: "mr-auto", css: "margin-right: auto" },
          { name: "mb-0", css: "margin-bottom: 0px" },
          { name: "mb-1", css: "margin-bottom: 0.25rem" },
          { name: "mb-2", css: "margin-bottom: 0.5rem" },
          { name: "mb-4", css: "margin-bottom: 1rem" },
          { name: "mb-6", css: "margin-bottom: 1.5rem" },
          { name: "mb-8", css: "margin-bottom: 2rem" },
          { name: "ml-0", css: "margin-left: 0px" },
          { name: "ml-1", css: "margin-left: 0.25rem" },
          { name: "ml-2", css: "margin-left: 0.5rem" },
          { name: "ml-4", css: "margin-left: 1rem" },
          { name: "ml-auto", css: "margin-left: auto" },
        ],
        previewHtml: `<div class="p-4 flex items-center justify-center min-h-[220px]">
  <div class="border-2 border-dashed border-amber-400 rounded-lg bg-amber-50 inline-block">
    <div class="{{class}} transition-all duration-300 bg-amber-200/60">
      <div class="bg-violet-500 text-white text-sm font-medium rounded px-4 py-3 text-center whitespace-nowrap">Content</div>
    </div>
  </div>
</div>
<div class="text-center text-xs text-gray-500 -mt-2 pb-2">
  <span class="inline-block bg-amber-200 w-3 h-3 rounded-sm align-middle mr-1 border border-amber-400"></span> = margin area
  <span class="ml-3 inline-block bg-violet-500 w-3 h-3 rounded-sm align-middle mr-1"></span> = element
  <span class="ml-3 inline-block border-2 border-dashed border-amber-400 w-3 h-3 rounded-sm align-middle mr-1"></span> = parent boundary
</div>`,
      },
      {
        name: "Space Between",
        classes: [
          { name: "space-x-0", css: "margin-left: 0px (on children)" },
          { name: "space-x-1", css: "margin-left: 0.25rem (on children)" },
          { name: "space-x-2", css: "margin-left: 0.5rem (on children)" },
          { name: "space-x-3", css: "margin-left: 0.75rem (on children)" },
          { name: "space-x-4", css: "margin-left: 1rem (on children)" },
          { name: "space-x-5", css: "margin-left: 1.25rem (on children)" },
          { name: "space-x-6", css: "margin-left: 1.5rem (on children)" },
          { name: "space-x-8", css: "margin-left: 2rem (on children)" },
          { name: "space-x-reverse", css: "--tw-space-x-reverse: 1" },
          { name: "space-y-0", css: "margin-top: 0px (on children)" },
          { name: "space-y-1", css: "margin-top: 0.25rem (on children)" },
          { name: "space-y-2", css: "margin-top: 0.5rem (on children)" },
          { name: "space-y-3", css: "margin-top: 0.75rem (on children)" },
          { name: "space-y-4", css: "margin-top: 1rem (on children)" },
          { name: "space-y-5", css: "margin-top: 1.25rem (on children)" },
          { name: "space-y-6", css: "margin-top: 1.5rem (on children)" },
          { name: "space-y-8", css: "margin-top: 2rem (on children)" },
          { name: "space-y-reverse", css: "--tw-space-y-reverse: 1" },
        ],
        previewHtml: `<div class="p-4 min-h-[220px]">
  <p class="text-xs text-gray-500 mb-3">Horizontal (space-x-*):</p>
  <div class="flex {{class}} mb-6">
    <div class="bg-violet-500 rounded-lg h-14 w-14 flex items-center justify-center text-white text-sm font-medium shrink-0">1</div>
    <div class="bg-sky-500 rounded-lg h-14 w-14 flex items-center justify-center text-white text-sm font-medium shrink-0">2</div>
    <div class="bg-emerald-500 rounded-lg h-14 w-14 flex items-center justify-center text-white text-sm font-medium shrink-0">3</div>
    <div class="bg-amber-500 rounded-lg h-14 w-14 flex items-center justify-center text-white text-sm font-medium shrink-0">4</div>
  </div>
  <p class="text-xs text-gray-500 mb-3">Vertical (space-y-*):</p>
  <div class="{{class}}">
    <div class="bg-violet-500 rounded-lg h-10 flex items-center justify-center text-white text-sm font-medium px-4">Item 1</div>
    <div class="bg-sky-500 rounded-lg h-10 flex items-center justify-center text-white text-sm font-medium px-4">Item 2</div>
    <div class="bg-emerald-500 rounded-lg h-10 flex items-center justify-center text-white text-sm font-medium px-4">Item 3</div>
  </div>
</div>`,
      },
      {
        name: "Gap",
        classes: [
          { name: "gap-0", css: "gap: 0px" },
          { name: "gap-px", css: "gap: 1px" },
          { name: "gap-0.5", css: "gap: 0.125rem" },
          { name: "gap-1", css: "gap: 0.25rem" },
          { name: "gap-1.5", css: "gap: 0.375rem" },
          { name: "gap-2", css: "gap: 0.5rem" },
          { name: "gap-2.5", css: "gap: 0.625rem" },
          { name: "gap-3", css: "gap: 0.75rem" },
          { name: "gap-4", css: "gap: 1rem" },
          { name: "gap-5", css: "gap: 1.25rem" },
          { name: "gap-6", css: "gap: 1.5rem" },
          { name: "gap-7", css: "gap: 1.75rem" },
          { name: "gap-8", css: "gap: 2rem" },
          { name: "gap-10", css: "gap: 2.5rem" },
          { name: "gap-12", css: "gap: 3rem" },
          { name: "gap-16", css: "gap: 4rem" },
          { name: "gap-x-0", css: "column-gap: 0px" },
          { name: "gap-x-1", css: "column-gap: 0.25rem" },
          { name: "gap-x-2", css: "column-gap: 0.5rem" },
          { name: "gap-x-4", css: "column-gap: 1rem" },
          { name: "gap-x-6", css: "column-gap: 1.5rem" },
          { name: "gap-x-8", css: "column-gap: 2rem" },
          { name: "gap-y-0", css: "row-gap: 0px" },
          { name: "gap-y-1", css: "row-gap: 0.25rem" },
          { name: "gap-y-2", css: "row-gap: 0.5rem" },
          { name: "gap-y-4", css: "row-gap: 1rem" },
          { name: "gap-y-6", css: "row-gap: 1.5rem" },
          { name: "gap-y-8", css: "row-gap: 2rem" },
        ],
        previewHtml: `<div class="p-4 min-h-[220px]">
  <p class="text-xs text-gray-500 mb-3">Flex container with gap:</p>
  <div class="flex flex-wrap {{class}} mb-6 p-3 border-2 border-dashed border-gray-300 rounded-lg">
    <div class="bg-violet-500 rounded-lg h-12 w-12 flex items-center justify-center text-white text-sm font-medium">1</div>
    <div class="bg-sky-500 rounded-lg h-12 w-12 flex items-center justify-center text-white text-sm font-medium">2</div>
    <div class="bg-emerald-500 rounded-lg h-12 w-12 flex items-center justify-center text-white text-sm font-medium">3</div>
    <div class="bg-amber-500 rounded-lg h-12 w-12 flex items-center justify-center text-white text-sm font-medium">4</div>
    <div class="bg-rose-500 rounded-lg h-12 w-12 flex items-center justify-center text-white text-sm font-medium">5</div>
    <div class="bg-cyan-500 rounded-lg h-12 w-12 flex items-center justify-center text-white text-sm font-medium">6</div>
  </div>
  <p class="text-xs text-gray-500 mb-3">Grid container (3 cols) with gap:</p>
  <div class="grid grid-cols-3 {{class}} p-3 border-2 border-dashed border-gray-300 rounded-lg">
    <div class="bg-violet-500 rounded h-10 flex items-center justify-center text-white text-xs font-medium">A</div>
    <div class="bg-sky-500 rounded h-10 flex items-center justify-center text-white text-xs font-medium">B</div>
    <div class="bg-emerald-500 rounded h-10 flex items-center justify-center text-white text-xs font-medium">C</div>
    <div class="bg-amber-500 rounded h-10 flex items-center justify-center text-white text-xs font-medium">D</div>
    <div class="bg-rose-500 rounded h-10 flex items-center justify-center text-white text-xs font-medium">E</div>
    <div class="bg-cyan-500 rounded h-10 flex items-center justify-center text-white text-xs font-medium">F</div>
  </div>
</div>`,
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 3. SIZING
  // ─────────────────────────────────────────────
  {
    id: "sizing",
    previewType: "box",
    subcategories: [
      {
        name: "Width",
        previewHtml: `<div class="p-4 min-h-[220px]">
  <div class="border-2 border-dashed border-gray-300 rounded-lg p-4" style="min-height:160px">
    <div class="relative">
      <div class="{{class}} bg-violet-500 rounded-lg h-12 transition-all duration-300 flex items-center justify-center overflow-hidden">
        <span class="text-white text-xs font-bold whitespace-nowrap px-2">{{class}}</span>
      </div>
      <div class="mt-1 flex items-center">
        <div class="flex-1 border-t-2 border-violet-400"></div>
        <span class="px-2 text-[10px] font-mono text-violet-500 whitespace-nowrap">width</span>
        <div class="flex-1 border-t-2 border-violet-400"></div>
      </div>
    </div>
    <div class="mt-4 text-[10px] text-gray-400 font-mono">Parent container = 100% width</div>
    <div class="mt-3 bg-gray-200 rounded h-8 flex items-center px-3 text-xs text-gray-500">Other content in the same container</div>
  </div>
</div>`,
        classes: [
          { name: "w-0", css: "width: 0px" },
          { name: "w-px", css: "width: 1px" },
          { name: "w-0.5", css: "width: 0.125rem" },
          { name: "w-1", css: "width: 0.25rem" },
          { name: "w-2", css: "width: 0.5rem" },
          { name: "w-3", css: "width: 0.75rem" },
          { name: "w-4", css: "width: 1rem" },
          { name: "w-5", css: "width: 1.25rem" },
          { name: "w-6", css: "width: 1.5rem" },
          { name: "w-8", css: "width: 2rem" },
          { name: "w-10", css: "width: 2.5rem" },
          { name: "w-12", css: "width: 3rem" },
          { name: "w-16", css: "width: 4rem" },
          { name: "w-20", css: "width: 5rem" },
          { name: "w-24", css: "width: 6rem" },
          { name: "w-32", css: "width: 8rem" },
          { name: "w-40", css: "width: 10rem" },
          { name: "w-48", css: "width: 12rem" },
          { name: "w-56", css: "width: 14rem" },
          { name: "w-64", css: "width: 16rem" },
          { name: "w-72", css: "width: 18rem" },
          { name: "w-80", css: "width: 20rem" },
          { name: "w-96", css: "width: 24rem" },
          { name: "w-auto", css: "width: auto" },
          { name: "w-1/2", css: "width: 50%" },
          { name: "w-1/3", css: "width: 33.333333%" },
          { name: "w-2/3", css: "width: 66.666667%" },
          { name: "w-1/4", css: "width: 25%" },
          { name: "w-2/4", css: "width: 50%" },
          { name: "w-3/4", css: "width: 75%" },
          { name: "w-1/5", css: "width: 20%" },
          { name: "w-2/5", css: "width: 40%" },
          { name: "w-3/5", css: "width: 60%" },
          { name: "w-4/5", css: "width: 80%" },
          { name: "w-1/6", css: "width: 16.666667%" },
          { name: "w-5/6", css: "width: 83.333333%" },
          { name: "w-full", css: "width: 100%" },
          { name: "w-screen", css: "width: 100vw" },
          { name: "w-svw", css: "width: 100svw" },
          { name: "w-lvw", css: "width: 100lvw" },
          { name: "w-dvw", css: "width: 100dvw" },
          { name: "w-min", css: "width: min-content" },
          { name: "w-max", css: "width: max-content" },
          { name: "w-fit", css: "width: fit-content" },
        ],
      },
      {
        name: "Height",
        previewHtml: `<div class="p-4 min-h-[240px] flex">
  <div class="border-2 border-dashed border-gray-300 rounded-lg p-4 flex gap-4 flex-1" style="height:200px">
    <div class="relative flex items-end">
      <div class="{{class}} bg-sky-500 rounded-lg w-16 transition-all duration-300 flex items-center justify-center overflow-hidden" style="min-width:64px">
        <span class="text-white text-[10px] font-bold [writing-mode:vertical-lr] whitespace-nowrap">{{class}}</span>
      </div>
      <div class="absolute -right-3 top-0 bottom-0 flex flex-col items-center">
        <div class="flex-1 border-l-2 border-sky-400"></div>
        <span class="text-[9px] font-mono text-sky-500 [writing-mode:vertical-lr] px-0.5">height</span>
        <div class="flex-1 border-l-2 border-sky-400"></div>
      </div>
    </div>
    <div class="flex-1 flex flex-col gap-2 ml-4">
      <div class="text-[10px] text-gray-400 font-mono">Parent = 200px tall</div>
      <div class="bg-gray-200 rounded flex-1 flex items-center px-3 text-xs text-gray-500">Sibling fills remaining</div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "h-0", css: "height: 0px" },
          { name: "h-px", css: "height: 1px" },
          { name: "h-0.5", css: "height: 0.125rem" },
          { name: "h-1", css: "height: 0.25rem" },
          { name: "h-2", css: "height: 0.5rem" },
          { name: "h-3", css: "height: 0.75rem" },
          { name: "h-4", css: "height: 1rem" },
          { name: "h-5", css: "height: 1.25rem" },
          { name: "h-6", css: "height: 1.5rem" },
          { name: "h-8", css: "height: 2rem" },
          { name: "h-10", css: "height: 2.5rem" },
          { name: "h-12", css: "height: 3rem" },
          { name: "h-16", css: "height: 4rem" },
          { name: "h-20", css: "height: 5rem" },
          { name: "h-24", css: "height: 6rem" },
          { name: "h-32", css: "height: 8rem" },
          { name: "h-40", css: "height: 10rem" },
          { name: "h-48", css: "height: 12rem" },
          { name: "h-56", css: "height: 14rem" },
          { name: "h-64", css: "height: 16rem" },
          { name: "h-72", css: "height: 18rem" },
          { name: "h-80", css: "height: 20rem" },
          { name: "h-96", css: "height: 24rem" },
          { name: "h-auto", css: "height: auto" },
          { name: "h-1/2", css: "height: 50%" },
          { name: "h-1/3", css: "height: 33.333333%" },
          { name: "h-2/3", css: "height: 66.666667%" },
          { name: "h-1/4", css: "height: 25%" },
          { name: "h-3/4", css: "height: 75%" },
          { name: "h-full", css: "height: 100%" },
          { name: "h-screen", css: "height: 100vh" },
          { name: "h-svh", css: "height: 100svh" },
          { name: "h-lvh", css: "height: 100lvh" },
          { name: "h-dvh", css: "height: 100dvh" },
          { name: "h-min", css: "height: min-content" },
          { name: "h-max", css: "height: max-content" },
          { name: "h-fit", css: "height: fit-content" },
        ],
      },
      {
        name: "Min-Width",
        previewHtml: `<div class="p-4 min-h-[200px]">
  <div class="border-2 border-dashed border-gray-300 rounded-lg p-4">
    <div class="text-[10px] text-gray-400 font-mono mb-3">Element tries to shrink, but min-width prevents it:</div>
    <div class="flex gap-3">
      <div class="{{class}} bg-emerald-500 rounded-lg h-14 transition-all duration-300 flex items-center justify-center shrink overflow-hidden" style="width:20px">
        <span class="text-white text-[10px] font-bold whitespace-nowrap px-2">{{class}}</span>
      </div>
      <div class="bg-gray-200 rounded-lg h-14 flex-1 flex items-center px-3 text-xs text-gray-500">Sibling takes remaining space</div>
    </div>
    <div class="mt-2 text-[10px] text-emerald-600 font-mono">The green box has width:20px but min-width overrides it</div>
  </div>
</div>`,
        classes: [
          { name: "min-w-0", css: "min-width: 0px" },
          { name: "min-w-full", css: "min-width: 100%" },
          { name: "min-w-min", css: "min-width: min-content" },
          { name: "min-w-max", css: "min-width: max-content" },
          { name: "min-w-fit", css: "min-width: fit-content" },
          { name: "min-w-xs", css: "min-width: 20rem" },
          { name: "min-w-sm", css: "min-width: 24rem" },
          { name: "min-w-md", css: "min-width: 28rem" },
          { name: "min-w-lg", css: "min-width: 32rem" },
          { name: "min-w-xl", css: "min-width: 36rem" },
        ],
      },
      {
        name: "Max-Width",
        previewHtml: `<div class="p-4 min-h-[200px]">
  <div class="border-2 border-dashed border-gray-300 rounded-lg p-4">
    <div class="text-[10px] text-gray-400 font-mono mb-3">Element wants to be 100% wide, but max-width constrains it:</div>
    <div class="{{class}} bg-amber-500 rounded-lg h-14 w-full transition-all duration-300 flex items-center justify-center overflow-hidden">
      <span class="text-white text-[10px] font-bold whitespace-nowrap px-2">{{class}}</span>
    </div>
    <div class="mt-1 flex items-center">
      <div class="flex-1 border-t-2 border-amber-400"></div>
      <span class="px-2 text-[10px] font-mono text-amber-600 whitespace-nowrap">constrained width</span>
      <div class="flex-1 border-t-2 border-amber-400"></div>
    </div>
    <div class="mt-2 bg-gray-200 rounded-lg h-8 w-full flex items-center px-3 text-xs text-gray-500">Reference: full-width element (no max-width)</div>
  </div>
</div>`,
        classes: [
          { name: "max-w-none", css: "max-width: none" },
          { name: "max-w-0", css: "max-width: 0px" },
          { name: "max-w-xs", css: "max-width: 20rem" },
          { name: "max-w-sm", css: "max-width: 24rem" },
          { name: "max-w-md", css: "max-width: 28rem" },
          { name: "max-w-lg", css: "max-width: 32rem" },
          { name: "max-w-xl", css: "max-width: 36rem" },
          { name: "max-w-2xl", css: "max-width: 42rem" },
          { name: "max-w-3xl", css: "max-width: 48rem" },
          { name: "max-w-4xl", css: "max-width: 56rem" },
          { name: "max-w-5xl", css: "max-width: 64rem" },
          { name: "max-w-6xl", css: "max-width: 72rem" },
          { name: "max-w-7xl", css: "max-width: 80rem" },
          { name: "max-w-full", css: "max-width: 100%" },
          { name: "max-w-min", css: "max-width: min-content" },
          { name: "max-w-max", css: "max-width: max-content" },
          { name: "max-w-fit", css: "max-width: fit-content" },
          { name: "max-w-prose", css: "max-width: 65ch" },
          { name: "max-w-screen-sm", css: "max-width: 640px" },
          { name: "max-w-screen-md", css: "max-width: 768px" },
          { name: "max-w-screen-lg", css: "max-width: 1024px" },
          { name: "max-w-screen-xl", css: "max-width: 1280px" },
          { name: "max-w-screen-2xl", css: "max-width: 1536px" },
        ],
      },
      {
        name: "Min-Height",
        previewHtml: `<div class="p-4 min-h-[220px] flex">
  <div class="border-2 border-dashed border-gray-300 rounded-lg p-4 flex gap-4 flex-1">
    <div class="{{class}} bg-rose-500 rounded-lg w-20 transition-all duration-300 flex items-center justify-center overflow-hidden" style="height:20px">
      <span class="text-white text-[10px] font-bold [writing-mode:vertical-lr] whitespace-nowrap">{{class}}</span>
    </div>
    <div class="flex-1 flex flex-col gap-2">
      <div class="text-[10px] text-gray-400 font-mono">Element has height:20px but min-height overrides it</div>
      <div class="bg-gray-200 rounded flex-1 flex items-center px-3 text-xs text-gray-500">Sibling for reference</div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "min-h-0", css: "min-height: 0px" },
          { name: "min-h-full", css: "min-height: 100%" },
          { name: "min-h-screen", css: "min-height: 100vh" },
          { name: "min-h-svh", css: "min-height: 100svh" },
          { name: "min-h-lvh", css: "min-height: 100lvh" },
          { name: "min-h-dvh", css: "min-height: 100dvh" },
          { name: "min-h-min", css: "min-height: min-content" },
          { name: "min-h-max", css: "min-height: max-content" },
          { name: "min-h-fit", css: "min-height: fit-content" },
        ],
      },
      {
        name: "Max-Height",
        previewHtml: `<div class="p-4 min-h-[220px] flex">
  <div class="border-2 border-dashed border-gray-300 rounded-lg p-4 flex gap-4 flex-1" style="height:200px">
    <div class="{{class}} bg-cyan-500 rounded-lg w-20 transition-all duration-300 flex items-start justify-center overflow-hidden" style="height:100%">
      <span class="text-white text-[10px] font-bold [writing-mode:vertical-lr] whitespace-nowrap py-2">{{class}}</span>
    </div>
    <div class="flex-1 flex flex-col gap-2">
      <div class="text-[10px] text-gray-400 font-mono">Element wants to be 100% tall but max-height constrains it</div>
      <div class="bg-gray-200 rounded flex-1 flex items-center px-3 text-xs text-gray-500">Parent is 200px tall</div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "max-h-none", css: "max-height: none" },
          { name: "max-h-0", css: "max-height: 0px" },
          { name: "max-h-full", css: "max-height: 100%" },
          { name: "max-h-screen", css: "max-height: 100vh" },
          { name: "max-h-svh", css: "max-height: 100svh" },
          { name: "max-h-lvh", css: "max-height: 100lvh" },
          { name: "max-h-dvh", css: "max-height: 100dvh" },
          { name: "max-h-min", css: "max-height: min-content" },
          { name: "max-h-max", css: "max-height: max-content" },
          { name: "max-h-fit", css: "max-height: fit-content" },
          { name: "max-h-96", css: "max-height: 24rem" },
          { name: "max-h-80", css: "max-height: 20rem" },
          { name: "max-h-64", css: "max-height: 16rem" },
          { name: "max-h-48", css: "max-height: 12rem" },
          { name: "max-h-40", css: "max-height: 10rem" },
          { name: "max-h-32", css: "max-height: 8rem" },
        ],
      },
      {
        name: "Size",
        previewHtml: `<div class="p-4 min-h-[220px] flex items-center justify-center">
  <div class="relative">
    <div class="{{class}} bg-violet-500 rounded-lg transition-all duration-300 flex items-center justify-center overflow-hidden">
      <span class="text-white text-[10px] font-bold whitespace-nowrap">{{class}}</span>
    </div>
    <div class="absolute -bottom-5 left-0 right-0 flex items-center">
      <div class="flex-1 border-t border-violet-400"></div>
      <span class="px-1 text-[9px] font-mono text-violet-500">w</span>
      <div class="flex-1 border-t border-violet-400"></div>
    </div>
    <div class="absolute top-0 -right-5 bottom-0 flex flex-col items-center">
      <div class="flex-1 border-l border-violet-400"></div>
      <span class="text-[9px] font-mono text-violet-500 [writing-mode:vertical-lr]">h</span>
      <div class="flex-1 border-l border-violet-400"></div>
    </div>
  </div>
</div>
<div class="text-center text-[11px] text-gray-500 pb-2">size-* sets both width and height equally</div>`,
        classes: [
          { name: "size-0", css: "width: 0px; height: 0px" },
          { name: "size-1", css: "width: 0.25rem; height: 0.25rem" },
          { name: "size-2", css: "width: 0.5rem; height: 0.5rem" },
          { name: "size-3", css: "width: 0.75rem; height: 0.75rem" },
          { name: "size-4", css: "width: 1rem; height: 1rem" },
          { name: "size-5", css: "width: 1.25rem; height: 1.25rem" },
          { name: "size-6", css: "width: 1.5rem; height: 1.5rem" },
          { name: "size-8", css: "width: 2rem; height: 2rem" },
          { name: "size-10", css: "width: 2.5rem; height: 2.5rem" },
          { name: "size-12", css: "width: 3rem; height: 3rem" },
          { name: "size-16", css: "width: 4rem; height: 4rem" },
          { name: "size-20", css: "width: 5rem; height: 5rem" },
          { name: "size-24", css: "width: 6rem; height: 6rem" },
          { name: "size-32", css: "width: 8rem; height: 8rem" },
          { name: "size-full", css: "width: 100%; height: 100%" },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 4. TYPOGRAPHY
  // ─────────────────────────────────────────────
  {
    id: "typography",
    previewType: "text",
    subcategories: [
      {
        name: "Font Family",
        classes: [
          { name: "font-sans", css: 'font-family: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"' },
          { name: "font-serif", css: 'font-family: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif' },
          { name: "font-mono", css: 'font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace' },
        ],
        previewHtml: `<div class="p-6 min-h-[200px] space-y-4">
  <div class="{{class}} text-2xl text-gray-800 transition-all duration-300">The quick brown fox jumps over the lazy dog</div>
  <div class="{{class}} text-base text-gray-600 transition-all duration-300">ABCDEFGHIJKLMNOPQRSTUVWXYZ</div>
  <div class="{{class}} text-base text-gray-600 transition-all duration-300">abcdefghijklmnopqrstuvwxyz</div>
  <div class="{{class}} text-base text-gray-600 transition-all duration-300">0123456789 !@#$%^&*()</div>
  <div class="mt-4 text-xs text-gray-400 font-mono">Applied: <code class="bg-gray-100 px-1.5 py-0.5 rounded">{{class}}</code></div>
</div>`,
      },
      {
        name: "Font Size",
        previewHtml: `<div class="p-6 min-h-[200px] flex items-center">
  <div class="w-full">
    <p class="{{class}} text-gray-800 transition-all duration-300 leading-tight">The quick brown fox</p>
    <div class="mt-4 flex items-center gap-3">
      <div class="{{class}} bg-violet-100 border border-violet-300 rounded px-3 py-1 text-violet-700 transition-all duration-300 leading-tight">Aa</div>
      <div class="text-xs text-gray-400 font-mono">{{class}}</div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "text-xs", css: "font-size: 0.75rem; line-height: 1rem" },
          { name: "text-sm", css: "font-size: 0.875rem; line-height: 1.25rem" },
          { name: "text-base", css: "font-size: 1rem; line-height: 1.5rem" },
          { name: "text-lg", css: "font-size: 1.125rem; line-height: 1.75rem" },
          { name: "text-xl", css: "font-size: 1.25rem; line-height: 1.75rem" },
          { name: "text-2xl", css: "font-size: 1.5rem; line-height: 2rem" },
          { name: "text-3xl", css: "font-size: 1.875rem; line-height: 2.25rem" },
          { name: "text-4xl", css: "font-size: 2.25rem; line-height: 2.5rem" },
          { name: "text-5xl", css: "font-size: 3rem; line-height: 1" },
          { name: "text-6xl", css: "font-size: 3.75rem; line-height: 1" },
          { name: "text-7xl", css: "font-size: 4.5rem; line-height: 1" },
          { name: "text-8xl", css: "font-size: 6rem; line-height: 1" },
          { name: "text-9xl", css: "font-size: 8rem; line-height: 1" },
        ],
      },
      {
        name: "Font Weight",
        previewHtml: `<div class="p-6 min-h-[200px]">
  <p class="{{class}} text-3xl text-gray-800 transition-all duration-300 mb-4">The quick brown fox</p>
  <p class="{{class}} text-base text-gray-600 transition-all duration-300 mb-6">jumps over the lazy dog. Pack my box with five dozen liquor jugs.</p>
  <div class="flex items-center gap-2">
    <div class="h-3 bg-gray-300 rounded-full flex-1 overflow-hidden"><div class="{{class}} h-full bg-violet-500 rounded-full transition-all duration-300" style="width: calc(var(--font-weight-pct, 44%) )"></div></div>
    <span class="text-xs font-mono text-gray-500">{{class}}</span>
  </div>
  <style>
    .font-thin { --font-weight-pct: 11%; } .font-extralight { --font-weight-pct: 22%; } .font-light { --font-weight-pct: 33%; }
    .font-normal { --font-weight-pct: 44%; } .font-medium { --font-weight-pct: 55%; } .font-semibold { --font-weight-pct: 66%; }
    .font-bold { --font-weight-pct: 77%; } .font-extrabold { --font-weight-pct: 88%; } .font-black { --font-weight-pct: 100%; }
  </style>
</div>`,
        classes: [
          { name: "font-thin", css: "font-weight: 100" },
          { name: "font-extralight", css: "font-weight: 200" },
          { name: "font-light", css: "font-weight: 300" },
          { name: "font-normal", css: "font-weight: 400" },
          { name: "font-medium", css: "font-weight: 500" },
          { name: "font-semibold", css: "font-weight: 600" },
          { name: "font-bold", css: "font-weight: 700" },
          { name: "font-extrabold", css: "font-weight: 800" },
          { name: "font-black", css: "font-weight: 900" },
        ],
      },
      {
        name: "Font Style",
        classes: [
          { name: "italic", css: "font-style: italic" },
          { name: "not-italic", css: "font-style: normal" },
        ],
        previewHtml: `<div class="p-6 min-h-[180px] space-y-4">
  <p class="{{class}} text-2xl text-gray-800 transition-all duration-300">The quick brown fox jumps over the lazy dog</p>
  <p class="{{class}} text-base text-gray-600 transition-all duration-300">Pack my box with five dozen liquor jugs. How vexingly quick daft zebras jump!</p>
  <div class="text-xs text-gray-400 font-mono mt-4">Applied: <code class="bg-gray-100 px-1.5 py-0.5 rounded">{{class}}</code></div>
</div>`,
      },
      {
        name: "Text Align",
        previewHtml: `<div class="p-6 min-h-[200px]">
  <div class="border-2 border-dashed border-gray-300 rounded-lg p-4 space-y-3">
    <p class="{{class}} text-lg font-semibold text-gray-800 transition-all duration-300">Heading Text</p>
    <p class="{{class}} text-sm text-gray-600 transition-all duration-300">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
    <p class="{{class}} text-xs text-gray-400 transition-all duration-300">A shorter line of text for contrast.</p>
    <div class="{{class}} transition-all duration-300"><span class="inline-block bg-violet-100 text-violet-700 text-xs px-3 py-1 rounded-full">Inline element</span></div>
  </div>
  <div class="mt-2 text-xs text-gray-400 font-mono text-center">All text inside has: <code class="bg-gray-100 px-1.5 py-0.5 rounded">{{class}}</code></div>
</div>`,
        classes: [
          { name: "text-left", css: "text-align: left" },
          { name: "text-center", css: "text-align: center" },
          { name: "text-right", css: "text-align: right" },
          { name: "text-justify", css: "text-align: justify" },
          { name: "text-start", css: "text-align: start" },
          { name: "text-end", css: "text-align: end" },
        ],
      },
      {
        name: "Text Color",
        previewHtml: `<div class="p-6 min-h-[180px] bg-white rounded-lg">
  <p class="{{class}} text-3xl font-bold transition-all duration-300 mb-3">Hello World</p>
  <p class="{{class}} text-base transition-all duration-300 mb-3">The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs.</p>
  <p class="{{class}} text-sm transition-all duration-300">0123456789 — ABCDEF</p>
  <div class="mt-4 text-xs text-gray-400 font-mono">Applied: <code class="bg-gray-100 px-1.5 py-0.5 rounded">{{class}}</code></div>
</div>`,
        classes: [
          { name: "text-inherit", css: "color: inherit" },
          { name: "text-current", css: "color: currentColor" },
          { name: "text-transparent", css: "color: transparent" },
          { name: "text-black", css: "color: #000" },
          { name: "text-white", css: "color: #fff" },
          { name: "text-slate-500", css: "color: var(--color-slate-500)" },
          { name: "text-gray-500", css: "color: var(--color-gray-500)" },
          { name: "text-zinc-500", css: "color: var(--color-zinc-500)" },
          { name: "text-red-500", css: "color: var(--color-red-500)" },
          { name: "text-orange-500", css: "color: var(--color-orange-500)" },
          { name: "text-amber-500", css: "color: var(--color-amber-500)" },
          { name: "text-yellow-500", css: "color: var(--color-yellow-500)" },
          { name: "text-lime-500", css: "color: var(--color-lime-500)" },
          { name: "text-green-500", css: "color: var(--color-green-500)" },
          { name: "text-emerald-500", css: "color: var(--color-emerald-500)" },
          { name: "text-teal-500", css: "color: var(--color-teal-500)" },
          { name: "text-cyan-500", css: "color: var(--color-cyan-500)" },
          { name: "text-sky-500", css: "color: var(--color-sky-500)" },
          { name: "text-blue-500", css: "color: var(--color-blue-500)" },
          { name: "text-indigo-500", css: "color: var(--color-indigo-500)" },
          { name: "text-violet-500", css: "color: var(--color-violet-500)" },
          { name: "text-purple-500", css: "color: var(--color-purple-500)" },
          { name: "text-fuchsia-500", css: "color: var(--color-fuchsia-500)" },
          { name: "text-pink-500", css: "color: var(--color-pink-500)" },
          { name: "text-rose-500", css: "color: var(--color-rose-500)" },
        ],
      },
      {
        name: "Text Decoration",
        previewHtml: `<div class="p-6 min-h-[180px] space-y-5">
  <p class="{{class}} text-2xl text-gray-800 transition-all duration-300">Decorated text heading</p>
  <p class="{{class}} text-base text-gray-600 transition-all duration-300">This paragraph shows the decoration style. Links often use <a class="text-blue-600">underline styles</a> for emphasis.</p>
  <div class="flex items-center gap-4">
    <span class="{{class}} text-lg text-violet-600 transition-all duration-300">Sample</span>
    <span class="{{class}} text-lg text-emerald-600 transition-all duration-300">Text</span>
    <span class="{{class}} text-lg text-amber-600 transition-all duration-300">Demo</span>
  </div>
  <div class="text-xs text-gray-400 font-mono">Applied: <code class="bg-gray-100 px-1.5 py-0.5 rounded">{{class}}</code></div>
</div>`,
        classes: [
          { name: "underline", css: "text-decoration-line: underline" },
          { name: "overline", css: "text-decoration-line: overline" },
          { name: "line-through", css: "text-decoration-line: line-through" },
          { name: "no-underline", css: "text-decoration-line: none" },
          { name: "decoration-solid", css: "text-decoration-style: solid" },
          { name: "decoration-double", css: "text-decoration-style: double" },
          { name: "decoration-dotted", css: "text-decoration-style: dotted" },
          { name: "decoration-dashed", css: "text-decoration-style: dashed" },
          { name: "decoration-wavy", css: "text-decoration-style: wavy" },
          { name: "decoration-auto", css: "text-decoration-thickness: auto" },
          { name: "decoration-from-font", css: "text-decoration-thickness: from-font" },
          { name: "decoration-0", css: "text-decoration-thickness: 0px" },
          { name: "decoration-1", css: "text-decoration-thickness: 1px" },
          { name: "decoration-2", css: "text-decoration-thickness: 2px" },
          { name: "decoration-4", css: "text-decoration-thickness: 4px" },
          { name: "decoration-8", css: "text-decoration-thickness: 8px" },
          { name: "underline-offset-auto", css: "text-underline-offset: auto" },
          { name: "underline-offset-0", css: "text-underline-offset: 0px" },
          { name: "underline-offset-1", css: "text-underline-offset: 1px" },
          { name: "underline-offset-2", css: "text-underline-offset: 2px" },
          { name: "underline-offset-4", css: "text-underline-offset: 4px" },
          { name: "underline-offset-8", css: "text-underline-offset: 8px" },
        ],
      },
      {
        name: "Text Transform",
        previewHtml: `<div class="p-6 min-h-[180px] space-y-4">
  <p class="{{class}} text-2xl text-gray-800 transition-all duration-300">The Quick Brown Fox</p>
  <p class="{{class}} text-base text-gray-600 transition-all duration-300">jumps over the lazy dog</p>
  <div class="mt-4 flex gap-3">
    <div class="{{class}} bg-violet-100 text-violet-700 text-sm px-4 py-2 rounded-lg transition-all duration-300">button label</div>
    <div class="{{class}} bg-sky-100 text-sky-700 text-sm px-4 py-2 rounded-lg transition-all duration-300">navigation link</div>
  </div>
  <div class="text-xs text-gray-400 font-mono mt-2">Applied: <code class="bg-gray-100 px-1.5 py-0.5 rounded">{{class}}</code></div>
</div>`,
        classes: [
          { name: "uppercase", css: "text-transform: uppercase" },
          { name: "lowercase", css: "text-transform: lowercase" },
          { name: "capitalize", css: "text-transform: capitalize" },
          { name: "normal-case", css: "text-transform: none" },
        ],
      },
      {
        name: "Line Height",
        previewHtml: `<div class="p-6 min-h-[220px]">
  <div class="relative border-2 border-dashed border-gray-300 rounded-lg p-4">
    <p class="{{class}} text-base text-gray-800 transition-all duration-300" style="background: repeating-linear-gradient(to bottom, rgba(139,92,246,0.06) 0px, rgba(139,92,246,0.06) 1px, transparent 1px, transparent 1.5em); background-size: 100% 1.5em;">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
  </div>
  <div class="mt-2 text-xs text-gray-400 font-mono text-center">Faint lines show baseline rhythm &middot; <code class="bg-gray-100 px-1.5 py-0.5 rounded">{{class}}</code></div>
</div>`,
        classes: [
          { name: "leading-none", css: "line-height: 1" },
          { name: "leading-tight", css: "line-height: 1.25" },
          { name: "leading-snug", css: "line-height: 1.375" },
          { name: "leading-normal", css: "line-height: 1.5" },
          { name: "leading-relaxed", css: "line-height: 1.625" },
          { name: "leading-loose", css: "line-height: 2" },
          { name: "leading-3", css: "line-height: 0.75rem" },
          { name: "leading-4", css: "line-height: 1rem" },
          { name: "leading-5", css: "line-height: 1.25rem" },
          { name: "leading-6", css: "line-height: 1.5rem" },
          { name: "leading-7", css: "line-height: 1.75rem" },
          { name: "leading-8", css: "line-height: 2rem" },
          { name: "leading-9", css: "line-height: 2.25rem" },
          { name: "leading-10", css: "line-height: 2.5rem" },
        ],
      },
      {
        name: "Letter Spacing",
        previewHtml: `<div class="p-6 min-h-[180px] space-y-4">
  <p class="{{class}} text-3xl font-semibold text-gray-800 transition-all duration-300">LETTER SPACING</p>
  <p class="{{class}} text-lg text-gray-600 transition-all duration-300">The quick brown fox jumps</p>
  <p class="{{class}} text-sm text-gray-500 uppercase transition-all duration-300">abcdefghijklmnopqrstuvwxyz</p>
  <div class="text-xs text-gray-400 font-mono mt-4">Applied: <code class="bg-gray-100 px-1.5 py-0.5 rounded">{{class}}</code></div>
</div>`,
        classes: [
          { name: "tracking-tighter", css: "letter-spacing: -0.05em" },
          { name: "tracking-tight", css: "letter-spacing: -0.025em" },
          { name: "tracking-normal", css: "letter-spacing: 0em" },
          { name: "tracking-wide", css: "letter-spacing: 0.025em" },
          { name: "tracking-wider", css: "letter-spacing: 0.05em" },
          { name: "tracking-widest", css: "letter-spacing: 0.1em" },
        ],
      },
      {
        name: "Text Overflow",
        previewHtml: `<div class="p-6 min-h-[180px] space-y-4">
  <div class="text-xs text-gray-400 font-mono mb-2">Fixed-width container (240px):</div>
  <div class="w-60 border-2 border-dashed border-gray-300 rounded-lg p-3 bg-gray-50">
    <p class="{{class}} text-sm text-gray-800 transition-all duration-300 overflow-hidden">This is a long text that will overflow its container to demonstrate text-overflow behavior</p>
  </div>
  <div class="w-60 border-2 border-dashed border-gray-300 rounded-lg p-3 bg-gray-50">
    <p class="{{class}} text-sm text-gray-800 transition-all duration-300 overflow-hidden">Another example with even more text content that definitely exceeds the container boundary</p>
  </div>
  <div class="text-xs text-gray-400 font-mono">Applied: <code class="bg-gray-100 px-1.5 py-0.5 rounded">{{class}}</code></div>
</div>`,
        classes: [
          { name: "truncate", css: "overflow: hidden; text-overflow: ellipsis; white-space: nowrap" },
          { name: "text-ellipsis", css: "text-overflow: ellipsis" },
          { name: "text-clip", css: "text-overflow: clip" },
        ],
      },
      {
        name: "Whitespace",
        previewHtml: `<div class="p-6 min-h-[200px]">
  <div class="w-72 border-2 border-dashed border-gray-300 rounded-lg p-4 bg-gray-50 overflow-auto">
    <p class="{{class}} text-sm text-gray-800 transition-all duration-300">This text has    multiple   spaces    and
line breaks in the
source    code.    It demonstrates
    how whitespace handling   works     differently.</p>
  </div>
  <div class="mt-3 text-xs text-gray-400 font-mono">Container is 288px wide &middot; <code class="bg-gray-100 px-1.5 py-0.5 rounded">{{class}}</code></div>
</div>`,
        classes: [
          { name: "whitespace-normal", css: "white-space: normal" },
          { name: "whitespace-nowrap", css: "white-space: nowrap" },
          { name: "whitespace-pre", css: "white-space: pre" },
          { name: "whitespace-pre-line", css: "white-space: pre-line" },
          { name: "whitespace-pre-wrap", css: "white-space: pre-wrap" },
          { name: "whitespace-break-spaces", css: "white-space: break-spaces" },
        ],
      },
      {
        name: "Word Break",
        previewHtml: `<div class="p-6 min-h-[200px]">
  <div class="w-60 border-2 border-dashed border-gray-300 rounded-lg p-4 bg-gray-50">
    <p class="{{class}} text-sm text-gray-800 transition-all duration-300">Thisisaverylongwordwithoutanyspaces andhereisanother superlongwordthatdefinitely cannotfitinthecontainer</p>
  </div>
  <div class="mt-4 w-60 border-2 border-dashed border-gray-300 rounded-lg p-4 bg-gray-50">
    <p class="{{class}} text-sm text-gray-800 transition-all duration-300">Normal text mixed with averylongURLlikestring https://example.com/very/long/path/that/overflows</p>
  </div>
  <div class="mt-3 text-xs text-gray-400 font-mono">Container is 240px wide &middot; <code class="bg-gray-100 px-1.5 py-0.5 rounded">{{class}}</code></div>
</div>`,
        classes: [
          { name: "break-normal", css: "overflow-wrap: normal; word-break: normal" },
          { name: "break-words", css: "overflow-wrap: break-word" },
          { name: "break-all", css: "word-break: break-all" },
          { name: "break-keep", css: "word-break: keep-all" },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 5. BACKGROUNDS
  // ─────────────────────────────────────────────
  {
    id: "backgrounds",
    previewType: "color",
    subcategories: [
      {
        name: "Background Color",
        previewHtml: `<div class="p-6 min-h-[220px]">
  <div class="{{class}} rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-all duration-300">
    <div class="px-4 py-3 border-b border-black/10 flex items-center justify-between text-sm font-medium text-gray-800">
      <span>Profile Card</span>
      <span class="text-xs opacity-70">bg-*</span>
    </div>
    <div class="p-5 space-y-3">
      <div class="w-12 h-12 rounded-full bg-white/70 border border-black/10"></div>
      <div class="space-y-2">
        <div class="h-3 rounded bg-white/70 w-2/3"></div>
        <div class="h-3 rounded bg-white/50 w-full"></div>
        <div class="h-3 rounded bg-white/50 w-4/5"></div>
      </div>
      <div class="inline-flex items-center rounded-full bg-black/10 px-3 py-1 text-xs text-gray-800">Call to action</div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "bg-inherit", css: "background-color: inherit" },
          { name: "bg-current", css: "background-color: currentColor" },
          { name: "bg-transparent", css: "background-color: transparent" },
          { name: "bg-black", css: "background-color: #000" },
          { name: "bg-white", css: "background-color: #fff" },
          { name: "bg-slate-50", css: "background-color: var(--color-slate-50)" },
          { name: "bg-slate-100", css: "background-color: var(--color-slate-100)" },
          { name: "bg-slate-200", css: "background-color: var(--color-slate-200)" },
          { name: "bg-slate-300", css: "background-color: var(--color-slate-300)" },
          { name: "bg-slate-400", css: "background-color: var(--color-slate-400)" },
          { name: "bg-slate-500", css: "background-color: var(--color-slate-500)" },
          { name: "bg-slate-600", css: "background-color: var(--color-slate-600)" },
          { name: "bg-slate-700", css: "background-color: var(--color-slate-700)" },
          { name: "bg-slate-800", css: "background-color: var(--color-slate-800)" },
          { name: "bg-slate-900", css: "background-color: var(--color-slate-900)" },
          { name: "bg-slate-950", css: "background-color: var(--color-slate-950)" },
          { name: "bg-red-500", css: "background-color: var(--color-red-500)" },
          { name: "bg-orange-500", css: "background-color: var(--color-orange-500)" },
          { name: "bg-amber-500", css: "background-color: var(--color-amber-500)" },
          { name: "bg-yellow-500", css: "background-color: var(--color-yellow-500)" },
          { name: "bg-lime-500", css: "background-color: var(--color-lime-500)" },
          { name: "bg-green-500", css: "background-color: var(--color-green-500)" },
          { name: "bg-emerald-500", css: "background-color: var(--color-emerald-500)" },
          { name: "bg-teal-500", css: "background-color: var(--color-teal-500)" },
          { name: "bg-cyan-500", css: "background-color: var(--color-cyan-500)" },
          { name: "bg-sky-500", css: "background-color: var(--color-sky-500)" },
          { name: "bg-blue-500", css: "background-color: var(--color-blue-500)" },
          { name: "bg-indigo-500", css: "background-color: var(--color-indigo-500)" },
          { name: "bg-violet-500", css: "background-color: var(--color-violet-500)" },
          { name: "bg-purple-500", css: "background-color: var(--color-purple-500)" },
          { name: "bg-fuchsia-500", css: "background-color: var(--color-fuchsia-500)" },
          { name: "bg-pink-500", css: "background-color: var(--color-pink-500)" },
          { name: "bg-rose-500", css: "background-color: var(--color-rose-500)" },
        ],
      },
      {
        name: "Gradient Direction",
        previewHtml: `<div class="p-6 min-h-[240px] flex items-center justify-center">
  <div class="relative w-full max-w-[420px]">
    <div class="{{class}} from-violet-500 via-sky-500 to-emerald-400 rounded-2xl h-40 shadow-lg transition-all duration-300"></div>
    <div class="absolute inset-x-0 -top-6 flex justify-center text-[10px] font-mono text-gray-500">top</div>
    <div class="absolute inset-y-0 -left-10 flex items-center text-[10px] font-mono text-gray-500">left</div>
    <div class="absolute inset-y-0 -right-10 flex items-center text-[10px] font-mono text-gray-500">right</div>
    <div class="absolute inset-x-0 -bottom-6 flex justify-center text-[10px] font-mono text-gray-500">bottom</div>
    <div class="absolute top-4 left-4 rounded bg-black/15 px-2 py-1 text-xs text-white">start</div>
    <div class="absolute bottom-4 right-4 rounded bg-black/15 px-2 py-1 text-xs text-white">end</div>
  </div>
</div>`,
        classes: [
          { name: "bg-linear-to-t", css: "background-image: linear-gradient(to top, var(--tw-gradient-stops))", isNew: true },
          { name: "bg-linear-to-tr", css: "background-image: linear-gradient(to top right, var(--tw-gradient-stops))", isNew: true },
          { name: "bg-linear-to-r", css: "background-image: linear-gradient(to right, var(--tw-gradient-stops))", isNew: true },
          { name: "bg-linear-to-br", css: "background-image: linear-gradient(to bottom right, var(--tw-gradient-stops))", isNew: true },
          { name: "bg-linear-to-b", css: "background-image: linear-gradient(to bottom, var(--tw-gradient-stops))", isNew: true },
          { name: "bg-linear-to-bl", css: "background-image: linear-gradient(to bottom left, var(--tw-gradient-stops))", isNew: true },
          { name: "bg-linear-to-l", css: "background-image: linear-gradient(to left, var(--tw-gradient-stops))", isNew: true },
          { name: "bg-linear-to-tl", css: "background-image: linear-gradient(to top left, var(--tw-gradient-stops))", isNew: true },
        ],
      },
      {
        name: "Gradient Color Stops",
        previewHtml: `<div class="p-6 min-h-[240px] flex items-center justify-center">
  <div class="w-full max-w-[420px] space-y-4">
    <div class="bg-linear-to-r {{class}} rounded-2xl h-32 shadow-lg transition-all duration-300"></div>
    <div class="flex items-center justify-between text-[10px] font-mono text-gray-500">
      <span>from</span>
      <span>via</span>
      <span>to</span>
    </div>
    <div class="h-2 rounded-full bg-gray-200 relative overflow-hidden">
      <div class="absolute inset-0 bg-linear-to-r {{class}}"></div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "from-red-500", css: "--tw-gradient-from: var(--color-red-500)" },
          { name: "from-blue-500", css: "--tw-gradient-from: var(--color-blue-500)" },
          { name: "from-green-500", css: "--tw-gradient-from: var(--color-green-500)" },
          { name: "from-purple-500", css: "--tw-gradient-from: var(--color-purple-500)" },
          { name: "from-pink-500", css: "--tw-gradient-from: var(--color-pink-500)" },
          { name: "from-yellow-500", css: "--tw-gradient-from: var(--color-yellow-500)" },
          { name: "from-cyan-500", css: "--tw-gradient-from: var(--color-cyan-500)" },
          { name: "from-transparent", css: "--tw-gradient-from: transparent" },
          { name: "via-red-500", css: "--tw-gradient-via: var(--color-red-500)" },
          { name: "via-blue-500", css: "--tw-gradient-via: var(--color-blue-500)" },
          { name: "via-green-500", css: "--tw-gradient-via: var(--color-green-500)" },
          { name: "via-purple-500", css: "--tw-gradient-via: var(--color-purple-500)" },
          { name: "via-transparent", css: "--tw-gradient-via: transparent" },
          { name: "to-red-500", css: "--tw-gradient-to: var(--color-red-500)" },
          { name: "to-blue-500", css: "--tw-gradient-to: var(--color-blue-500)" },
          { name: "to-green-500", css: "--tw-gradient-to: var(--color-green-500)" },
          { name: "to-purple-500", css: "--tw-gradient-to: var(--color-purple-500)" },
          { name: "to-pink-500", css: "--tw-gradient-to: var(--color-pink-500)" },
          { name: "to-yellow-500", css: "--tw-gradient-to: var(--color-yellow-500)" },
          { name: "to-transparent", css: "--tw-gradient-to: transparent" },
        ],
      },
      {
        name: "Background Size",
        previewHtml: `<div class="p-6 min-h-[240px] flex items-center justify-center">
  <div class="w-full max-w-[420px]">
    <div class="{{class}} bg-center bg-no-repeat rounded-2xl border-2 border-dashed border-gray-300 h-44 transition-all duration-300"
      style="background-image:url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&h=500&fit=crop');">
    </div>
    <div class="mt-3 flex items-center justify-between text-[10px] font-mono text-gray-500">
      <span>Frame is fixed size</span>
      <span>{{class}}</span>
    </div>
  </div>
</div>`,
        classes: [
          { name: "bg-auto", css: "background-size: auto" },
          { name: "bg-cover", css: "background-size: cover" },
          { name: "bg-contain", css: "background-size: contain" },
        ],
      },
      {
        name: "Background Position",
        previewHtml: `<div class="p-6 min-h-[240px] flex items-center justify-center">
  <div class="w-full max-w-[420px]">
    <div class="{{class}} bg-no-repeat rounded-2xl border-2 border-dashed border-gray-300 h-44 transition-all duration-300"
      style="background-image:url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=900&h=500&fit=crop'); background-size: 170% auto;">
    </div>
    <div class="mt-3 grid grid-cols-3 gap-2 text-[10px] font-mono text-gray-500 text-center">
      <span>left/top</span>
      <span>center</span>
      <span>right/bottom</span>
    </div>
  </div>
</div>`,
        classes: [
          { name: "bg-bottom", css: "background-position: bottom" },
          { name: "bg-center", css: "background-position: center" },
          { name: "bg-left", css: "background-position: left" },
          { name: "bg-left-bottom", css: "background-position: left bottom" },
          { name: "bg-left-top", css: "background-position: left top" },
          { name: "bg-right", css: "background-position: right" },
          { name: "bg-right-bottom", css: "background-position: right bottom" },
          { name: "bg-right-top", css: "background-position: right top" },
          { name: "bg-top", css: "background-position: top" },
        ],
      },
      {
        name: "Background Repeat",
        previewHtml: `<div class="p-6 min-h-[240px] flex items-center justify-center">
  <div class="w-full max-w-[420px]">
    <div class="{{class}} rounded-2xl border-2 border-dashed border-gray-300 h-44 transition-all duration-300"
      style="background-image:
        radial-gradient(circle at center, rgba(139,92,246,.9) 0 8px, transparent 9px),
        radial-gradient(circle at center, rgba(14,165,233,.8) 0 8px, transparent 9px);
      background-size: 48px 48px, 48px 48px;
      background-position: 0 0, 24px 24px;">
    </div>
    <div class="mt-3 text-center text-[10px] font-mono text-gray-500">Tile pattern shows repeat behavior</div>
  </div>
</div>`,
        classes: [
          { name: "bg-repeat", css: "background-repeat: repeat" },
          { name: "bg-no-repeat", css: "background-repeat: no-repeat" },
          { name: "bg-repeat-x", css: "background-repeat: repeat-x" },
          { name: "bg-repeat-y", css: "background-repeat: repeat-y" },
          { name: "bg-repeat-round", css: "background-repeat: round" },
          { name: "bg-repeat-space", css: "background-repeat: space" },
        ],
      },
      {
        name: "Background Attachment",
        previewHtml: `<div class="p-6 min-h-[260px] flex items-center justify-center">
  <div class="w-full max-w-[420px] h-48 overflow-y-auto rounded-2xl border-2 border-dashed border-gray-300 {{class}} transition-all duration-300"
    style="background-image:url('https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=900&h=700&fit=crop'); background-size: cover; background-position:center;">
    <div class="space-y-3 p-4">
      <div class="rounded-xl bg-white/80 p-3 text-sm text-gray-700 shadow">Scroll to compare attachment behavior</div>
      <div class="rounded-xl bg-white/80 p-3 text-sm text-gray-700 shadow">Background stays fixed, scrolls, or moves with content</div>
      <div class="rounded-xl bg-white/80 p-3 text-sm text-gray-700 shadow">This tall content creates a scrollable scene</div>
      <div class="rounded-xl bg-white/80 p-3 text-sm text-gray-700 shadow">More content</div>
      <div class="rounded-xl bg-white/80 p-3 text-sm text-gray-700 shadow">Even more content</div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "bg-fixed", css: "background-attachment: fixed" },
          { name: "bg-local", css: "background-attachment: local" },
          { name: "bg-scroll", css: "background-attachment: scroll" },
        ],
      },
      {
        name: "Background Clip",
        previewHtml: `<div class="p-6 min-h-[260px]">
  <div class="space-y-5">
    <div class="{{class}} bg-linear-to-r from-violet-500 via-sky-500 to-emerald-400 border-[12px] border-amber-300 p-6 rounded-2xl transition-all duration-300">
      <div class="bg-white/70 rounded-lg px-4 py-3 text-gray-700 text-sm">Border / padding / content clipping demo</div>
    </div>
    <div class="{{class}} bg-linear-to-r from-violet-500 via-sky-500 to-emerald-400 text-4xl font-black text-transparent transition-all duration-300 w-fit">
      Tailwind
    </div>
    <div class="text-xs text-gray-400 font-mono">Top box shows border/padding/content clipping. Bottom text reveals bg-clip-text.</div>
  </div>
</div>`,
        classes: [
          { name: "bg-clip-border", css: "background-clip: border-box" },
          { name: "bg-clip-padding", css: "background-clip: padding-box" },
          { name: "bg-clip-content", css: "background-clip: content-box" },
          { name: "bg-clip-text", css: "background-clip: text" },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 6. BORDERS
  // ─────────────────────────────────────────────
  {
    id: "borders",
    previewType: "box",
    subcategories: [
      {
        name: "Border Width",
        previewHtml: `<div class="p-6 min-h-[260px] flex items-center justify-center">
  <div class="w-full max-w-lg">
    <div class="mb-3 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">
      <span>Border canvas</span>
      <span>{{class}}</span>
    </div>
    <div class="rounded-2xl border-2 border-dashed border-gray-300 bg-white p-6 shadow-sm">
      <div class="mx-auto {{class}} bg-blue-500 rounded-xl w-32 h-32 transition-all duration-300" style="border-style: solid; border-color: #334155;"></div>
    </div>
    <p class="mt-3 text-center text-xs text-gray-500">Width utilities adjust the stroke on the highlighted card.</p>
  </div>
</div>`,
        classes: [
          { name: "border", css: "border-width: 1px" },
          { name: "border-0", css: "border-width: 0px" },
          { name: "border-2", css: "border-width: 2px" },
          { name: "border-4", css: "border-width: 4px" },
          { name: "border-8", css: "border-width: 8px" },
          { name: "border-t", css: "border-top-width: 1px" },
          { name: "border-t-0", css: "border-top-width: 0px" },
          { name: "border-t-2", css: "border-top-width: 2px" },
          { name: "border-t-4", css: "border-top-width: 4px" },
          { name: "border-t-8", css: "border-top-width: 8px" },
          { name: "border-r", css: "border-right-width: 1px" },
          { name: "border-r-0", css: "border-right-width: 0px" },
          { name: "border-r-2", css: "border-right-width: 2px" },
          { name: "border-r-4", css: "border-right-width: 4px" },
          { name: "border-b", css: "border-bottom-width: 1px" },
          { name: "border-b-0", css: "border-bottom-width: 0px" },
          { name: "border-b-2", css: "border-bottom-width: 2px" },
          { name: "border-b-4", css: "border-bottom-width: 4px" },
          { name: "border-l", css: "border-left-width: 1px" },
          { name: "border-l-0", css: "border-left-width: 0px" },
          { name: "border-l-2", css: "border-left-width: 2px" },
          { name: "border-l-4", css: "border-left-width: 4px" },
        ],
      },
      {
        name: "Border Color",
        previewHtml: `<div class="p-6 min-h-[240px] flex items-center justify-center">
  <div class="w-full max-w-lg">
    <div class="mb-4 rounded-2xl border border-dashed border-gray-300 bg-white p-6 shadow-sm">
      <div class="mx-auto {{class}} rounded-2xl bg-linear-to-br from-white to-slate-50 w-40 h-28 transition-all duration-300 shadow-sm" style="border-width: 4px; border-style: solid;"></div>
    </div>
    <div class="grid grid-cols-3 gap-3 text-center text-[11px] text-gray-500">
      <div class="rounded-xl bg-red-50 px-3 py-2">Warm</div>
      <div class="rounded-xl bg-blue-50 px-3 py-2">Cool</div>
      <div class="rounded-xl bg-emerald-50 px-3 py-2">Accent</div>
    </div>
    <p class="mt-3 text-center text-xs text-gray-500">Color utilities keep the same stroke size and only change the border pigment.</p>
  </div>
</div>`,
        classes: [
          { name: "border-inherit", css: "border-color: inherit" },
          { name: "border-current", css: "border-color: currentColor" },
          { name: "border-transparent", css: "border-color: transparent" },
          { name: "border-black", css: "border-color: #000" },
          { name: "border-white", css: "border-color: #fff" },
          { name: "border-slate-200", css: "border-color: var(--color-slate-200)" },
          { name: "border-slate-300", css: "border-color: var(--color-slate-300)" },
          { name: "border-gray-200", css: "border-color: var(--color-gray-200)" },
          { name: "border-gray-300", css: "border-color: var(--color-gray-300)" },
          { name: "border-red-500", css: "border-color: var(--color-red-500)" },
          { name: "border-blue-500", css: "border-color: var(--color-blue-500)" },
          { name: "border-green-500", css: "border-color: var(--color-green-500)" },
          { name: "border-yellow-500", css: "border-color: var(--color-yellow-500)" },
          { name: "border-purple-500", css: "border-color: var(--color-purple-500)" },
          { name: "border-pink-500", css: "border-color: var(--color-pink-500)" },
        ],
      },
      {
        name: "Border Radius",
        previewHtml: `<div class="p-6 min-h-[250px] flex items-center justify-center">
  <div class="w-full max-w-lg">
    <div class="mb-4 rounded-2xl border border-dashed border-gray-300 bg-white p-6 shadow-sm">
      <div class="mx-auto {{class}} w-44 h-28 bg-linear-to-br from-violet-100 via-fuchsia-50 to-sky-100 transition-all duration-300 flex items-end justify-between p-4 overflow-hidden" style="border-width: 4px; border-style: solid; border-color: #c4b5fd;">
        <span class="rounded-full bg-white/80 px-2 py-1 text-[10px] font-semibold text-violet-700">Card</span>
        <span class="text-[10px] font-mono text-violet-500">{{class}}</span>
      </div>
    </div>
    <p class="text-center text-xs text-gray-500">Radius utilities reshape the corners while the card size stays fixed.</p>
  </div>
</div>`,
        classes: [
          { name: "rounded-none", css: "border-radius: 0px" },
          { name: "rounded-sm", css: "border-radius: 0.125rem" },
          { name: "rounded", css: "border-radius: 0.25rem" },
          { name: "rounded-md", css: "border-radius: 0.375rem" },
          { name: "rounded-lg", css: "border-radius: 0.5rem" },
          { name: "rounded-xl", css: "border-radius: 0.75rem" },
          { name: "rounded-2xl", css: "border-radius: 1rem" },
          { name: "rounded-3xl", css: "border-radius: 1.5rem" },
          { name: "rounded-full", css: "border-radius: 9999px" },
          { name: "rounded-t-none", css: "border-top-left-radius: 0px; border-top-right-radius: 0px" },
          { name: "rounded-t-sm", css: "border-top-left-radius: 0.125rem; border-top-right-radius: 0.125rem" },
          { name: "rounded-t", css: "border-top-left-radius: 0.25rem; border-top-right-radius: 0.25rem" },
          { name: "rounded-t-md", css: "border-top-left-radius: 0.375rem; border-top-right-radius: 0.375rem" },
          { name: "rounded-t-lg", css: "border-top-left-radius: 0.5rem; border-top-right-radius: 0.5rem" },
          { name: "rounded-t-xl", css: "border-top-left-radius: 0.75rem; border-top-right-radius: 0.75rem" },
          { name: "rounded-t-full", css: "border-top-left-radius: 9999px; border-top-right-radius: 9999px" },
          { name: "rounded-b-none", css: "border-bottom-left-radius: 0px; border-bottom-right-radius: 0px" },
          { name: "rounded-b", css: "border-bottom-left-radius: 0.25rem; border-bottom-right-radius: 0.25rem" },
          { name: "rounded-b-lg", css: "border-bottom-left-radius: 0.5rem; border-bottom-right-radius: 0.5rem" },
          { name: "rounded-b-full", css: "border-bottom-left-radius: 9999px; border-bottom-right-radius: 9999px" },
          { name: "rounded-l-none", css: "border-top-left-radius: 0px; border-bottom-left-radius: 0px" },
          { name: "rounded-l", css: "border-top-left-radius: 0.25rem; border-bottom-left-radius: 0.25rem" },
          { name: "rounded-l-lg", css: "border-top-left-radius: 0.5rem; border-bottom-left-radius: 0.5rem" },
          { name: "rounded-l-full", css: "border-top-left-radius: 9999px; border-bottom-left-radius: 9999px" },
          { name: "rounded-r-none", css: "border-top-right-radius: 0px; border-bottom-right-radius: 0px" },
          { name: "rounded-r", css: "border-top-right-radius: 0.25rem; border-bottom-right-radius: 0.25rem" },
          { name: "rounded-r-lg", css: "border-top-right-radius: 0.5rem; border-bottom-right-radius: 0.5rem" },
          { name: "rounded-r-full", css: "border-top-right-radius: 9999px; border-bottom-right-radius: 9999px" },
        ],
      },
      {
        name: "Border Style",
        previewHtml: `<div class="p-6 min-h-[240px] flex items-center justify-center">
  <div class="w-full max-w-lg">
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-6 shadow-sm">
      <div class="mx-auto {{class}} w-44 h-28 rounded-2xl bg-sky-50 transition-all duration-300 flex items-center justify-center" style="border-width: 4px; border-color: #0ea5e9;">
        <span class="text-sm font-semibold text-sky-700">Stroke style preview</span>
      </div>
    </div>
    <div class="mt-4 flex items-center justify-center gap-2 text-[11px] text-gray-500">
      <span class="rounded-full bg-gray-100 px-2.5 py-1">solid</span>
      <span class="rounded-full bg-gray-100 px-2.5 py-1">dashed</span>
      <span class="rounded-full bg-gray-100 px-2.5 py-1">double</span>
    </div>
  </div>
</div>`,
        classes: [
          { name: "border-solid", css: "border-style: solid" },
          { name: "border-dashed", css: "border-style: dashed" },
          { name: "border-dotted", css: "border-style: dotted" },
          { name: "border-double", css: "border-style: double" },
          { name: "border-hidden", css: "border-style: hidden" },
          { name: "border-none", css: "border-style: none" },
        ],
      },
      {
        name: "Divide Width",
        previewHtml: `<div class="p-6 min-h-[280px]">
  <div class="grid gap-5 lg:grid-cols-2">
    <div>
      <p class="mb-2 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Horizontal stack</p>
      <div class="flex {{class}} divide-slate-300 overflow-hidden rounded-2xl border border-dashed border-gray-300 bg-white shadow-sm">
        <div class="flex-1 bg-violet-100 px-4 py-6 text-center text-sm font-semibold text-violet-700">A</div>
        <div class="flex-1 bg-sky-100 px-4 py-6 text-center text-sm font-semibold text-sky-700">B</div>
        <div class="flex-1 bg-emerald-100 px-4 py-6 text-center text-sm font-semibold text-emerald-700">C</div>
      </div>
    </div>
    <div>
      <p class="mb-2 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Vertical stack</p>
      <div class="flex flex-col {{class}} divide-slate-300 overflow-hidden rounded-2xl border border-dashed border-gray-300 bg-white shadow-sm">
        <div class="bg-amber-100 px-4 py-4 text-center text-sm font-semibold text-amber-700">First item</div>
        <div class="bg-rose-100 px-4 py-4 text-center text-sm font-semibold text-rose-700">Second item</div>
        <div class="bg-cyan-100 px-4 py-4 text-center text-sm font-semibold text-cyan-700">Third item</div>
      </div>
    </div>
  </div>
  <p class="mt-4 text-center text-xs text-gray-500">Divide utilities add borders between siblings instead of around the outside edge.</p>
</div>`,
        classes: [
          { name: "divide-x-0", css: "border-left-width: 0px (on children)" },
          { name: "divide-x", css: "border-left-width: 1px (on children)" },
          { name: "divide-x-2", css: "border-left-width: 2px (on children)" },
          { name: "divide-x-4", css: "border-left-width: 4px (on children)" },
          { name: "divide-x-8", css: "border-left-width: 8px (on children)" },
          { name: "divide-y-0", css: "border-top-width: 0px (on children)" },
          { name: "divide-y", css: "border-top-width: 1px (on children)" },
          { name: "divide-y-2", css: "border-top-width: 2px (on children)" },
          { name: "divide-y-4", css: "border-top-width: 4px (on children)" },
          { name: "divide-y-8", css: "border-top-width: 8px (on children)" },
          { name: "divide-x-reverse", css: "--tw-divide-x-reverse: 1" },
          { name: "divide-y-reverse", css: "--tw-divide-y-reverse: 1" },
        ],
      },
      {
        name: "Ring Width",
        previewHtml: `<div class="p-6 min-h-[250px] flex items-center justify-center">
  <div class="w-full max-w-lg">
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-8 shadow-sm flex items-center justify-center">
      <button class="{{class}} ring-sky-400/50 ring-offset-4 ring-offset-white rounded-2xl bg-slate-900 px-6 py-4 text-sm font-semibold text-white transition-all duration-300">
        Focus ring
      </button>
    </div>
    <p class="mt-3 text-center text-xs text-gray-500">Ring width draws a halo outside the element without changing its layout.</p>
  </div>
</div>`,
        classes: [
          { name: "ring-0", css: "box-shadow: var(--tw-ring-inset) 0 0 0 0px var(--tw-ring-color)" },
          { name: "ring-1", css: "box-shadow: var(--tw-ring-inset) 0 0 0 1px var(--tw-ring-color)" },
          { name: "ring-2", css: "box-shadow: var(--tw-ring-inset) 0 0 0 2px var(--tw-ring-color)" },
          { name: "ring", css: "box-shadow: var(--tw-ring-inset) 0 0 0 3px var(--tw-ring-color)" },
          { name: "ring-4", css: "box-shadow: var(--tw-ring-inset) 0 0 0 4px var(--tw-ring-color)" },
          { name: "ring-8", css: "box-shadow: var(--tw-ring-inset) 0 0 0 8px var(--tw-ring-color)" },
        ],
      },
      {
        name: "Ring Position",
        previewHtml: `<div class="p-6 min-h-[250px] flex items-center justify-center">
  <div class="w-full max-w-lg">
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-8 shadow-sm flex items-center justify-center">
      <div class="{{class}} ring-4 ring-violet-400/60 ring-offset-4 ring-offset-white rounded-3xl bg-violet-100 px-8 py-8 text-center text-sm font-semibold text-violet-700 transition-all duration-300">
        Ring position
      </div>
    </div>
    <p class="mt-3 text-center text-xs text-gray-500">ring-inset pulls the halo inside the edge of the element.</p>
  </div>
</div>`,
        classes: [
          { name: "ring-inset", css: "--tw-ring-inset: inset" },
        ],
      },
      {
        name: "Ring Color",
        previewHtml: `<div class="p-6 min-h-[250px] flex items-center justify-center">
  <div class="w-full max-w-lg">
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-8 shadow-sm flex items-center justify-center">
      <button class="ring-4 ring-offset-4 ring-offset-white {{class}} rounded-2xl bg-white px-6 py-4 text-sm font-semibold text-slate-700 transition-all duration-300 shadow-sm">
        Ring color
      </button>
    </div>
    <p class="mt-3 text-center text-xs text-gray-500">Color utilities tint the ring while the width stays constant.</p>
  </div>
</div>`,
        classes: [
          { name: "ring-blue-500", css: "--tw-ring-color: var(--color-blue-500)" },
          { name: "ring-red-500", css: "--tw-ring-color: var(--color-red-500)" },
          { name: "ring-green-500", css: "--tw-ring-color: var(--color-green-500)" },
          { name: "ring-purple-500", css: "--tw-ring-color: var(--color-purple-500)" },
          { name: "ring-gray-300", css: "--tw-ring-color: var(--color-gray-300)" },
        ],
      },
      {
        name: "Outline Style",
        previewHtml: `<div class="p-6 min-h-[250px] flex items-center justify-center">
  <div class="w-full max-w-lg">
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-8 shadow-sm flex items-center justify-center">
      <button class="{{class}} rounded-2xl bg-amber-50 px-6 py-4 text-sm font-semibold text-amber-700 transition-all duration-300" style="outline-width: 4px; outline-color: #f59e0b; outline-offset: 6px;">
        Outline style
      </button>
    </div>
    <p class="mt-3 text-center text-xs text-gray-500">Outlines sit outside the element and do not affect layout or border radius.</p>
  </div>
</div>`,
        classes: [
          { name: "outline", css: "outline-style: solid" },
          { name: "outline-dashed", css: "outline-style: dashed" },
          { name: "outline-dotted", css: "outline-style: dotted" },
          { name: "outline-double", css: "outline-style: double" },
          { name: "outline-none", css: "outline: 2px solid transparent; outline-offset: 2px" },
        ],
      },
      {
        name: "Outline Width",
        previewHtml: `<div class="p-6 min-h-[250px] flex items-center justify-center">
  <div class="w-full max-w-lg">
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-8 shadow-sm flex items-center justify-center">
      <button class="{{class}} rounded-2xl bg-cyan-50 px-6 py-4 text-sm font-semibold text-cyan-700 transition-all duration-300" style="outline-style: solid; outline-color: #06b6d4; outline-offset: 6px;">
        Outline width
      </button>
    </div>
    <p class="mt-3 text-center text-xs text-gray-500">Width utilities change the thickness of the external focus frame.</p>
  </div>
</div>`,
        classes: [
          { name: "outline-0", css: "outline-width: 0px" },
          { name: "outline-1", css: "outline-width: 1px" },
          { name: "outline-2", css: "outline-width: 2px" },
          { name: "outline-4", css: "outline-width: 4px" },
          { name: "outline-8", css: "outline-width: 8px" },
        ],
      },
      {
        name: "Outline Offset",
        previewHtml: `<div class="p-6 min-h-[250px] flex items-center justify-center">
  <div class="w-full max-w-lg">
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-8 shadow-sm flex items-center justify-center">
      <button class="{{class}} rounded-2xl bg-emerald-50 px-6 py-4 text-sm font-semibold text-emerald-700 transition-all duration-300" style="outline-style: solid; outline-width: 4px; outline-color: #10b981;">
        Outline offset
      </button>
    </div>
    <p class="mt-3 text-center text-xs text-gray-500">Offset controls the gap between the element and its outline.</p>
  </div>
</div>`,
        classes: [
          { name: "outline-offset-0", css: "outline-offset: 0px" },
          { name: "outline-offset-1", css: "outline-offset: 1px" },
          { name: "outline-offset-2", css: "outline-offset: 2px" },
          { name: "outline-offset-4", css: "outline-offset: 4px" },
          { name: "outline-offset-8", css: "outline-offset: 8px" },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 7. EFFECTS
  // ─────────────────────────────────────────────
  {
    id: "effects",
    previewType: "box",
    subcategories: [
      {
        name: "Box Shadow",
        previewHtml: `<div class="p-6 min-h-[250px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">
      <span>Elevation demo</span>
      <span>{{class}}</span>
    </div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-6">
      <div class="mx-auto {{class}} w-44 rounded-2xl border border-slate-200 bg-white px-4 py-6 text-center transition-all duration-300">
        <div class="mx-auto mb-3 h-12 w-12 rounded-xl bg-blue-500"></div>
        <p class="text-sm font-semibold text-slate-800">UI Card</p>
        <p class="mt-1 text-xs text-slate-500">Change depth with shadow utilities</p>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "shadow-sm", css: "box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05)" },
          { name: "shadow", css: "box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)" },
          { name: "shadow-md", css: "box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)" },
          { name: "shadow-lg", css: "box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)" },
          { name: "shadow-xl", css: "box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" },
          { name: "shadow-2xl", css: "box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25)" },
          { name: "shadow-inner", css: "box-shadow: inset 0 2px 4px 0 rgb(0 0 0 / 0.05)" },
          { name: "shadow-none", css: "box-shadow: 0 0 #0000" },
        ],
      },
      {
        name: "Box Shadow Color",
        previewHtml: `<div class="p-6 min-h-[250px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-6">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div class="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-2xl {{class}} transition-all duration-300">
          <div class="mx-auto mb-2 h-10 w-10 rounded-full bg-slate-900"></div>
          <p class="text-sm font-semibold text-slate-800">Tinted shadow</p>
        </div>
        <div class="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-2xl shadow-black/20">
          <div class="mx-auto mb-2 h-10 w-10 rounded-full bg-slate-300"></div>
          <p class="text-sm font-semibold text-slate-600">Neutral reference</p>
        </div>
      </div>
    </div>
    <p class="mt-3 text-center text-xs text-gray-500">Color utilities tint an existing shadow; they do not create one by themselves.</p>
  </div>
</div>`,
        classes: [
          { name: "shadow-red-500", css: "--tw-shadow-color: var(--color-red-500)" },
          { name: "shadow-blue-500", css: "--tw-shadow-color: var(--color-blue-500)" },
          { name: "shadow-green-500", css: "--tw-shadow-color: var(--color-green-500)" },
          { name: "shadow-purple-500", css: "--tw-shadow-color: var(--color-purple-500)" },
          { name: "shadow-cyan-500", css: "--tw-shadow-color: var(--color-cyan-500)" },
          { name: "shadow-pink-500", css: "--tw-shadow-color: var(--color-pink-500)" },
          { name: "shadow-black/25", css: "--tw-shadow-color: rgb(0 0 0 / 0.25)" },
          { name: "shadow-black/50", css: "--tw-shadow-color: rgb(0 0 0 / 0.5)" },
        ],
      },
      {
        name: "Opacity",
        previewHtml: `<div class="p-6 min-h-[250px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-6">
      <div class="relative overflow-hidden rounded-2xl border border-slate-200 bg-linear-to-br from-violet-100 via-sky-100 to-emerald-100 p-8">
        <div class="absolute -left-6 -top-6 h-20 w-20 rounded-full bg-violet-500/40 blur-xl"></div>
        <div class="absolute -right-8 -bottom-8 h-24 w-24 rounded-full bg-cyan-500/40 blur-xl"></div>
        <div class="{{class}} relative rounded-xl bg-white/90 px-5 py-4 text-slate-800 shadow-lg transition-all duration-300">
          <p class="text-sm font-semibold">Opacity Layer</p>
          <p class="mt-1 text-xs text-slate-500">This panel fades with the selected opacity utility.</p>
        </div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "opacity-0", css: "opacity: 0" },
          { name: "opacity-5", css: "opacity: 0.05" },
          { name: "opacity-10", css: "opacity: 0.1" },
          { name: "opacity-15", css: "opacity: 0.15" },
          { name: "opacity-20", css: "opacity: 0.2" },
          { name: "opacity-25", css: "opacity: 0.25" },
          { name: "opacity-30", css: "opacity: 0.3" },
          { name: "opacity-40", css: "opacity: 0.4" },
          { name: "opacity-50", css: "opacity: 0.5" },
          { name: "opacity-60", css: "opacity: 0.6" },
          { name: "opacity-70", css: "opacity: 0.7" },
          { name: "opacity-75", css: "opacity: 0.75" },
          { name: "opacity-80", css: "opacity: 0.8" },
          { name: "opacity-90", css: "opacity: 0.9" },
          { name: "opacity-95", css: "opacity: 0.95" },
          { name: "opacity-100", css: "opacity: 1" },
        ],
      },
      {
        name: "Mix Blend Mode",
        previewHtml: `<div class="p-6 min-h-[260px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-6">
      <div class="relative h-40 overflow-hidden rounded-2xl bg-linear-to-r from-amber-300 via-fuchsia-400 to-sky-500">
        <div class="absolute inset-y-0 left-0 w-1/2 bg-emerald-400/70"></div>
        <div class="absolute inset-y-0 right-0 w-1/2 bg-violet-500/70"></div>
        <div class="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/90 {{class}} transition-all duration-300"></div>
        <div class="absolute left-1/2 top-2 -translate-x-1/2 rounded-full bg-black/50 px-2 py-1 text-[10px] font-mono text-white">{{class}}</div>
      </div>
    </div>
    <p class="mt-3 text-center text-xs text-gray-500">Blend mode is applied to the center circle against layered color bands.</p>
  </div>
</div>`,
        classes: [
          { name: "mix-blend-normal", css: "mix-blend-mode: normal" },
          { name: "mix-blend-multiply", css: "mix-blend-mode: multiply" },
          { name: "mix-blend-screen", css: "mix-blend-mode: screen" },
          { name: "mix-blend-overlay", css: "mix-blend-mode: overlay" },
          { name: "mix-blend-darken", css: "mix-blend-mode: darken" },
          { name: "mix-blend-lighten", css: "mix-blend-mode: lighten" },
          { name: "mix-blend-color-dodge", css: "mix-blend-mode: color-dodge" },
          { name: "mix-blend-color-burn", css: "mix-blend-mode: color-burn" },
          { name: "mix-blend-hard-light", css: "mix-blend-mode: hard-light" },
          { name: "mix-blend-soft-light", css: "mix-blend-mode: soft-light" },
          { name: "mix-blend-difference", css: "mix-blend-mode: difference" },
          { name: "mix-blend-exclusion", css: "mix-blend-mode: exclusion" },
          { name: "mix-blend-hue", css: "mix-blend-mode: hue" },
          { name: "mix-blend-saturation", css: "mix-blend-mode: saturation" },
          { name: "mix-blend-color", css: "mix-blend-mode: color" },
          { name: "mix-blend-luminosity", css: "mix-blend-mode: luminosity" },
          { name: "mix-blend-plus-lighter", css: "mix-blend-mode: plus-lighter" },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 8. FILTERS
  // ─────────────────────────────────────────────
  {
    id: "filters",
    previewType: "box",
    subcategories: [
      {
        name: "Blur",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[260px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Image filter preview</div>
    <div class="overflow-hidden rounded-2xl border border-dashed border-gray-300 bg-white p-4">
      <div class="relative h-40 overflow-hidden rounded-xl">
        <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&auto=format&fit=crop" alt="Abstract colors" class="h-full w-full object-cover {{class}} transition-all duration-300" />
        <div class="absolute bottom-2 left-2 rounded bg-black/55 px-2 py-1 text-[10px] font-mono text-white">{{class}}</div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "blur-none", css: "filter: blur(0)" },
          { name: "blur-sm", css: "filter: blur(4px)" },
          { name: "blur", css: "filter: blur(8px)" },
          { name: "blur-md", css: "filter: blur(12px)" },
          { name: "blur-lg", css: "filter: blur(16px)" },
          { name: "blur-xl", css: "filter: blur(24px)" },
          { name: "blur-2xl", css: "filter: blur(40px)" },
          { name: "blur-3xl", css: "filter: blur(64px)" },
        ],
      },
      {
        name: "Brightness",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[260px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Image filter preview</div>
    <div class="overflow-hidden rounded-2xl border border-dashed border-gray-300 bg-white p-4">
      <div class="relative h-40 overflow-hidden rounded-xl">
        <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&auto=format&fit=crop" alt="Abstract colors" class="h-full w-full object-cover {{class}} transition-all duration-300" />
        <div class="absolute bottom-2 left-2 rounded bg-black/55 px-2 py-1 text-[10px] font-mono text-white">{{class}}</div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "brightness-0", css: "filter: brightness(0)" },
          { name: "brightness-50", css: "filter: brightness(.5)" },
          { name: "brightness-75", css: "filter: brightness(.75)" },
          { name: "brightness-90", css: "filter: brightness(.9)" },
          { name: "brightness-95", css: "filter: brightness(.95)" },
          { name: "brightness-100", css: "filter: brightness(1)" },
          { name: "brightness-105", css: "filter: brightness(1.05)" },
          { name: "brightness-110", css: "filter: brightness(1.1)" },
          { name: "brightness-125", css: "filter: brightness(1.25)" },
          { name: "brightness-150", css: "filter: brightness(1.5)" },
          { name: "brightness-200", css: "filter: brightness(2)" },
        ],
      },
      {
        name: "Contrast",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[260px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Image filter preview</div>
    <div class="overflow-hidden rounded-2xl border border-dashed border-gray-300 bg-white p-4">
      <div class="relative h-40 overflow-hidden rounded-xl">
        <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&auto=format&fit=crop" alt="Abstract colors" class="h-full w-full object-cover {{class}} transition-all duration-300" />
        <div class="absolute bottom-2 left-2 rounded bg-black/55 px-2 py-1 text-[10px] font-mono text-white">{{class}}</div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "contrast-0", css: "filter: contrast(0)" },
          { name: "contrast-50", css: "filter: contrast(.5)" },
          { name: "contrast-75", css: "filter: contrast(.75)" },
          { name: "contrast-100", css: "filter: contrast(1)" },
          { name: "contrast-125", css: "filter: contrast(1.25)" },
          { name: "contrast-150", css: "filter: contrast(1.5)" },
          { name: "contrast-200", css: "filter: contrast(2)" },
        ],
      },
      {
        name: "Grayscale",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[260px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Image filter preview</div>
    <div class="overflow-hidden rounded-2xl border border-dashed border-gray-300 bg-white p-4">
      <div class="relative h-40 overflow-hidden rounded-xl">
        <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&auto=format&fit=crop" alt="Abstract colors" class="h-full w-full object-cover {{class}} transition-all duration-300" />
        <div class="absolute bottom-2 left-2 rounded bg-black/55 px-2 py-1 text-[10px] font-mono text-white">{{class}}</div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "grayscale-0", css: "filter: grayscale(0)" },
          { name: "grayscale", css: "filter: grayscale(100%)" },
        ],
      },
      {
        name: "Hue Rotate",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[260px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Image filter preview</div>
    <div class="overflow-hidden rounded-2xl border border-dashed border-gray-300 bg-white p-4">
      <div class="relative h-40 overflow-hidden rounded-xl">
        <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&auto=format&fit=crop" alt="Abstract colors" class="h-full w-full object-cover {{class}} transition-all duration-300" />
        <div class="absolute bottom-2 left-2 rounded bg-black/55 px-2 py-1 text-[10px] font-mono text-white">{{class}}</div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "hue-rotate-0", css: "filter: hue-rotate(0deg)" },
          { name: "hue-rotate-15", css: "filter: hue-rotate(15deg)" },
          { name: "hue-rotate-30", css: "filter: hue-rotate(30deg)" },
          { name: "hue-rotate-60", css: "filter: hue-rotate(60deg)" },
          { name: "hue-rotate-90", css: "filter: hue-rotate(90deg)" },
          { name: "hue-rotate-180", css: "filter: hue-rotate(180deg)" },
        ],
      },
      {
        name: "Invert",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[260px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Image filter preview</div>
    <div class="overflow-hidden rounded-2xl border border-dashed border-gray-300 bg-white p-4">
      <div class="relative h-40 overflow-hidden rounded-xl">
        <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&auto=format&fit=crop" alt="Abstract colors" class="h-full w-full object-cover {{class}} transition-all duration-300" />
        <div class="absolute bottom-2 left-2 rounded bg-black/55 px-2 py-1 text-[10px] font-mono text-white">{{class}}</div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "invert-0", css: "filter: invert(0)" },
          { name: "invert", css: "filter: invert(100%)" },
        ],
      },
      {
        name: "Saturate",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[260px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Image filter preview</div>
    <div class="overflow-hidden rounded-2xl border border-dashed border-gray-300 bg-white p-4">
      <div class="relative h-40 overflow-hidden rounded-xl">
        <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&auto=format&fit=crop" alt="Abstract colors" class="h-full w-full object-cover {{class}} transition-all duration-300" />
        <div class="absolute bottom-2 left-2 rounded bg-black/55 px-2 py-1 text-[10px] font-mono text-white">{{class}}</div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "saturate-0", css: "filter: saturate(0)" },
          { name: "saturate-50", css: "filter: saturate(.5)" },
          { name: "saturate-100", css: "filter: saturate(1)" },
          { name: "saturate-150", css: "filter: saturate(1.5)" },
          { name: "saturate-200", css: "filter: saturate(2)" },
        ],
      },
      {
        name: "Sepia",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[260px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Image filter preview</div>
    <div class="overflow-hidden rounded-2xl border border-dashed border-gray-300 bg-white p-4">
      <div class="relative h-40 overflow-hidden rounded-xl">
        <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&auto=format&fit=crop" alt="Abstract colors" class="h-full w-full object-cover {{class}} transition-all duration-300" />
        <div class="absolute bottom-2 left-2 rounded bg-black/55 px-2 py-1 text-[10px] font-mono text-white">{{class}}</div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "sepia-0", css: "filter: sepia(0)" },
          { name: "sepia", css: "filter: sepia(100%)" },
        ],
      },
      {
        name: "Drop Shadow",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[260px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Transparent-shape shadow</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-6">
      <div class="relative h-36 rounded-xl bg-linear-to-br from-slate-900 to-slate-700">
        <div class="absolute inset-0 grid place-items-center">
          <div class="{{class}} text-7xl transition-all duration-300" style="color: #22d3ee;">✦</div>
        </div>
        <div class="absolute bottom-2 left-2 rounded bg-black/50 px-2 py-1 text-[10px] font-mono text-white">{{class}}</div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "drop-shadow-sm", css: "filter: drop-shadow(0 1px 1px rgb(0 0 0 / 0.05))" },
          { name: "drop-shadow", css: "filter: drop-shadow(0 1px 2px rgb(0 0 0 / 0.1)) drop-shadow(0 1px 1px rgb(0 0 0 / 0.06))" },
          { name: "drop-shadow-md", css: "filter: drop-shadow(0 4px 3px rgb(0 0 0 / 0.07)) drop-shadow(0 2px 2px rgb(0 0 0 / 0.06))" },
          { name: "drop-shadow-lg", css: "filter: drop-shadow(0 10px 8px rgb(0 0 0 / 0.04)) drop-shadow(0 4px 3px rgb(0 0 0 / 0.1))" },
          { name: "drop-shadow-xl", css: "filter: drop-shadow(0 20px 13px rgb(0 0 0 / 0.03)) drop-shadow(0 8px 5px rgb(0 0 0 / 0.08))" },
          { name: "drop-shadow-2xl", css: "filter: drop-shadow(0 25px 25px rgb(0 0 0 / 0.15))" },
          { name: "drop-shadow-none", css: "filter: drop-shadow(0 0 #0000)" },
        ],
      },
      {
        name: "Backdrop Blur",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[270px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Backdrop filter layer</div>
    <div class="relative overflow-hidden rounded-2xl border border-dashed border-gray-300 bg-white p-4">
      <div class="relative h-44 overflow-hidden rounded-xl bg-linear-to-r from-fuchsia-500 via-violet-500 to-cyan-500">
        <div class="absolute -left-4 top-8 h-24 w-24 rounded-full bg-yellow-300/80"></div>
        <div class="absolute left-24 top-4 h-28 w-28 rounded-full bg-emerald-300/80"></div>
        <div class="absolute right-10 bottom-4 h-24 w-24 rounded-full bg-rose-300/80"></div>
        <div class="absolute inset-6 {{class}} rounded-2xl border border-white/40 bg-white/20 transition-all duration-300 flex items-center justify-center">
          <span class="rounded bg-black/45 px-2 py-1 text-[10px] font-mono text-white">{{class}}</span>
        </div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "backdrop-blur-none", css: "backdrop-filter: blur(0)" },
          { name: "backdrop-blur-sm", css: "backdrop-filter: blur(4px)" },
          { name: "backdrop-blur", css: "backdrop-filter: blur(8px)" },
          { name: "backdrop-blur-md", css: "backdrop-filter: blur(12px)" },
          { name: "backdrop-blur-lg", css: "backdrop-filter: blur(16px)" },
          { name: "backdrop-blur-xl", css: "backdrop-filter: blur(24px)" },
          { name: "backdrop-blur-2xl", css: "backdrop-filter: blur(40px)" },
          { name: "backdrop-blur-3xl", css: "backdrop-filter: blur(64px)" },
        ],
      },
      {
        name: "Backdrop Brightness",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[270px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Backdrop filter layer</div>
    <div class="relative overflow-hidden rounded-2xl border border-dashed border-gray-300 bg-white p-4">
      <div class="relative h-44 overflow-hidden rounded-xl bg-linear-to-r from-fuchsia-500 via-violet-500 to-cyan-500">
        <div class="absolute -left-4 top-8 h-24 w-24 rounded-full bg-yellow-300/80"></div>
        <div class="absolute left-24 top-4 h-28 w-28 rounded-full bg-emerald-300/80"></div>
        <div class="absolute right-10 bottom-4 h-24 w-24 rounded-full bg-rose-300/80"></div>
        <div class="absolute inset-6 {{class}} rounded-2xl border border-white/40 bg-white/20 transition-all duration-300 flex items-center justify-center">
          <span class="rounded bg-black/45 px-2 py-1 text-[10px] font-mono text-white">{{class}}</span>
        </div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "backdrop-brightness-0", css: "backdrop-filter: brightness(0)" },
          { name: "backdrop-brightness-50", css: "backdrop-filter: brightness(.5)" },
          { name: "backdrop-brightness-75", css: "backdrop-filter: brightness(.75)" },
          { name: "backdrop-brightness-100", css: "backdrop-filter: brightness(1)" },
          { name: "backdrop-brightness-125", css: "backdrop-filter: brightness(1.25)" },
          { name: "backdrop-brightness-150", css: "backdrop-filter: brightness(1.5)" },
          { name: "backdrop-brightness-200", css: "backdrop-filter: brightness(2)" },
        ],
      },
      {
        name: "Backdrop Contrast",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[270px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Backdrop filter layer</div>
    <div class="relative overflow-hidden rounded-2xl border border-dashed border-gray-300 bg-white p-4">
      <div class="relative h-44 overflow-hidden rounded-xl bg-linear-to-r from-fuchsia-500 via-violet-500 to-cyan-500">
        <div class="absolute -left-4 top-8 h-24 w-24 rounded-full bg-yellow-300/80"></div>
        <div class="absolute left-24 top-4 h-28 w-28 rounded-full bg-emerald-300/80"></div>
        <div class="absolute right-10 bottom-4 h-24 w-24 rounded-full bg-rose-300/80"></div>
        <div class="absolute inset-6 {{class}} rounded-2xl border border-white/40 bg-white/20 transition-all duration-300 flex items-center justify-center">
          <span class="rounded bg-black/45 px-2 py-1 text-[10px] font-mono text-white">{{class}}</span>
        </div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "backdrop-contrast-0", css: "backdrop-filter: contrast(0)" },
          { name: "backdrop-contrast-50", css: "backdrop-filter: contrast(.5)" },
          { name: "backdrop-contrast-75", css: "backdrop-filter: contrast(.75)" },
          { name: "backdrop-contrast-100", css: "backdrop-filter: contrast(1)" },
          { name: "backdrop-contrast-125", css: "backdrop-filter: contrast(1.25)" },
          { name: "backdrop-contrast-150", css: "backdrop-filter: contrast(1.5)" },
          { name: "backdrop-contrast-200", css: "backdrop-filter: contrast(2)" },
        ],
      },
      {
        name: "Backdrop Grayscale",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[270px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Backdrop filter layer</div>
    <div class="relative overflow-hidden rounded-2xl border border-dashed border-gray-300 bg-white p-4">
      <div class="relative h-44 overflow-hidden rounded-xl bg-linear-to-r from-fuchsia-500 via-violet-500 to-cyan-500">
        <div class="absolute -left-4 top-8 h-24 w-24 rounded-full bg-yellow-300/80"></div>
        <div class="absolute left-24 top-4 h-28 w-28 rounded-full bg-emerald-300/80"></div>
        <div class="absolute right-10 bottom-4 h-24 w-24 rounded-full bg-rose-300/80"></div>
        <div class="absolute inset-6 {{class}} rounded-2xl border border-white/40 bg-white/20 transition-all duration-300 flex items-center justify-center">
          <span class="rounded bg-black/45 px-2 py-1 text-[10px] font-mono text-white">{{class}}</span>
        </div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "backdrop-grayscale-0", css: "backdrop-filter: grayscale(0)" },
          { name: "backdrop-grayscale", css: "backdrop-filter: grayscale(100%)" },
        ],
      },
      {
        name: "Backdrop Invert",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[270px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Backdrop filter layer</div>
    <div class="relative overflow-hidden rounded-2xl border border-dashed border-gray-300 bg-white p-4">
      <div class="relative h-44 overflow-hidden rounded-xl bg-linear-to-r from-fuchsia-500 via-violet-500 to-cyan-500">
        <div class="absolute -left-4 top-8 h-24 w-24 rounded-full bg-yellow-300/80"></div>
        <div class="absolute left-24 top-4 h-28 w-28 rounded-full bg-emerald-300/80"></div>
        <div class="absolute right-10 bottom-4 h-24 w-24 rounded-full bg-rose-300/80"></div>
        <div class="absolute inset-6 {{class}} rounded-2xl border border-white/40 bg-white/20 transition-all duration-300 flex items-center justify-center">
          <span class="rounded bg-black/45 px-2 py-1 text-[10px] font-mono text-white">{{class}}</span>
        </div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "backdrop-invert-0", css: "backdrop-filter: invert(0)" },
          { name: "backdrop-invert", css: "backdrop-filter: invert(100%)" },
        ],
      },
      {
        name: "Backdrop Saturate",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[270px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Backdrop filter layer</div>
    <div class="relative overflow-hidden rounded-2xl border border-dashed border-gray-300 bg-white p-4">
      <div class="relative h-44 overflow-hidden rounded-xl bg-linear-to-r from-fuchsia-500 via-violet-500 to-cyan-500">
        <div class="absolute -left-4 top-8 h-24 w-24 rounded-full bg-yellow-300/80"></div>
        <div class="absolute left-24 top-4 h-28 w-28 rounded-full bg-emerald-300/80"></div>
        <div class="absolute right-10 bottom-4 h-24 w-24 rounded-full bg-rose-300/80"></div>
        <div class="absolute inset-6 {{class}} rounded-2xl border border-white/40 bg-white/20 transition-all duration-300 flex items-center justify-center">
          <span class="rounded bg-black/45 px-2 py-1 text-[10px] font-mono text-white">{{class}}</span>
        </div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "backdrop-saturate-0", css: "backdrop-filter: saturate(0)" },
          { name: "backdrop-saturate-50", css: "backdrop-filter: saturate(.5)" },
          { name: "backdrop-saturate-100", css: "backdrop-filter: saturate(1)" },
          { name: "backdrop-saturate-150", css: "backdrop-filter: saturate(1.5)" },
          { name: "backdrop-saturate-200", css: "backdrop-filter: saturate(2)" },
        ],
      },
      {
        name: "Backdrop Sepia",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[270px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Backdrop filter layer</div>
    <div class="relative overflow-hidden rounded-2xl border border-dashed border-gray-300 bg-white p-4">
      <div class="relative h-44 overflow-hidden rounded-xl bg-linear-to-r from-fuchsia-500 via-violet-500 to-cyan-500">
        <div class="absolute -left-4 top-8 h-24 w-24 rounded-full bg-yellow-300/80"></div>
        <div class="absolute left-24 top-4 h-28 w-28 rounded-full bg-emerald-300/80"></div>
        <div class="absolute right-10 bottom-4 h-24 w-24 rounded-full bg-rose-300/80"></div>
        <div class="absolute inset-6 {{class}} rounded-2xl border border-white/40 bg-white/20 transition-all duration-300 flex items-center justify-center">
          <span class="rounded bg-black/45 px-2 py-1 text-[10px] font-mono text-white">{{class}}</span>
        </div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "backdrop-sepia-0", css: "backdrop-filter: sepia(0)" },
          { name: "backdrop-sepia", css: "backdrop-filter: sepia(100%)" },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 9. TRANSITIONS & ANIMATION
  // ─────────────────────────────────────────────
  {
    id: "transitions",
    previewType: "box",
    subcategories: [
      {
        name: "Transition Property",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[280px]">
  <div class="mx-auto w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Hover the canvas to trigger state change</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="group block cursor-pointer">
        <div class="mb-4 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs">
          <span class="font-medium text-slate-600">Hover to animate</span>
          <span class="rounded-full bg-white px-2 py-1 font-mono text-[10px] text-slate-500">{{class}}</span>
        </div>
        <div class="relative h-24 rounded-xl bg-linear-to-r from-slate-100 to-slate-200 p-2">
          <div class="{{class}} duration-500 ease-in-out absolute left-2 top-2 h-20 w-20 rounded-xl bg-blue-500 opacity-80 shadow-sm transition-all group-hover:left-[calc(100%-5.5rem)] group-hover:rotate-12 group-hover:scale-110 group-hover:opacity-100 group-hover:bg-violet-500 group-hover:shadow-xl"></div>
        </div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "transition-none", css: "transition-property: none" },
          { name: "transition-all", css: "transition-property: all; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms" },
          { name: "transition", css: "transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms" },
          { name: "transition-colors", css: "transition-property: color, background-color, border-color, text-decoration-color, fill, stroke; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms" },
          { name: "transition-opacity", css: "transition-property: opacity; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms" },
          { name: "transition-shadow", css: "transition-property: box-shadow; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms" },
          { name: "transition-transform", css: "transition-property: transform; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms" },
        ],
      },
      {
        name: "Duration",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[280px]">
  <div class="mx-auto w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Duration comparison (hover ON/OFF)</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="group block cursor-pointer">
        <div class="mb-4 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs">
          <span class="font-medium text-slate-600">Transition speed</span>
          <span class="font-mono text-[10px] text-slate-500">{{class}}</span>
        </div>
        <div class="relative h-24 rounded-xl bg-linear-to-r from-slate-100 to-slate-200 p-2">
          <div class="{{class}} ease-in-out transition-all absolute left-2 top-2 h-20 w-20 rounded-xl bg-emerald-500 shadow-md group-hover:left-[calc(100%-5.5rem)] group-hover:bg-cyan-500 group-hover:rotate-6"></div>
        </div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "duration-0", css: "transition-duration: 0s" },
          { name: "duration-75", css: "transition-duration: 75ms" },
          { name: "duration-100", css: "transition-duration: 100ms" },
          { name: "duration-150", css: "transition-duration: 150ms" },
          { name: "duration-200", css: "transition-duration: 200ms" },
          { name: "duration-300", css: "transition-duration: 300ms" },
          { name: "duration-500", css: "transition-duration: 500ms" },
          { name: "duration-700", css: "transition-duration: 700ms" },
          { name: "duration-1000", css: "transition-duration: 1000ms" },
        ],
      },
      {
        name: "Timing Function",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[280px]">
  <div class="mx-auto w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Timing curve behavior</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="group block cursor-pointer">
        <div class="mb-4 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs">
          <span class="font-medium text-slate-600">Motion curve</span>
          <span class="font-mono text-[10px] text-slate-500">{{class}}</span>
        </div>
        <div class="relative h-24 rounded-xl bg-linear-to-r from-slate-100 to-slate-200 p-2">
          <div class="{{class}} transition-all duration-700 absolute left-2 top-2 h-20 w-20 rounded-xl bg-fuchsia-500 shadow-md group-hover:left-[calc(100%-5.5rem)] group-hover:bg-indigo-500"></div>
        </div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "ease-linear", css: "transition-timing-function: linear" },
          { name: "ease-in", css: "transition-timing-function: cubic-bezier(0.4, 0, 1, 1)" },
          { name: "ease-out", css: "transition-timing-function: cubic-bezier(0, 0, 0.2, 1)" },
          { name: "ease-in-out", css: "transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1)" },
        ],
      },
      {
        name: "Delay",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[280px]">
  <div class="mx-auto w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Delay before transition starts</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="group block cursor-pointer">
        <div class="mb-4 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs">
          <span class="font-medium text-slate-600">Wait time</span>
          <span class="font-mono text-[10px] text-slate-500">{{class}}</span>
        </div>
        <div class="relative h-24 rounded-xl bg-linear-to-r from-slate-100 to-slate-200 p-2">
          <div class="{{class}} transition-all duration-500 ease-in-out absolute left-2 top-2 h-20 w-20 rounded-xl bg-amber-500 shadow-md group-hover:left-[calc(100%-5.5rem)] group-hover:bg-rose-500"></div>
        </div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "delay-0", css: "transition-delay: 0s" },
          { name: "delay-75", css: "transition-delay: 75ms" },
          { name: "delay-100", css: "transition-delay: 100ms" },
          { name: "delay-150", css: "transition-delay: 150ms" },
          { name: "delay-200", css: "transition-delay: 200ms" },
          { name: "delay-300", css: "transition-delay: 300ms" },
          { name: "delay-500", css: "transition-delay: 500ms" },
          { name: "delay-700", css: "transition-delay: 700ms" },
          { name: "delay-1000", css: "transition-delay: 1000ms" },
        ],
      },
      {
        name: "Animation",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[260px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Continuous animation preview</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-6">
      <div class="grid grid-cols-3 gap-4 text-center">
        <div class="rounded-xl bg-slate-50 p-3">
          <div class="{{class}} mx-auto h-10 w-10 rounded-full bg-blue-500"></div>
          <p class="mt-2 text-[10px] font-mono text-slate-500">dot</p>
        </div>
        <div class="rounded-xl bg-slate-50 p-3">
          <div class="{{class}} mx-auto h-10 w-10 rounded-xl border-4 border-violet-500 border-t-transparent"></div>
          <p class="mt-2 text-[10px] font-mono text-slate-500">ring</p>
        </div>
        <div class="rounded-xl bg-slate-50 p-3">
          <div class="{{class}} mx-auto text-3xl leading-none text-emerald-500">✦</div>
          <p class="mt-2 text-[10px] font-mono text-slate-500">glyph</p>
        </div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "animate-none", css: "animation: none" },
          { name: "animate-spin", css: "animation: spin 1s linear infinite" },
          { name: "animate-ping", css: "animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite" },
          { name: "animate-pulse", css: "animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite" },
          { name: "animate-bounce", css: "animation: bounce 1s infinite" },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 10. TRANSFORMS
  // ─────────────────────────────────────────────
  {
    id: "transforms",
    previewType: "box",
    subcategories: [
      {
        name: "Scale",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[260px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Reference vs transformed</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-6">
      <div class="relative mx-auto h-36 w-52 rounded-xl bg-linear-to-br from-slate-100 to-slate-200">
        <div class="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-xl border-2 border-dashed border-slate-400/70 bg-white/70"></div>
        <div class="{{class}} absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-xl bg-blue-500/85 transition-all duration-300"></div>
      </div>
      <p class="mt-3 text-center text-xs text-slate-500">Selected scale utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "scale-0", css: "transform: scale(0)" },
          { name: "scale-50", css: "transform: scale(.5)" },
          { name: "scale-75", css: "transform: scale(.75)" },
          { name: "scale-90", css: "transform: scale(.9)" },
          { name: "scale-95", css: "transform: scale(.95)" },
          { name: "scale-100", css: "transform: scale(1)" },
          { name: "scale-105", css: "transform: scale(1.05)" },
          { name: "scale-110", css: "transform: scale(1.1)" },
          { name: "scale-125", css: "transform: scale(1.25)" },
          { name: "scale-150", css: "transform: scale(1.5)" },
          { name: "scale-x-0", css: "transform: scaleX(0)" },
          { name: "scale-x-50", css: "transform: scaleX(.5)" },
          { name: "scale-x-100", css: "transform: scaleX(1)" },
          { name: "scale-x-150", css: "transform: scaleX(1.5)" },
          { name: "scale-y-0", css: "transform: scaleY(0)" },
          { name: "scale-y-50", css: "transform: scaleY(.5)" },
          { name: "scale-y-100", css: "transform: scaleY(1)" },
          { name: "scale-y-150", css: "transform: scaleY(1.5)" },
        ],
      },
      {
        name: "Rotate",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[260px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Rotation around center origin</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-6">
      <div class="relative mx-auto h-36 w-52 rounded-xl bg-linear-to-br from-slate-100 to-slate-200">
        <div class="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-xl border-2 border-dashed border-slate-400/70 bg-white/70"></div>
        <div class="{{class}} absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-xl bg-violet-500/85 transition-all duration-300"></div>
      </div>
      <p class="mt-3 text-center text-xs text-slate-500">Selected rotate utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "rotate-0", css: "transform: rotate(0deg)" },
          { name: "rotate-1", css: "transform: rotate(1deg)" },
          { name: "rotate-2", css: "transform: rotate(2deg)" },
          { name: "rotate-3", css: "transform: rotate(3deg)" },
          { name: "rotate-6", css: "transform: rotate(6deg)" },
          { name: "rotate-12", css: "transform: rotate(12deg)" },
          { name: "rotate-45", css: "transform: rotate(45deg)" },
          { name: "rotate-90", css: "transform: rotate(90deg)" },
          { name: "rotate-180", css: "transform: rotate(180deg)" },
          { name: "-rotate-1", css: "transform: rotate(-1deg)" },
          { name: "-rotate-2", css: "transform: rotate(-2deg)" },
          { name: "-rotate-3", css: "transform: rotate(-3deg)" },
          { name: "-rotate-6", css: "transform: rotate(-6deg)" },
          { name: "-rotate-12", css: "transform: rotate(-12deg)" },
          { name: "-rotate-45", css: "transform: rotate(-45deg)" },
          { name: "-rotate-90", css: "transform: rotate(-90deg)" },
          { name: "-rotate-180", css: "transform: rotate(-180deg)" },
        ],
      },
      {
        name: "Translate",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[260px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Position offset from baseline</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-6">
      <div class="relative mx-auto h-36 w-60 rounded-xl bg-linear-to-br from-slate-100 to-slate-200">
        <div class="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-xl border-2 border-dashed border-slate-400/70 bg-white/70"></div>
        <div class="{{class}} absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-xl bg-emerald-500/85 transition-all duration-300"></div>
      </div>
      <p class="mt-3 text-center text-xs text-slate-500">Selected translate utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "translate-x-0", css: "transform: translateX(0px)" },
          { name: "translate-x-px", css: "transform: translateX(1px)" },
          { name: "translate-x-1", css: "transform: translateX(0.25rem)" },
          { name: "translate-x-2", css: "transform: translateX(0.5rem)" },
          { name: "translate-x-4", css: "transform: translateX(1rem)" },
          { name: "translate-x-6", css: "transform: translateX(1.5rem)" },
          { name: "translate-x-8", css: "transform: translateX(2rem)" },
          { name: "translate-x-12", css: "transform: translateX(3rem)" },
          { name: "translate-x-16", css: "transform: translateX(4rem)" },
          { name: "translate-x-1/2", css: "transform: translateX(50%)" },
          { name: "translate-x-full", css: "transform: translateX(100%)" },
          { name: "-translate-x-1", css: "transform: translateX(-0.25rem)" },
          { name: "-translate-x-4", css: "transform: translateX(-1rem)" },
          { name: "-translate-x-1/2", css: "transform: translateX(-50%)" },
          { name: "-translate-x-full", css: "transform: translateX(-100%)" },
          { name: "translate-y-0", css: "transform: translateY(0px)" },
          { name: "translate-y-1", css: "transform: translateY(0.25rem)" },
          { name: "translate-y-2", css: "transform: translateY(0.5rem)" },
          { name: "translate-y-4", css: "transform: translateY(1rem)" },
          { name: "translate-y-6", css: "transform: translateY(1.5rem)" },
          { name: "translate-y-8", css: "transform: translateY(2rem)" },
          { name: "translate-y-1/2", css: "transform: translateY(50%)" },
          { name: "translate-y-full", css: "transform: translateY(100%)" },
          { name: "-translate-y-1", css: "transform: translateY(-0.25rem)" },
          { name: "-translate-y-4", css: "transform: translateY(-1rem)" },
          { name: "-translate-y-1/2", css: "transform: translateY(-50%)" },
          { name: "-translate-y-full", css: "transform: translateY(-100%)" },
        ],
      },
      {
        name: "Skew",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[260px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Skewing shape axes</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-6">
      <div class="relative mx-auto h-36 w-52 rounded-xl bg-linear-to-br from-slate-100 to-slate-200">
        <div class="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-xl border-2 border-dashed border-slate-400/70 bg-white/70"></div>
        <div class="{{class}} absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-xl bg-amber-500/85 transition-all duration-300"></div>
      </div>
      <p class="mt-3 text-center text-xs text-slate-500">Selected skew utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "skew-x-0", css: "transform: skewX(0deg)" },
          { name: "skew-x-1", css: "transform: skewX(1deg)" },
          { name: "skew-x-2", css: "transform: skewX(2deg)" },
          { name: "skew-x-3", css: "transform: skewX(3deg)" },
          { name: "skew-x-6", css: "transform: skewX(6deg)" },
          { name: "skew-x-12", css: "transform: skewX(12deg)" },
          { name: "-skew-x-1", css: "transform: skewX(-1deg)" },
          { name: "-skew-x-2", css: "transform: skewX(-2deg)" },
          { name: "-skew-x-6", css: "transform: skewX(-6deg)" },
          { name: "-skew-x-12", css: "transform: skewX(-12deg)" },
          { name: "skew-y-0", css: "transform: skewY(0deg)" },
          { name: "skew-y-1", css: "transform: skewY(1deg)" },
          { name: "skew-y-2", css: "transform: skewY(2deg)" },
          { name: "skew-y-3", css: "transform: skewY(3deg)" },
          { name: "skew-y-6", css: "transform: skewY(6deg)" },
          { name: "skew-y-12", css: "transform: skewY(12deg)" },
          { name: "-skew-y-1", css: "transform: skewY(-1deg)" },
          { name: "-skew-y-2", css: "transform: skewY(-2deg)" },
          { name: "-skew-y-6", css: "transform: skewY(-6deg)" },
          { name: "-skew-y-12", css: "transform: skewY(-12deg)" },
        ],
      },
      {
        name: "Transform Origin",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[280px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Origin changes pivot point</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-6">
      <div class="relative mx-auto h-40 w-56 rounded-xl bg-linear-to-br from-slate-100 to-slate-200">
        <div class="absolute inset-x-6 top-4 h-px bg-slate-300"></div>
        <div class="absolute inset-y-4 left-1/2 w-px -translate-x-1/2 bg-slate-300"></div>
        <div class="{{class}} absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-xl bg-rose-500/80 transition-all duration-300"></div>
      </div>
      <p class="mt-3 text-center text-xs text-slate-500">Rotate uses origin: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "origin-center", css: "transform-origin: center" },
          { name: "origin-top", css: "transform-origin: top" },
          { name: "origin-top-right", css: "transform-origin: top right" },
          { name: "origin-right", css: "transform-origin: right" },
          { name: "origin-bottom-right", css: "transform-origin: bottom right" },
          { name: "origin-bottom", css: "transform-origin: bottom" },
          { name: "origin-bottom-left", css: "transform-origin: bottom left" },
          { name: "origin-left", css: "transform-origin: left" },
          { name: "origin-top-left", css: "transform-origin: top left" },
        ],
      },
      {
        name: "3D Transforms",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[290px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">3D utility behavior</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-6">
      <div class="{{class}} relative mx-auto h-40 w-64 rounded-xl bg-linear-to-r from-slate-100 to-slate-200 transform-3d">
        <div class="absolute left-6 top-8 h-24 w-24 rounded-xl bg-cyan-500/85 text-white text-xs font-semibold grid place-items-center shadow-lg transform-[rotateY(28deg)]">
          front
        </div>
        <div class="{{class}} absolute right-6 top-8 h-24 w-24 rounded-xl bg-violet-500/80 text-white text-xs font-semibold grid place-items-center shadow-lg transform-[rotateX(18deg)_rotateY(-24deg)]">
          target
        </div>
      </div>
      <p class="mt-3 text-center text-xs text-slate-500">Selected 3D utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "perspective-dramatic", css: "perspective: 100px", isNew: true },
          { name: "perspective-near", css: "perspective: 300px", isNew: true },
          { name: "perspective-normal", css: "perspective: 500px", isNew: true },
          { name: "perspective-midrange", css: "perspective: 800px", isNew: true },
          { name: "perspective-far", css: "perspective: 1200px", isNew: true },
          { name: "perspective-none", css: "perspective: none", isNew: true },
          { name: "rotate-x-0", css: "transform: rotateX(0deg)", isNew: true },
          { name: "rotate-x-1", css: "transform: rotateX(1deg)", isNew: true },
          { name: "rotate-x-2", css: "transform: rotateX(2deg)", isNew: true },
          { name: "rotate-x-3", css: "transform: rotateX(3deg)", isNew: true },
          { name: "rotate-x-6", css: "transform: rotateX(6deg)", isNew: true },
          { name: "rotate-x-12", css: "transform: rotateX(12deg)", isNew: true },
          { name: "rotate-x-45", css: "transform: rotateX(45deg)", isNew: true },
          { name: "rotate-x-90", css: "transform: rotateX(90deg)", isNew: true },
          { name: "rotate-x-180", css: "transform: rotateX(180deg)", isNew: true },
          { name: "rotate-y-0", css: "transform: rotateY(0deg)", isNew: true },
          { name: "rotate-y-1", css: "transform: rotateY(1deg)", isNew: true },
          { name: "rotate-y-2", css: "transform: rotateY(2deg)", isNew: true },
          { name: "rotate-y-3", css: "transform: rotateY(3deg)", isNew: true },
          { name: "rotate-y-6", css: "transform: rotateY(6deg)", isNew: true },
          { name: "rotate-y-12", css: "transform: rotateY(12deg)", isNew: true },
          { name: "rotate-y-45", css: "transform: rotateY(45deg)", isNew: true },
          { name: "rotate-y-90", css: "transform: rotateY(90deg)", isNew: true },
          { name: "rotate-y-180", css: "transform: rotateY(180deg)", isNew: true },
          { name: "backface-visible", css: "backface-visibility: visible", isNew: true },
          { name: "backface-hidden", css: "backface-visibility: hidden", isNew: true },
          { name: "transform-3d", css: "transform-style: preserve-3d", isNew: true },
          { name: "transform-flat", css: "transform-style: flat", isNew: true },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 11. INTERACTIVITY
  // ─────────────────────────────────────────────
  {
    id: "interactivity",
    previewType: "box",
    subcategories: [
      {
        name: "Cursor",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[260px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Move pointer over demo area</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="{{class}} rounded-xl border border-slate-200 bg-linear-to-br from-slate-100 to-slate-200 p-6 transition-all duration-300">
        <div class="grid grid-cols-2 gap-3">
          <button class="rounded-lg bg-blue-500 px-3 py-2 text-xs font-semibold text-white">Action</button>
          <button class="rounded-lg bg-violet-500 px-3 py-2 text-xs font-semibold text-white">Secondary</button>
        </div>
        <p class="mt-4 text-xs text-slate-600">Cursor utility applied to this container: <span class="font-mono">{{class}}</span></p>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "cursor-auto", css: "cursor: auto" },
          { name: "cursor-default", css: "cursor: default" },
          { name: "cursor-pointer", css: "cursor: pointer" },
          { name: "cursor-wait", css: "cursor: wait" },
          { name: "cursor-text", css: "cursor: text" },
          { name: "cursor-move", css: "cursor: move" },
          { name: "cursor-help", css: "cursor: help" },
          { name: "cursor-not-allowed", css: "cursor: not-allowed" },
          { name: "cursor-none", css: "cursor: none" },
          { name: "cursor-context-menu", css: "cursor: context-menu" },
          { name: "cursor-progress", css: "cursor: progress" },
          { name: "cursor-cell", css: "cursor: cell" },
          { name: "cursor-crosshair", css: "cursor: crosshair" },
          { name: "cursor-vertical-text", css: "cursor: vertical-text" },
          { name: "cursor-alias", css: "cursor: alias" },
          { name: "cursor-copy", css: "cursor: copy" },
          { name: "cursor-no-drop", css: "cursor: no-drop" },
          { name: "cursor-grab", css: "cursor: grab" },
          { name: "cursor-grabbing", css: "cursor: grabbing" },
          { name: "cursor-all-scroll", css: "cursor: all-scroll" },
          { name: "cursor-col-resize", css: "cursor: col-resize" },
          { name: "cursor-row-resize", css: "cursor: row-resize" },
          { name: "cursor-zoom-in", css: "cursor: zoom-in" },
          { name: "cursor-zoom-out", css: "cursor: zoom-out" },
        ],
      },
      {
        name: "Pointer Events",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[260px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Hover test on target card</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="relative rounded-xl border border-slate-200 bg-slate-50 p-6">
        <button class="{{class}} w-full rounded-xl bg-amber-400 px-4 py-4 text-sm font-semibold text-amber-900 transition-all duration-300 hover:bg-rose-500 hover:text-white">
          Hover me (pointer-events utility applied)
        </button>
        <p class="mt-3 text-xs text-slate-600">With <span class="font-mono">pointer-events-none</span>, hover styles do not trigger on this element.</p>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "pointer-events-none", css: "pointer-events: none" },
          { name: "pointer-events-auto", css: "pointer-events: auto" },
        ],
      },
      {
        name: "Resize",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[280px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Drag bottom-right handle</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <textarea class="{{class}} h-32 w-full overflow-auto rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-700 transition-all duration-300" placeholder="Resize this area...&#10;&#10;Utility: {{class}}">This preview uses {{class}}.

Try dragging the resize handle in the corner.
      </textarea>
    </div>
  </div>
</div>`,
        classes: [
          { name: "resize-none", css: "resize: none" },
          { name: "resize-y", css: "resize: vertical" },
          { name: "resize-x", css: "resize: horizontal" },
          { name: "resize", css: "resize: both" },
        ],
      },
      {
        name: "Scroll Behavior",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[300px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Click jump links</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5 space-y-3">
      <div class="flex gap-2">
        <a href="#start" class="rounded bg-slate-100 px-2.5 py-1 text-xs text-slate-700">Start</a>
        <a href="#middle" class="rounded bg-slate-100 px-2.5 py-1 text-xs text-slate-700">Middle</a>
        <a href="#end" class="rounded bg-slate-100 px-2.5 py-1 text-xs text-slate-700">End</a>
      </div>
      <div class="{{class}} h-40 overflow-y-auto rounded-xl border border-slate-200 bg-linear-to-b from-slate-50 to-slate-100 p-3">
        <div id="start" class="rounded-lg bg-blue-100 p-3 text-xs text-blue-800">Start section</div>
        <div class="h-24"></div>
        <div id="middle" class="rounded-lg bg-violet-100 p-3 text-xs text-violet-800">Middle section</div>
        <div class="h-24"></div>
        <div id="end" class="rounded-lg bg-emerald-100 p-3 text-xs text-emerald-800">End section</div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "scroll-auto", css: "scroll-behavior: auto" },
          { name: "scroll-smooth", css: "scroll-behavior: smooth" },
        ],
      },
      {
        name: "Scroll Snap Type",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[300px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Horizontal snap container</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="{{class}} h-36 w-full snap-x snap-mandatory overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-3">
        <div class="flex w-max gap-3">
          <div class="snap-start h-28 w-40 rounded-lg bg-sky-200 p-3 text-xs font-semibold text-sky-800">Card 1</div>
          <div class="snap-start h-28 w-40 rounded-lg bg-violet-200 p-3 text-xs font-semibold text-violet-800">Card 2</div>
          <div class="snap-start h-28 w-40 rounded-lg bg-emerald-200 p-3 text-xs font-semibold text-emerald-800">Card 3</div>
        </div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "snap-none", css: "scroll-snap-type: none" },
          { name: "snap-x", css: "scroll-snap-type: x var(--tw-scroll-snap-strictness)" },
          { name: "snap-y", css: "scroll-snap-type: y var(--tw-scroll-snap-strictness)" },
          { name: "snap-both", css: "scroll-snap-type: both var(--tw-scroll-snap-strictness)" },
          { name: "snap-mandatory", css: "--tw-scroll-snap-strictness: mandatory" },
          { name: "snap-proximity", css: "--tw-scroll-snap-strictness: proximity" },
        ],
      },
      {
        name: "Scroll Snap Align",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[300px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Drag horizontal scroll</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="h-36 w-full snap-x snap-mandatory overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-3">
        <div class="flex w-max gap-3">
          <div class="{{class}} h-28 w-40 rounded-lg bg-amber-200 p-3 text-xs font-semibold text-amber-900">Aligned card A</div>
          <div class="{{class}} h-28 w-40 rounded-lg bg-rose-200 p-3 text-xs font-semibold text-rose-900">Aligned card B</div>
          <div class="{{class}} h-28 w-40 rounded-lg bg-cyan-200 p-3 text-xs font-semibold text-cyan-900">Aligned card C</div>
        </div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "snap-start", css: "scroll-snap-align: start" },
          { name: "snap-end", css: "scroll-snap-align: end" },
          { name: "snap-center", css: "scroll-snap-align: center" },
          { name: "snap-align-none", css: "scroll-snap-align: none" },
        ],
      },
      {
        name: "User Select",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[260px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Try selecting text</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="{{class}} rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-700 transition-all duration-300">
        <p class="text-sm leading-relaxed">
          This paragraph demonstrates text selection behavior. Apply different <span class="font-mono">select-*</span> utilities and try dragging across this text with your mouse.
        </p>
        <p class="mt-3 text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "select-none", css: "user-select: none" },
          { name: "select-text", css: "user-select: text" },
          { name: "select-all", css: "user-select: all" },
          { name: "select-auto", css: "user-select: auto" },
        ],
      },
      {
        name: "Touch Action",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[270px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Pan inside touch zone</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="{{class}} h-40 overflow-auto rounded-xl border border-slate-200 bg-linear-to-br from-slate-100 to-slate-200 p-3">
        <div class="h-64 w-[140%] rounded-lg bg-white/80 p-3 text-xs text-slate-700 shadow-sm">
          <p class="font-semibold text-slate-800">Touch action demo</p>
          <p class="mt-2">Utility applied to this scrollable zone:</p>
          <p class="mt-1 font-mono text-[11px]">{{class}}</p>
          <p class="mt-2 text-slate-500">On touch devices this controls how gestures like pan and pinch are handled.</p>
        </div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "touch-auto", css: "touch-action: auto" },
          { name: "touch-none", css: "touch-action: none" },
          { name: "touch-pan-x", css: "touch-action: pan-x" },
          { name: "touch-pan-left", css: "touch-action: pan-left" },
          { name: "touch-pan-right", css: "touch-action: pan-right" },
          { name: "touch-pan-y", css: "touch-action: pan-y" },
          { name: "touch-pan-up", css: "touch-action: pan-up" },
          { name: "touch-pan-down", css: "touch-action: pan-down" },
          { name: "touch-pinch-zoom", css: "touch-action: pinch-zoom" },
          { name: "touch-manipulation", css: "touch-action: manipulation" },
        ],
      },
      {
        name: "Appearance",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[260px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Native control rendering</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <label class="block text-xs font-semibold text-slate-600">Select input</label>
        <select class="{{class}} w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 transition-all duration-300">
          <option>Default option</option>
          <option>Alternative option</option>
        </select>
        <label class="inline-flex items-center gap-2 text-xs text-slate-600">
          <input class="{{class}} h-4 w-4 rounded border-slate-300 text-blue-500" type="checkbox" checked />
          Checkbox using same utility
        </label>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "appearance-none", css: "appearance: none" },
          { name: "appearance-auto", css: "appearance: auto" },
        ],
      },
      {
        name: "Will Change",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[270px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Preparation hint for browser</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="group relative h-36 rounded-xl border border-slate-200 bg-linear-to-r from-slate-100 to-slate-200 p-3">
        <div class="{{class}} absolute left-3 top-1/2 h-20 w-20 -translate-y-1/2 rounded-xl bg-indigo-500/90 shadow-md transition-all duration-500 group-hover:left-[calc(100%-5.75rem)] group-hover:rotate-6"></div>
        <div class="absolute right-3 top-3 rounded bg-white/80 px-2 py-1 text-[10px] font-mono text-slate-600">{{class}}</div>
      </div>
      <p class="mt-3 text-xs text-slate-500">will-change gives the browser a performance hint before change/animation occurs.</p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "will-change-auto", css: "will-change: auto" },
          { name: "will-change-scroll", css: "will-change: scroll-position" },
          { name: "will-change-contents", css: "will-change: contents" },
          { name: "will-change-transform", css: "will-change: transform" },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 12. TABLES
  // ─────────────────────────────────────────────
  {
    id: "tables",
    previewType: "custom",
    previewHtml: `<div class="p-6"><p class="text-sm text-slate-600">Tables & SVG preview</p></div>`,
    subcategories: [
      {
        name: "Border Collapse",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[280px] flex items-center justify-center">
  <div class="w-full max-w-2xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Table border model</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <table class="{{class}} w-full text-sm">
        <thead>
          <tr class="bg-slate-100">
            <th class="border border-slate-300 px-3 py-2 text-left font-semibold text-slate-700">Plan</th>
            <th class="border border-slate-300 px-3 py-2 text-left font-semibold text-slate-700">Users</th>
            <th class="border border-slate-300 px-3 py-2 text-left font-semibold text-slate-700">Price</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="border border-slate-300 px-3 py-2">Starter</td>
            <td class="border border-slate-300 px-3 py-2">3</td>
            <td class="border border-slate-300 px-3 py-2">$12</td>
          </tr>
          <tr>
            <td class="border border-slate-300 px-3 py-2">Pro</td>
            <td class="border border-slate-300 px-3 py-2">10</td>
            <td class="border border-slate-300 px-3 py-2">$29</td>
          </tr>
        </tbody>
      </table>
      <p class="mt-3 text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "border-collapse", css: "border-collapse: collapse" },
          { name: "border-separate", css: "border-collapse: separate" },
        ],
      },
      {
        name: "Border Spacing",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[280px] flex items-center justify-center">
  <div class="w-full max-w-2xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Spacing between cells (requires separate borders)</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <table class="border-separate {{class}} w-full text-sm">
        <thead>
          <tr>
            <th class="rounded-lg border border-slate-300 bg-slate-100 px-3 py-2 text-left font-semibold text-slate-700">Q1</th>
            <th class="rounded-lg border border-slate-300 bg-slate-100 px-3 py-2 text-left font-semibold text-slate-700">Q2</th>
            <th class="rounded-lg border border-slate-300 bg-slate-100 px-3 py-2 text-left font-semibold text-slate-700">Q3</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="rounded-lg border border-slate-300 bg-sky-50 px-3 py-2">120</td>
            <td class="rounded-lg border border-slate-300 bg-violet-50 px-3 py-2">134</td>
            <td class="rounded-lg border border-slate-300 bg-emerald-50 px-3 py-2">148</td>
          </tr>
        </tbody>
      </table>
      <p class="mt-3 text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "border-spacing-0", css: "border-spacing: 0px 0px" },
          { name: "border-spacing-1", css: "border-spacing: 0.25rem 0.25rem" },
          { name: "border-spacing-2", css: "border-spacing: 0.5rem 0.5rem" },
          { name: "border-spacing-4", css: "border-spacing: 1rem 1rem" },
          { name: "border-spacing-6", css: "border-spacing: 1.5rem 1.5rem" },
          { name: "border-spacing-8", css: "border-spacing: 2rem 2rem" },
          { name: "border-spacing-x-0", css: "border-spacing: 0px var(--tw-border-spacing-y)" },
          { name: "border-spacing-x-2", css: "border-spacing: 0.5rem var(--tw-border-spacing-y)" },
          { name: "border-spacing-x-4", css: "border-spacing: 1rem var(--tw-border-spacing-y)" },
          { name: "border-spacing-y-0", css: "border-spacing: var(--tw-border-spacing-x) 0px" },
          { name: "border-spacing-y-2", css: "border-spacing: var(--tw-border-spacing-x) 0.5rem" },
          { name: "border-spacing-y-4", css: "border-spacing: var(--tw-border-spacing-x) 1rem" },
        ],
      },
      {
        name: "Table Layout",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[290px] flex items-center justify-center">
  <div class="w-full max-w-2xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Auto vs fixed column sizing</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5 overflow-x-auto">
      <table class="{{class}} w-full min-w-[520px] text-sm">
        <thead>
          <tr class="bg-slate-100">
            <th class="border border-slate-300 px-3 py-2 text-left font-semibold text-slate-700">Feature</th>
            <th class="border border-slate-300 px-3 py-2 text-left font-semibold text-slate-700">Description</th>
            <th class="border border-slate-300 px-3 py-2 text-left font-semibold text-slate-700">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="border border-slate-300 px-3 py-2">Build time</td>
            <td class="border border-slate-300 px-3 py-2">Fast incremental compiler with optimized output and cache reuse across edits</td>
            <td class="border border-slate-300 px-3 py-2">Stable</td>
          </tr>
          <tr>
            <td class="border border-slate-300 px-3 py-2">Preview mode</td>
            <td class="border border-slate-300 px-3 py-2">Interactive examples with class toggles and generated code snippets</td>
            <td class="border border-slate-300 px-3 py-2">Beta</td>
          </tr>
        </tbody>
      </table>
      <p class="mt-3 text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "table-auto", css: "table-layout: auto" },
          { name: "table-fixed", css: "table-layout: fixed" },
        ],
      },
      {
        name: "Caption Side",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[280px] flex items-center justify-center">
  <div class="w-full max-w-2xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Caption placement</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <table class="w-full text-sm">
        <caption class="{{class}} mb-2 text-xs font-semibold text-blue-600">Quarterly Revenue Table</caption>
        <thead>
          <tr class="bg-slate-100">
            <th class="border border-slate-300 px-3 py-2 text-left font-semibold text-slate-700">Region</th>
            <th class="border border-slate-300 px-3 py-2 text-left font-semibold text-slate-700">Revenue</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="border border-slate-300 px-3 py-2">North</td>
            <td class="border border-slate-300 px-3 py-2">$42k</td>
          </tr>
          <tr>
            <td class="border border-slate-300 px-3 py-2">South</td>
            <td class="border border-slate-300 px-3 py-2">$37k</td>
          </tr>
        </tbody>
      </table>
      <p class="mt-3 text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "caption-top", css: "caption-side: top" },
          { name: "caption-bottom", css: "caption-side: bottom" },
        ],
      },
      {
        name: "Fill",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[280px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">SVG fill color</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-6">
      <div class="flex items-center justify-center gap-6">
        <svg viewBox="0 0 100 100" class="{{class}} h-24 w-24 transition-all duration-300" fill="currentColor">
          <circle cx="50" cy="50" r="34"></circle>
        </svg>
        <svg viewBox="0 0 100 100" class="{{class}} h-24 w-24 transition-all duration-300" fill="currentColor">
          <path d="M50 10 L90 90 H10 Z"></path>
        </svg>
      </div>
      <p class="mt-4 text-center text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "fill-none", css: "fill: none" },
          { name: "fill-current", css: "fill: currentColor" },
          { name: "fill-black", css: "fill: #000" },
          { name: "fill-white", css: "fill: #fff" },
          { name: "fill-red-500", css: "fill: var(--color-red-500)" },
          { name: "fill-blue-500", css: "fill: var(--color-blue-500)" },
          { name: "fill-green-500", css: "fill: var(--color-green-500)" },
          { name: "fill-yellow-500", css: "fill: var(--color-yellow-500)" },
          { name: "fill-purple-500", css: "fill: var(--color-purple-500)" },
        ],
      },
      {
        name: "Stroke",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[290px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">SVG stroke styling</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-6">
      <div class="grid grid-cols-2 gap-5">
        <svg viewBox="0 0 100 100" class="{{class}} h-24 w-24 transition-all duration-300" fill="none" stroke="currentColor" stroke-width="6">
          <circle cx="50" cy="50" r="34"></circle>
        </svg>
        <svg viewBox="0 0 100 100" class="{{class}} h-24 w-24 transition-all duration-300" fill="none" stroke="currentColor" stroke-width="6">
          <path d="M16 72 L40 48 L56 64 L84 36"></path>
        </svg>
      </div>
      <p class="mt-4 text-center text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "stroke-none", css: "stroke: none" },
          { name: "stroke-current", css: "stroke: currentColor" },
          { name: "stroke-0", css: "stroke-width: 0" },
          { name: "stroke-1", css: "stroke-width: 1" },
          { name: "stroke-2", css: "stroke-width: 2" },
          { name: "stroke-red-500", css: "stroke: var(--color-red-500)" },
          { name: "stroke-blue-500", css: "stroke: var(--color-blue-500)" },
          { name: "stroke-green-500", css: "stroke: var(--color-green-500)" },
          { name: "stroke-purple-500", css: "stroke: var(--color-purple-500)" },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 13. ACCESSIBILITY
  // ─────────────────────────────────────────────
  {
    id: "accessibility",
    previewType: "custom",
    previewHtml: `<div class="p-6"><span class="text-sm text-slate-600">Accessibility utility demo</span></div>`,
    subcategories: [
      {
        name: "Screen Readers",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[270px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Visual vs screen-reader text</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5 space-y-4">
      <button class="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">
        <span aria-hidden="true">Save changes</span>
        <span class="{{class}}">Settings are saved to your account</span>
      </button>
      <div class="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
        <p>Current utility: <span class="font-mono">{{class}}</span></p>
        <p class="mt-1">With <span class="font-mono">sr-only</span>, helper text is hidden visually but remains available to assistive technology.</p>
      </div>
      <label class="inline-flex items-center gap-2 text-sm text-slate-700">
        <input type="checkbox" class="h-4 w-4 rounded border-slate-300 text-blue-500" />
        <span class="{{class}}">Enable weekly email summary</span>
      </label>
    </div>
  </div>
</div>`,
        classes: [
          { name: "sr-only", css: "position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border-width: 0" },
          { name: "not-sr-only", css: "position: static; width: auto; height: auto; padding: 0; margin: 0; overflow: visible; clip: auto; white-space: normal" },
        ],
      },
      {
        name: "Forced Color Adjust",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[270px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">High-contrast override hint</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="{{class}} rounded-xl border border-slate-300 bg-linear-to-r from-violet-500 to-blue-500 p-4 text-white transition-all duration-300">
        <div class="flex items-center justify-between">
          <p class="text-sm font-semibold">Promotional Banner</p>
          <span class="rounded-full bg-white/20 px-2 py-1 text-[10px] font-mono">{{class}}</span>
        </div>
        <p class="mt-2 text-xs text-white/90">This utility controls whether user-agent forced-color adjustments can override authored colors.</p>
      </div>
      <p class="mt-3 text-xs text-slate-500">Best tested with OS/browser high-contrast modes enabled.</p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "forced-color-adjust-auto", css: "forced-color-adjust: auto" },
          { name: "forced-color-adjust-none", css: "forced-color-adjust: none" },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 14. NEW IN v4.2
  // ─────────────────────────────────────────────
  {
    id: "new-v4",
    previewType: "box",
    subcategories: [
      {
        name: "Logical Padding (Block/Inline)",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[300px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Logical padding with vertical writing mode</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="flex items-center justify-center">
        <div class="h-52 w-56 rounded-xl border border-slate-300 bg-slate-50 p-3 [writing-mode:vertical-rl]">
          <div class="{{class}} mx-auto rounded-lg border-2 border-violet-400 bg-violet-100 text-xs font-semibold text-violet-800 transition-all duration-300">
            Padding target
          </div>
        </div>
      </div>
      <p class="mt-3 text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "pbs-0", css: "padding-block-start: 0px", isNew: true },
          { name: "pbs-1", css: "padding-block-start: 0.25rem", isNew: true },
          { name: "pbs-2", css: "padding-block-start: 0.5rem", isNew: true },
          { name: "pbs-3", css: "padding-block-start: 0.75rem", isNew: true },
          { name: "pbs-4", css: "padding-block-start: 1rem", isNew: true },
          { name: "pbs-6", css: "padding-block-start: 1.5rem", isNew: true },
          { name: "pbs-8", css: "padding-block-start: 2rem", isNew: true },
          { name: "pbs-12", css: "padding-block-start: 3rem", isNew: true },
          { name: "pbs-16", css: "padding-block-start: 4rem", isNew: true },
          { name: "pbe-0", css: "padding-block-end: 0px", isNew: true },
          { name: "pbe-1", css: "padding-block-end: 0.25rem", isNew: true },
          { name: "pbe-2", css: "padding-block-end: 0.5rem", isNew: true },
          { name: "pbe-3", css: "padding-block-end: 0.75rem", isNew: true },
          { name: "pbe-4", css: "padding-block-end: 1rem", isNew: true },
          { name: "pbe-6", css: "padding-block-end: 1.5rem", isNew: true },
          { name: "pbe-8", css: "padding-block-end: 2rem", isNew: true },
          { name: "pbe-12", css: "padding-block-end: 3rem", isNew: true },
          { name: "pbe-16", css: "padding-block-end: 4rem", isNew: true },
        ],
      },
      {
        name: "Logical Margin (Block/Inline)",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[300px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Logical margin in block axis</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="h-52 rounded-xl border border-slate-300 bg-slate-50 p-4 [writing-mode:vertical-rl]">
        <div class="{{class}} rounded-lg bg-emerald-200 px-4 py-3 text-xs font-semibold text-emerald-800 transition-all duration-300">
          Margin target
        </div>
      </div>
      <p class="mt-3 text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "mbs-0", css: "margin-block-start: 0px", isNew: true },
          { name: "mbs-1", css: "margin-block-start: 0.25rem", isNew: true },
          { name: "mbs-2", css: "margin-block-start: 0.5rem", isNew: true },
          { name: "mbs-4", css: "margin-block-start: 1rem", isNew: true },
          { name: "mbs-6", css: "margin-block-start: 1.5rem", isNew: true },
          { name: "mbs-8", css: "margin-block-start: 2rem", isNew: true },
          { name: "mbs-12", css: "margin-block-start: 3rem", isNew: true },
          { name: "mbs-16", css: "margin-block-start: 4rem", isNew: true },
          { name: "mbe-0", css: "margin-block-end: 0px", isNew: true },
          { name: "mbe-1", css: "margin-block-end: 0.25rem", isNew: true },
          { name: "mbe-2", css: "margin-block-end: 0.5rem", isNew: true },
          { name: "mbe-4", css: "margin-block-end: 1rem", isNew: true },
          { name: "mbe-6", css: "margin-block-end: 1.5rem", isNew: true },
          { name: "mbe-8", css: "margin-block-end: 2rem", isNew: true },
          { name: "mbe-12", css: "margin-block-end: 3rem", isNew: true },
          { name: "mbe-16", css: "margin-block-end: 4rem", isNew: true },
        ],
      },
      {
        name: "Logical Inset (Inline/Block)",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[300px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Logical inset on absolutely positioned element</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="relative h-52 rounded-xl border border-slate-300 bg-linear-to-br from-slate-100 to-slate-200 [writing-mode:vertical-rl]">
        <div class="absolute inset-3 rounded-lg border border-dashed border-slate-400/70"></div>
        <div class="{{class}} absolute rounded-lg bg-amber-400 px-3 py-2 text-xs font-semibold text-amber-900 shadow-sm transition-all duration-300">
          Inset
        </div>
      </div>
      <p class="mt-3 text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "inline-s-0", css: "inset-inline-start: 0px", isNew: true },
          { name: "inline-s-1", css: "inset-inline-start: 0.25rem", isNew: true },
          { name: "inline-s-2", css: "inset-inline-start: 0.5rem", isNew: true },
          { name: "inline-s-4", css: "inset-inline-start: 1rem", isNew: true },
          { name: "inline-s-8", css: "inset-inline-start: 2rem", isNew: true },
          { name: "inline-s-auto", css: "inset-inline-start: auto", isNew: true },
          { name: "inline-e-0", css: "inset-inline-end: 0px", isNew: true },
          { name: "inline-e-1", css: "inset-inline-end: 0.25rem", isNew: true },
          { name: "inline-e-2", css: "inset-inline-end: 0.5rem", isNew: true },
          { name: "inline-e-4", css: "inset-inline-end: 1rem", isNew: true },
          { name: "inline-e-8", css: "inset-inline-end: 2rem", isNew: true },
          { name: "inline-e-auto", css: "inset-inline-end: auto", isNew: true },
          { name: "inset-bs-0", css: "inset-block-start: 0px", isNew: true },
          { name: "inset-bs-1", css: "inset-block-start: 0.25rem", isNew: true },
          { name: "inset-bs-2", css: "inset-block-start: 0.5rem", isNew: true },
          { name: "inset-bs-4", css: "inset-block-start: 1rem", isNew: true },
          { name: "inset-bs-auto", css: "inset-block-start: auto", isNew: true },
          { name: "inset-be-0", css: "inset-block-end: 0px", isNew: true },
          { name: "inset-be-1", css: "inset-block-end: 0.25rem", isNew: true },
          { name: "inset-be-2", css: "inset-block-end: 0.5rem", isNew: true },
          { name: "inset-be-4", css: "inset-block-end: 1rem", isNew: true },
          { name: "inset-be-auto", css: "inset-block-end: auto", isNew: true },
        ],
      },
      {
        name: "Logical Border Width",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[280px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Logical border block edges</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="mx-auto h-36 w-56 rounded-xl bg-blue-100 text-blue-800 {{class}} border-sky-500 transition-all duration-300 flex items-center justify-center font-semibold [writing-mode:vertical-rl]">
        Border target
      </div>
      <p class="mt-3 text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "border-bs", css: "border-block-start-width: 1px", isNew: true },
          { name: "border-bs-0", css: "border-block-start-width: 0px", isNew: true },
          { name: "border-bs-2", css: "border-block-start-width: 2px", isNew: true },
          { name: "border-bs-4", css: "border-block-start-width: 4px", isNew: true },
          { name: "border-be", css: "border-block-end-width: 1px", isNew: true },
          { name: "border-be-0", css: "border-block-end-width: 0px", isNew: true },
          { name: "border-be-2", css: "border-block-end-width: 2px", isNew: true },
          { name: "border-be-4", css: "border-block-end-width: 4px", isNew: true },
        ],
      },
      {
        name: "Logical Scroll Padding",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[320px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Jump links use logical scroll padding</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5 space-y-3">
      <div class="flex gap-2">
        <a href="#v4scroll-a" class="rounded bg-slate-100 px-2 py-1 text-xs text-slate-700">A</a>
        <a href="#v4scroll-b" class="rounded bg-slate-100 px-2 py-1 text-xs text-slate-700">B</a>
        <a href="#v4scroll-c" class="rounded bg-slate-100 px-2 py-1 text-xs text-slate-700">C</a>
      </div>
      <div class="{{class}} scroll-smooth h-44 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-3 [writing-mode:vertical-rl]">
        <div id="v4scroll-a" class="mb-10 rounded-lg bg-sky-100 p-3 text-xs font-semibold text-sky-800">Anchor A</div>
        <div id="v4scroll-b" class="mb-10 rounded-lg bg-violet-100 p-3 text-xs font-semibold text-violet-800">Anchor B</div>
        <div id="v4scroll-c" class="rounded-lg bg-emerald-100 p-3 text-xs font-semibold text-emerald-800">Anchor C</div>
      </div>
      <p class="text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "scroll-pbs-0", css: "scroll-padding-block-start: 0px", isNew: true },
          { name: "scroll-pbs-2", css: "scroll-padding-block-start: 0.5rem", isNew: true },
          { name: "scroll-pbs-4", css: "scroll-padding-block-start: 1rem", isNew: true },
          { name: "scroll-pbs-8", css: "scroll-padding-block-start: 2rem", isNew: true },
          { name: "scroll-pbe-0", css: "scroll-padding-block-end: 0px", isNew: true },
          { name: "scroll-pbe-2", css: "scroll-padding-block-end: 0.5rem", isNew: true },
          { name: "scroll-pbe-4", css: "scroll-padding-block-end: 1rem", isNew: true },
          { name: "scroll-pbe-8", css: "scroll-padding-block-end: 2rem", isNew: true },
        ],
      },
      {
        name: "Logical Scroll Margin",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[320px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Target offset from scroll margin</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5 space-y-3">
      <div class="flex gap-2">
        <a href="#v4margin-a" class="rounded bg-slate-100 px-2 py-1 text-xs text-slate-700">A</a>
        <a href="#v4margin-b" class="rounded bg-slate-100 px-2 py-1 text-xs text-slate-700">B</a>
        <a href="#v4margin-c" class="rounded bg-slate-100 px-2 py-1 text-xs text-slate-700">C</a>
      </div>
      <div class="scroll-smooth h-44 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-3 [writing-mode:vertical-rl]">
        <div id="v4margin-a" class="{{class}} mb-10 rounded-lg bg-amber-100 p-3 text-xs font-semibold text-amber-900">Anchor A</div>
        <div id="v4margin-b" class="{{class}} mb-10 rounded-lg bg-rose-100 p-3 text-xs font-semibold text-rose-900">Anchor B</div>
        <div id="v4margin-c" class="{{class}} rounded-lg bg-cyan-100 p-3 text-xs font-semibold text-cyan-900">Anchor C</div>
      </div>
      <p class="text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "scroll-mbs-0", css: "scroll-margin-block-start: 0px", isNew: true },
          { name: "scroll-mbs-2", css: "scroll-margin-block-start: 0.5rem", isNew: true },
          { name: "scroll-mbs-4", css: "scroll-margin-block-start: 1rem", isNew: true },
          { name: "scroll-mbs-8", css: "scroll-margin-block-start: 2rem", isNew: true },
          { name: "scroll-mbe-0", css: "scroll-margin-block-end: 0px", isNew: true },
          { name: "scroll-mbe-2", css: "scroll-margin-block-end: 0.5rem", isNew: true },
          { name: "scroll-mbe-4", css: "scroll-margin-block-end: 1rem", isNew: true },
          { name: "scroll-mbe-8", css: "scroll-margin-block-end: 2rem", isNew: true },
        ],
      },
      {
        name: "Inline/Block Size",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[300px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Logical sizing in writing mode</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="mx-auto h-52 w-64 rounded-xl border border-slate-300 bg-slate-50 p-4 [writing-mode:vertical-rl]">
        <div class="{{class}} rounded-lg bg-fuchsia-200 text-fuchsia-900 text-xs font-semibold transition-all duration-300 px-3 py-2">
          Size target
        </div>
      </div>
      <p class="mt-3 text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "inline-0", css: "inline-size: 0px", isNew: true },
          { name: "inline-1", css: "inline-size: 0.25rem", isNew: true },
          { name: "inline-2", css: "inline-size: 0.5rem", isNew: true },
          { name: "inline-4", css: "inline-size: 1rem", isNew: true },
          { name: "inline-8", css: "inline-size: 2rem", isNew: true },
          { name: "inline-16", css: "inline-size: 4rem", isNew: true },
          { name: "inline-32", css: "inline-size: 8rem", isNew: true },
          { name: "inline-64", css: "inline-size: 16rem", isNew: true },
          { name: "inline-full", css: "inline-size: 100%", isNew: true },
          { name: "inline-auto", css: "inline-size: auto", isNew: true },
          { name: "block-0", css: "block-size: 0px", isNew: true },
          { name: "block-1", css: "block-size: 0.25rem", isNew: true },
          { name: "block-2", css: "block-size: 0.5rem", isNew: true },
          { name: "block-4", css: "block-size: 1rem", isNew: true },
          { name: "block-8", css: "block-size: 2rem", isNew: true },
          { name: "block-16", css: "block-size: 4rem", isNew: true },
          { name: "block-32", css: "block-size: 8rem", isNew: true },
          { name: "block-64", css: "block-size: 16rem", isNew: true },
          { name: "block-full", css: "block-size: 100%", isNew: true },
          { name: "block-auto", css: "block-size: auto", isNew: true },
          { name: "min-inline-0", css: "min-inline-size: 0px", isNew: true },
          { name: "min-inline-full", css: "min-inline-size: 100%", isNew: true },
          { name: "min-inline-min", css: "min-inline-size: min-content", isNew: true },
          { name: "min-inline-max", css: "min-inline-size: max-content", isNew: true },
          { name: "max-inline-none", css: "max-inline-size: none", isNew: true },
          { name: "max-inline-full", css: "max-inline-size: 100%", isNew: true },
          { name: "max-inline-min", css: "max-inline-size: min-content", isNew: true },
          { name: "max-inline-max", css: "max-inline-size: max-content", isNew: true },
          { name: "min-block-0", css: "min-block-size: 0px", isNew: true },
          { name: "min-block-full", css: "min-block-size: 100%", isNew: true },
          { name: "max-block-none", css: "max-block-size: none", isNew: true },
          { name: "max-block-full", css: "max-block-size: 100%", isNew: true },
        ],
      },
      {
        name: "Font Feature Settings",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[290px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">OpenType feature preview</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="{{class}} rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-800 transition-all duration-300">
        <p class="text-lg">Office official affine fi fl ffi ffl</p>
        <p class="mt-2 text-lg">0123456789 1122334455</p>
        <p class="mt-2 text-lg">H2O x2 n3 1/2 3/4</p>
      </div>
      <p class="mt-3 text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "font-features-normal", css: "font-feature-settings: normal", isNew: true },
          { name: "font-features-liga", css: 'font-feature-settings: "liga"', isNew: true },
          { name: "font-features-clig", css: 'font-feature-settings: "clig"', isNew: true },
          { name: "font-features-dlig", css: 'font-feature-settings: "dlig"', isNew: true },
          { name: "font-features-smcp", css: 'font-feature-settings: "smcp"', isNew: true },
          { name: "font-features-c2sc", css: 'font-feature-settings: "c2sc"', isNew: true },
          { name: "font-features-onum", css: 'font-feature-settings: "onum"', isNew: true },
          { name: "font-features-lnum", css: 'font-feature-settings: "lnum"', isNew: true },
          { name: "font-features-tnum", css: 'font-feature-settings: "tnum"', isNew: true },
          { name: "font-features-pnum", css: 'font-feature-settings: "pnum"', isNew: true },
          { name: "font-features-zero", css: 'font-feature-settings: "zero"', isNew: true },
          { name: "font-features-ss01", css: 'font-feature-settings: "ss01"', isNew: true },
          { name: "font-features-ss02", css: 'font-feature-settings: "ss02"', isNew: true },
          { name: "font-features-frac", css: 'font-feature-settings: "frac"', isNew: true },
          { name: "font-features-sups", css: 'font-feature-settings: "sups"', isNew: true },
          { name: "font-features-subs", css: 'font-feature-settings: "subs"', isNew: true },
        ],
      },
      {
        name: "Container Queries",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[320px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Resize panel to test container query classes</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="@container {{class}} resize-x overflow-auto min-w-[220px] max-w-full w-[320px] rounded-xl border border-slate-200 bg-slate-50 p-3">
        <div class="{{class}} @sm:flex @sm:items-center @sm:justify-between @md:grid @md:grid-cols-2 @md:gap-2 rounded-lg bg-white p-3 shadow-sm transition-all duration-300">
          <div class="rounded bg-sky-100 px-2 py-1 text-xs font-semibold text-sky-800">Card A</div>
          <div class="rounded bg-violet-100 px-2 py-1 text-xs font-semibold text-violet-800">Card B</div>
          <div class="rounded bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-800">Card C</div>
          <div class="rounded bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-900">Card D</div>
        </div>
      </div>
      <p class="mt-3 text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "@container", css: "container-type: inline-size", isNew: true },
          { name: "@container/sidebar", css: "container-type: inline-size; container-name: sidebar", isNew: true },
          { name: "@container-normal", css: "container-type: normal", isNew: true },
          { name: "@sm:flex", css: "@container (min-width: 20rem) { display: flex }", isNew: true },
          { name: "@md:grid", css: "@container (min-width: 28rem) { display: grid }", isNew: true },
          { name: "@lg:hidden", css: "@container (min-width: 32rem) { display: none }", isNew: true },
          { name: "@xl:block", css: "@container (min-width: 36rem) { display: block }", isNew: true },
        ],
      },
      {
        name: "3D Transforms (v4+)",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[320px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Perspective and 3D transform behavior</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="{{class}} relative mx-auto h-44 w-64 rounded-xl bg-linear-to-r from-slate-100 to-slate-200 transform-3d">
        <div class="absolute left-6 top-10 h-24 w-24 rounded-xl bg-cyan-500/85 text-white text-xs font-semibold grid place-items-center shadow-lg transform-[rotateY(25deg)]">
          front
        </div>
        <div class="{{class}} absolute right-6 top-10 h-24 w-24 rounded-xl bg-violet-500/85 text-white text-xs font-semibold grid place-items-center shadow-lg transform-[rotateX(16deg)_rotateY(-20deg)] transition-all duration-300">
          target
        </div>
      </div>
      <p class="mt-3 text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "perspective-dramatic", css: "perspective: 100px", isNew: true },
          { name: "perspective-near", css: "perspective: 300px", isNew: true },
          { name: "perspective-normal", css: "perspective: 500px", isNew: true },
          { name: "perspective-midrange", css: "perspective: 800px", isNew: true },
          { name: "perspective-far", css: "perspective: 1200px", isNew: true },
          { name: "perspective-none", css: "perspective: none", isNew: true },
          { name: "rotate-x-0", css: "transform: rotateX(0deg)", isNew: true },
          { name: "rotate-x-6", css: "transform: rotateX(6deg)", isNew: true },
          { name: "rotate-x-12", css: "transform: rotateX(12deg)", isNew: true },
          { name: "rotate-y-0", css: "transform: rotateY(0deg)", isNew: true },
          { name: "rotate-y-12", css: "transform: rotateY(12deg)", isNew: true },
          { name: "rotate-y-45", css: "transform: rotateY(45deg)", isNew: true },
          { name: "backface-visible", css: "backface-visibility: visible", isNew: true },
          { name: "backface-hidden", css: "backface-visibility: hidden", isNew: true },
          { name: "transform-3d", css: "transform-style: preserve-3d", isNew: true },
          { name: "transform-flat", css: "transform-style: flat", isNew: true },
        ],
      },
      {
        name: "@theme Directive",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[310px] flex items-center justify-center">
  <div class="w-full max-w-xl space-y-3">
    <div class="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Directive mini-lab: theme tokens</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-4">
      <div class="rounded-xl bg-slate-950 p-3 text-[11px] font-mono text-slate-200 leading-relaxed whitespace-pre-wrap">/* app.css */
@import "tailwindcss";

@theme {
  {{class}}
}</div>
      <div class="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
        <p class="text-xs text-slate-600">The selected theme token defines a design primitive that utilities can consume (color, font, spacing, or breakpoint).</p>
        <div class="mt-3 flex gap-2">
          <div class="rounded-lg bg-blue-500 px-3 py-1.5 text-xs font-semibold text-white">bg-brand</div>
          <div class="rounded-lg bg-white border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700">font-display</div>
        </div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: '@theme { --color-brand: #3b82f6 }', css: "Defines custom theme token --color-brand usable as bg-brand, text-brand, etc.", isNew: true },
          { name: '@theme { --font-display: "Inter" }', css: "Defines custom font family token usable as font-display", isNew: true },
          { name: '@theme { --breakpoint-3xl: 1920px }', css: "Defines custom breakpoint 3xl: usable in responsive variants", isNew: true },
          { name: '@theme { --spacing-18: 4.5rem }', css: "Defines custom spacing token usable as p-18, m-18, gap-18, etc.", isNew: true },
        ],
      },
      {
        name: "@utility Directive",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[310px] flex items-center justify-center">
  <div class="w-full max-w-xl space-y-3">
    <div class="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Directive mini-lab: custom utility</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-4">
      <div class="rounded-xl bg-slate-950 p-3 text-[11px] font-mono text-slate-200 leading-relaxed whitespace-pre-wrap">/* app.css */
@import "tailwindcss";

{{class}}</div>
      <div class="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
        <p class="text-xs text-slate-600">After declaring the utility in CSS, you can use it directly in markup as a reusable class.</p>
        <div class="mt-3 flex items-center gap-3">
          <div class="rounded-lg bg-white border border-slate-300 px-3 py-2 text-xs text-slate-700">class="content-auto"</div>
          <div class="rounded-lg bg-violet-100 px-3 py-2 text-xs font-semibold text-violet-800">Rendered result preview</div>
        </div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "@utility content-auto { content-visibility: auto }", css: "content-visibility: auto", isNew: true },
          { name: "@utility scrollbar-hidden { scrollbar-width: none }", css: "scrollbar-width: none", isNew: true },
          { name: "@utility text-balance { text-wrap: balance }", css: "text-wrap: balance", isNew: true },
        ],
      },
      {
        name: "color-mix() Support",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[290px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Opacity via color-mix in oklch</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="rounded-xl bg-linear-to-br from-slate-100 to-slate-200 p-4">
        <div class="{{class}} rounded-lg border-2 px-4 py-3 text-sm font-semibold transition-all duration-300">
          color-mix preview card
        </div>
        <div class="mt-3 flex gap-2 text-xs">
          <span class="rounded bg-white/70 px-2 py-1">bg-*</span>
          <span class="rounded bg-white/70 px-2 py-1">text-*</span>
          <span class="rounded bg-white/70 px-2 py-1">border-*</span>
        </div>
      </div>
      <p class="mt-3 text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "bg-blue-500/50", css: "background-color: color-mix(in oklch, var(--color-blue-500) 50%, transparent)", isNew: true },
          { name: "text-red-600/75", css: "color: color-mix(in oklch, var(--color-red-600) 75%, transparent)", isNew: true },
          { name: "border-green-400/25", css: "border-color: color-mix(in oklch, var(--color-green-400) 25%, transparent)", isNew: true },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 15. CORE CONCEPTS
  // ─────────────────────────────────────────────
  {
    id: "core-concepts",
    previewType: "custom",
    previewHtml: `<div class="p-6"><p class="text-sm text-slate-600">Core concepts preview</p></div>`,
    subcategories: [
      {
        name: "Hover / Focus / Active Variants",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[280px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">State variants on interactive controls</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <button class="{{class}} transition-all duration-300 rounded-xl border border-slate-300 bg-blue-500 px-5 py-3 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:scale-95">
        Variant target
      </button>
      <p class="mt-3 text-xs text-slate-600">Try hover, focus (Tab), and active (press) states.</p>
      <p class="mt-1 text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "hover:bg-blue-600", css: "On hover → background-color: var(--color-blue-600)" },
          { name: "hover:text-white", css: "On hover → color: #fff" },
          { name: "hover:scale-105", css: "On hover → transform: scale(1.05)" },
          { name: "hover:shadow-lg", css: "On hover → box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1)" },
          { name: "hover:opacity-80", css: "On hover → opacity: 0.8" },
          { name: "focus:outline-none", css: "On focus → outline: 2px solid transparent" },
          { name: "focus:ring-2", css: "On focus → box-shadow: 0 0 0 2px var(--tw-ring-color)" },
          { name: "focus:ring-blue-500", css: "On focus → --tw-ring-color: var(--color-blue-500)" },
          { name: "focus:border-blue-500", css: "On focus → border-color: var(--color-blue-500)" },
          { name: "active:bg-blue-700", css: "On active → background-color: var(--color-blue-700)" },
          { name: "active:scale-95", css: "On active → transform: scale(0.95)" },
          { name: "disabled:opacity-50", css: "When disabled → opacity: 0.5" },
          { name: "disabled:cursor-not-allowed", css: "When disabled → cursor: not-allowed" },
        ],
      },
      {
        name: "Dark Mode",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[290px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Dark variant simulation</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5 space-y-3">
      <div class="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <div class="{{class}} rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-700 transition-all duration-300">
          Light root (no <span class="font-mono">dark</span> class)
        </div>
      </div>
      <div class="dark rounded-xl border border-slate-200 bg-slate-900 p-4">
        <div class="{{class}} rounded-lg border border-slate-700 bg-slate-800 p-3 text-sm text-slate-100 transition-all duration-300">
          Dark root (<span class="font-mono">.dark</span> applied)
        </div>
      </div>
      <p class="text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "dark:bg-gray-900", css: "In dark mode → background-color: var(--color-gray-900)" },
          { name: "dark:bg-gray-800", css: "In dark mode → background-color: var(--color-gray-800)" },
          { name: "dark:text-white", css: "In dark mode → color: #fff" },
          { name: "dark:text-gray-100", css: "In dark mode → color: var(--color-gray-100)" },
          { name: "dark:text-gray-300", css: "In dark mode → color: var(--color-gray-300)" },
          { name: "dark:border-gray-700", css: "In dark mode → border-color: var(--color-gray-700)" },
          { name: "dark:shadow-none", css: "In dark mode → box-shadow: 0 0 #0000" },
          { name: "dark:ring-gray-600", css: "In dark mode → --tw-ring-color: var(--color-gray-600)" },
        ],
      },
      {
        name: "Responsive Variants",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[300px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Resize iframe to observe breakpoint behavior</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="{{class}} transition-all duration-300 rounded-xl border border-slate-300 bg-sky-100 p-3 text-xs font-semibold text-sky-900">
        Responsive utility target
      </div>
      <div class="mt-3 grid grid-cols-5 gap-2 text-[10px] text-slate-500">
        <span class="rounded bg-slate-100 px-2 py-1 text-center">sm 640+</span>
        <span class="rounded bg-slate-100 px-2 py-1 text-center">md 768+</span>
        <span class="rounded bg-slate-100 px-2 py-1 text-center">lg 1024+</span>
        <span class="rounded bg-slate-100 px-2 py-1 text-center">xl 1280+</span>
        <span class="rounded bg-slate-100 px-2 py-1 text-center">2xl 1536+</span>
      </div>
      <p class="mt-3 text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "sm:flex", css: "@media (min-width: 640px) { display: flex }" },
          { name: "sm:hidden", css: "@media (min-width: 640px) { display: none }" },
          { name: "md:grid", css: "@media (min-width: 768px) { display: grid }" },
          { name: "md:grid-cols-2", css: "@media (min-width: 768px) { grid-template-columns: repeat(2, minmax(0, 1fr)) }" },
          { name: "lg:grid-cols-3", css: "@media (min-width: 1024px) { grid-template-columns: repeat(3, minmax(0, 1fr)) }" },
          { name: "lg:flex-row", css: "@media (min-width: 1024px) { flex-direction: row }" },
          { name: "xl:grid-cols-4", css: "@media (min-width: 1280px) { grid-template-columns: repeat(4, minmax(0, 1fr)) }" },
          { name: "xl:max-w-6xl", css: "@media (min-width: 1280px) { max-width: 72rem }" },
          { name: "2xl:max-w-7xl", css: "@media (min-width: 1536px) { max-width: 80rem }" },
          { name: "2xl:text-xl", css: "@media (min-width: 1536px) { font-size: 1.25rem; line-height: 1.75rem }" },
        ],
      },
      {
        name: "Group Hover",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[280px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Hover parent group to trigger child styles</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div tabindex="0" class="group rounded-xl border border-slate-300 bg-slate-50 p-4 transition-all duration-300">
        <p class="text-sm font-semibold text-slate-700">Parent group</p>
        <p class="{{class}} mt-2 text-sm text-slate-500 transition-all duration-300">Child reacts to group state</p>
      </div>
      <p class="mt-3 text-xs text-slate-600">Hover/focus parent card to see effect.</p>
      <p class="mt-1 text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "group-hover:text-blue-500", css: "When parent .group is hovered → color: var(--color-blue-500)" },
          { name: "group-hover:underline", css: "When parent .group is hovered → text-decoration-line: underline" },
          { name: "group-hover:opacity-100", css: "When parent .group is hovered → opacity: 1" },
          { name: "group-hover:scale-105", css: "When parent .group is hovered → transform: scale(1.05)" },
          { name: "group-hover:translate-x-1", css: "When parent .group is hovered → transform: translateX(0.25rem)" },
          { name: "group-hover:visible", css: "When parent .group is hovered → visibility: visible" },
          { name: "group-focus:ring-2", css: "When parent .group is focused → box-shadow: 0 0 0 2px var(--tw-ring-color)" },
        ],
      },
      {
        name: "First / Last / Odd / Even",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[300px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Structural variants on list items</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <ul class="rounded-xl border border-slate-300 overflow-hidden">
        <li class="{{class}} border-b border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">Row one</li>
        <li class="{{class}} border-b border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">Row two</li>
        <li class="{{class}} border-b border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">Row three</li>
        <li class="{{class}} bg-white px-3 py-2 text-sm text-slate-700">Row four</li>
      </ul>
      <p class="mt-3 text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "first:pt-0", css: "On first child → padding-top: 0px" },
          { name: "first:rounded-t-lg", css: "On first child → border-top-left-radius: 0.5rem; border-top-right-radius: 0.5rem" },
          { name: "last:pb-0", css: "On last child → padding-bottom: 0px" },
          { name: "last:rounded-b-lg", css: "On last child → border-bottom-left-radius: 0.5rem; border-bottom-right-radius: 0.5rem" },
          { name: "last:border-b-0", css: "On last child → border-bottom-width: 0px" },
          { name: "odd:bg-gray-50", css: "On odd children → background-color: var(--color-gray-50)" },
          { name: "odd:bg-white", css: "On odd children → background-color: #fff" },
          { name: "even:bg-gray-100", css: "On even children → background-color: var(--color-gray-100)" },
          { name: "even:bg-gray-50", css: "On even children → background-color: var(--color-gray-50)" },
        ],
      },
      {
        name: "Arbitrary Values",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[300px] flex items-center justify-center">
  <div class="w-full max-w-xl">
    <div class="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Arbitrary value syntax preview</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-5">
      <div class="{{class}} transition-all duration-300 rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-700">
        Arbitrary value target
      </div>
      <p class="mt-3 text-xs text-slate-600">Bracket syntax allows exact values when scale tokens are not enough.</p>
      <p class="mt-1 text-xs text-slate-500">Current utility: <span class="font-mono">{{class}}</span></p>
    </div>
  </div>
</div>`,
        classes: [
          { name: "w-[137px]", css: "width: 137px" },
          { name: "h-[calc(100vh-80px)]", css: "height: calc(100vh - 80px)" },
          { name: "top-[117px]", css: "top: 117px" },
          { name: "bg-[#1da1f2]", css: "background-color: #1da1f2" },
          { name: "text-[22px]", css: "font-size: 22px" },
          { name: "grid-cols-[1fr_500px_2fr]", css: "grid-template-columns: 1fr 500px 2fr" },
          { name: "p-[clamp(1rem,5vw,3rem)]", css: "padding: clamp(1rem, 5vw, 3rem)" },
          { name: "text-[length:var(--my-size)]", css: "font-size: var(--my-size)" },
          { name: "bg-[url('/hero.png')]", css: "background-image: url('/hero.png')" },
        ],
      },
      {
        name: "@theme Directive (Core)",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[310px] flex items-center justify-center">
  <div class="w-full max-w-xl space-y-3">
    <div class="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">CSS-first token authoring</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-4">
      <div class="rounded-xl bg-slate-950 p-3 text-[11px] font-mono text-slate-200 leading-relaxed whitespace-pre-wrap">/* app.css */
@import "tailwindcss";

@theme {
  {{class}}
}</div>
      <div class="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
        <p class="text-xs text-slate-600">Theme tokens become first-class design primitives available to utilities and variants.</p>
        <div class="mt-3 flex gap-2">
          <span class="rounded bg-blue-500 px-2 py-1 text-xs font-semibold text-white">bg-brand</span>
          <span class="rounded border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-slate-700">font-display</span>
        </div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: '--color-brand: oklch(63% 0.19 254);', css: "Defines a custom brand color token for utility usage", isNew: true },
          { name: '--font-display: "Inter Variable", sans-serif;', css: "Defines display font token for font-display utility", isNew: true },
          { name: "--spacing-18: 4.5rem;", css: "Defines custom spacing token used by spacing utilities", isNew: true },
          { name: "--breakpoint-3xl: 120rem;", css: "Defines custom responsive breakpoint token", isNew: true },
        ],
      },
      {
        name: "@utility Directive (Core)",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[310px] flex items-center justify-center">
  <div class="w-full max-w-xl space-y-3">
    <div class="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Custom utility authoring</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-4">
      <div class="rounded-xl bg-slate-950 p-3 text-[11px] font-mono text-slate-200 leading-relaxed whitespace-pre-wrap">/* app.css */
@import "tailwindcss";

{{class}}</div>
      <div class="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
        <p class="text-xs text-slate-600">This directive creates reusable app-specific utilities while preserving Tailwind ergonomics.</p>
        <div class="mt-3 rounded-lg bg-white border border-slate-300 px-3 py-2 text-xs text-slate-700">class="scrollbar-hidden"</div>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "@utility content-auto { content-visibility: auto; contain-intrinsic-size: 1px 500px; }", css: "Defines content-auto utility for rendering performance", isNew: true },
          { name: "@utility scrollbar-hidden { scrollbar-width: none; &::-webkit-scrollbar { display: none; } }", css: "Defines cross-browser hidden scrollbar utility", isNew: true },
          { name: "@utility text-balance { text-wrap: balance; }", css: "Defines balanced line wrapping utility for headings", isNew: true },
        ],
      },
      {
        name: "CSS-first Config",
        multiSelect: false,
        previewHtml: `<div class="p-6 min-h-[320px] flex items-center justify-center">
  <div class="w-full max-w-xl space-y-3">
    <div class="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Tailwind v4 CSS-first workflow</div>
    <div class="rounded-2xl border border-dashed border-gray-300 bg-white p-4">
      <div class="rounded-xl bg-slate-950 p-3 text-[11px] font-mono text-slate-200 leading-relaxed whitespace-pre-wrap">/* app.css */
@import "tailwindcss";

@theme {
  --color-brand: oklch(63% 0.19 254);
}

{{class}}</div>
      <div class="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
        <p>No <span class="font-mono">tailwind.config.js</span> required for common customization in v4.</p>
        <p class="mt-2">Use directives in CSS, then consume generated utilities directly in markup.</p>
      </div>
    </div>
  </div>
</div>`,
        classes: [
          { name: "@utility card { @apply rounded-xl border border-slate-300 bg-white p-4 shadow-sm; }", css: "Define reusable component-level utility directly in CSS", isNew: true },
          { name: "@theme { --radius-card: 1rem; --shadow-card: 0 6px 20px -8px rgb(0 0 0 / 0.25); }", css: "Define design tokens with @theme in CSS", isNew: true },
          { name: "@source \"./src/**/*.{ts,tsx}\";", css: "Optional explicit source declaration for scanning", isNew: true },
        ],
      },
    ],
  },
];

export interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  targetHtml: string;
  starterHtml: string;
  hints: string[];
}

export const challenges: Challenge[] = [
  {
    id: "pricing-card",
    title: "Build a Pricing Card",
    description:
      "Create a polished pricing card with a title, price, feature list, and call-to-action button. Practice layout, typography, and interactive states.",
    difficulty: "beginner",
    targetHtml: `<div class="rounded-2xl bg-white dark:bg-zinc-900 shadow-xl p-8 text-center max-w-sm mx-auto">
  <h3 class="text-2xl font-bold text-zinc-900 dark:text-white mb-2">Pro Plan</h3>
  <p class="text-3xl font-bold text-blue-500 mb-6">$29<span class="text-base font-normal text-zinc-500">/mo</span></p>
  <ul class="space-y-3 mb-8 text-left">
    <li class="flex items-center gap-2 text-zinc-600 dark:text-zinc-300">
      <span class="text-green-500">✓</span> Unlimited projects
    </li>
    <li class="flex items-center gap-2 text-zinc-600 dark:text-zinc-300">
      <span class="text-green-500">✓</span> Priority support
    </li>
    <li class="flex items-center gap-2 text-zinc-600 dark:text-zinc-300">
      <span class="text-green-500">✓</span> Advanced analytics
    </li>
  </ul>
  <button class="w-full rounded-full bg-blue-500 text-white font-medium py-3 px-6 hover:bg-blue-600 transition-colors">
    Get Started
  </button>
</div>`,
    starterHtml: `<div class="">
  <h3 class="">Pro Plan</h3>
  <p class="">$29<span class="">/mo</span></p>
  <ul class="">
    <li class="">
      <span class="">✓</span> Unlimited projects
    </li>
    <li class="">
      <span class="">✓</span> Priority support
    </li>
    <li class="">
      <span class="">✓</span> Advanced analytics
    </li>
  </ul>
  <button class="">
    Get Started
  </button>
</div>`,
    hints: [
      "Start with the card container: use rounded-2xl for corners, bg-white dark:bg-zinc-900 for background, shadow-xl for depth, and p-8 for padding.",
      "Center the text with text-center. Make the price stand out with text-3xl font-bold and text-blue-500.",
      "Use space-y-3 on the list for vertical spacing. Style list items with flex items-center gap-2.",
      "The button needs rounded-full, bg-blue-500, text-white, and padding (py-3 px-6). Add hover:bg-blue-600 for interactivity.",
    ],
  },
  {
    id: "navigation-bar",
    title: "Build a Navigation Bar",
    description:
      "Create a responsive navbar with logo, navigation links, and a CTA button. Master flexbox for horizontal layouts.",
    difficulty: "beginner",
    targetHtml: `<nav class="flex justify-between items-center px-6 py-4 bg-white dark:bg-zinc-900 shadow-sm">
  <a href="#" class="text-xl font-bold text-zinc-900 dark:text-white">Logo</a>
  <div class="flex items-center gap-6">
    <a href="#" class="font-medium text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors">Features</a>
    <a href="#" class="font-medium text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors">Pricing</a>
    <a href="#" class="font-medium text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors">About</a>
    <button class="font-medium px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors">Sign In</button>
  </div>
</nav>`,
    starterHtml: `<nav class="">
  <a href="#" class="">Logo</a>
  <div class="">
    <a href="#" class="">Features</a>
    <a href="#" class="">Pricing</a>
    <a href="#" class="">About</a>
    <button class="">Sign In</button>
  </div>
</nav>`,
    hints: [
      "Use flex justify-between items-center on the nav to space logo and links apart.",
      "Add px-6 py-4 for padding, bg-white dark:bg-zinc-900 for background, and shadow-sm for a subtle shadow.",
      "The links container needs flex items-center gap-6. Style links with font-medium and hover states.",
      "Add hover:text-zinc-900 dark:hover:text-white to links. Style the button with rounded-lg, bg-blue-500, text-white.",
    ],
  },
  {
    id: "hero-section",
    title: "Build a Hero Section",
    description:
      "Design a striking hero with a gradient background, centered content, and dual CTAs. Practice gradients and flexbox centering.",
    difficulty: "intermediate",
    targetHtml: `<section class="bg-linear-to-br from-indigo-600 via-purple-600 to-pink-500 min-h-[400px] flex flex-col items-center justify-center gap-4 p-8 text-center">
  <h1 class="text-5xl font-bold text-white">Build Something Amazing</h1>
  <p class="text-xl text-white/90 max-w-2xl">An interactive playground to learn Tailwind CSS by doing. Master every utility class visually.</p>
  <div class="flex gap-4 mt-4">
    <button class="px-6 py-3 rounded-lg bg-white text-purple-600 font-semibold hover:bg-white/90 transition-colors">Get Started</button>
    <button class="px-6 py-3 rounded-lg border-2 border-white text-white font-semibold hover:bg-white/10 transition-colors">Learn More</button>
  </div>
</section>`,
    starterHtml: `<section class="">
  <h1 class="">Build Something Amazing</h1>
  <p class="">An interactive playground to learn Tailwind CSS by doing. Master every utility class visually.</p>
  <div class="">
    <button class="">Get Started</button>
    <button class="">Learn More</button>
  </div>
</section>`,
    hints: [
      "Use bg-linear-to-br from-indigo-600 via-purple-600 to-pink-500 for the gradient background.",
      "Make it full-height with min-h-[400px]. Center content with flex flex-col items-center justify-center gap-4.",
      "Style the headline with text-5xl font-bold text-white. Use text-xl text-white/90 for the subtitle.",
      "The button group needs flex gap-4. Primary button: bg-white text-purple-600. Secondary: border-2 border-white text-white.",
    ],
  },
  {
    id: "feature-grid",
    title: "Build a Feature Grid",
    description:
      "Create a 3-column grid of feature cards with icons, titles, and descriptions. Master CSS Grid and card hover effects.",
    difficulty: "intermediate",
    targetHtml: `<div class="grid grid-cols-3 gap-6 p-6 max-w-4xl mx-auto">
  <div class="p-6 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:shadow-lg transition-shadow">
    <div class="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-500 mb-4">⚡</div>
    <h3 class="text-lg font-semibold text-zinc-900 dark:text-white mb-2">Fast</h3>
    <p class="text-zinc-600 dark:text-zinc-400 text-sm">Lightning-fast builds with the Oxide engine.</p>
  </div>
  <div class="p-6 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:shadow-lg transition-shadow">
    <div class="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-500 mb-4">🎨</div>
    <h3 class="text-lg font-semibold text-zinc-900 dark:text-white mb-2">Flexible</h3>
    <p class="text-zinc-600 dark:text-zinc-400 text-sm">Customize with @theme and arbitrary values.</p>
  </div>
  <div class="p-6 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:shadow-lg transition-shadow">
    <div class="w-12 h-12 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-500 mb-4">🔧</div>
    <h3 class="text-lg font-semibold text-zinc-900 dark:text-white mb-2">Powerful</h3>
    <p class="text-zinc-600 dark:text-zinc-400 text-sm">Full control with @utility and layers.</p>
  </div>
</div>`,
    starterHtml: `<div class="">
  <div class="">
    <div class="">⚡</div>
    <h3 class="">Fast</h3>
    <p class="">Lightning-fast builds with the Oxide engine.</p>
  </div>
  <div class="">
    <div class="">🎨</div>
    <h3 class="">Flexible</h3>
    <p class="">Customize with @theme and arbitrary values.</p>
  </div>
  <div class="">
    <div class="">🔧</div>
    <h3 class="">Powerful</h3>
    <p class="">Full control with @utility and layers.</p>
  </div>
</div>`,
    hints: [
      "Use grid grid-cols-3 gap-6 for the main layout. Add p-6 for outer padding.",
      "Each card needs p-6 rounded-xl border border-zinc-200 dark:border-zinc-700 and bg-white dark:bg-zinc-900.",
      "Add hover:shadow-lg transition-shadow for the hover effect on cards.",
      "Icon containers: w-12 h-12 rounded-lg with colored backgrounds. Use flex items-center justify-center.",
    ],
  },
  {
    id: "testimonial-card",
    title: "Build a Testimonial Card",
    description:
      "Create an elegant testimonial card with avatar, quote, name, and star rating. Practice glassmorphism and layout.",
    difficulty: "advanced",
    targetHtml: `<div class="relative overflow-hidden rounded-2xl backdrop-blur-md bg-white/10 dark:bg-white/5 border border-white/20 p-8 max-w-md">
  <div class="flex gap-4">
    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=testimonial" alt="Avatar" class="w-14 h-14 rounded-full object-cover shrink-0" />
    <div class="flex-1">
      <p class="italic text-zinc-700 dark:text-zinc-300 mb-4">"This playground completely changed how I learn Tailwind. The visual feedback is incredible."</p>
      <p class="font-semibold text-zinc-900 dark:text-white">Sarah Chen</p>
      <p class="text-sm text-zinc-500">Product Designer</p>
      <div class="flex gap-1 mt-2 text-yellow-400">
        <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
      </div>
    </div>
  </div>
</div>`,
    starterHtml: `<div class="">
  <div class="">
    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=testimonial" alt="Avatar" class="" />
    <div class="">
      <p class="">"This playground completely changed how I learn Tailwind. The visual feedback is incredible."</p>
      <p class="">Sarah Chen</p>
      <p class="">Product Designer</p>
      <div class="">
        <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
      </div>
    </div>
  </div>
</div>`,
    hints: [
      "Use relative overflow-hidden rounded-2xl for the card. Add backdrop-blur-md and bg-white/10 dark:bg-white/5 for glassmorphism.",
      "Add border border-white/20 and p-8 for padding. The inner layout uses flex gap-4.",
      "Avatar: w-14 h-14 rounded-full object-cover shrink-0. Quote text: italic.",
      "Star rating container: flex gap-1 text-yellow-400. Use mb-4, mt-2 for spacing.",
    ],
  },
];

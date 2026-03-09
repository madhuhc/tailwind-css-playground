import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { ToastProvider } from "@/components/ui/Toast";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tailwind Playground — Master Tailwind CSS v4.2 Visually",
  description:
    "An interactive, open-source playground to learn every Tailwind CSS v4.2 utility class by doing. Live previews, visual examples, and hands-on challenges.",
  keywords: [
    "tailwind css",
    "tailwind v4",
    "css tutorial",
    "interactive learning",
    "utility classes",
    "web development",
  ],
  authors: [{ name: "Tailwind Playground Contributors" }],
  openGraph: {
    title: "Tailwind Playground — Master Tailwind CSS v4.2 Visually",
    description:
      "An interactive, open-source playground to learn every Tailwind CSS v4.2 utility class by doing.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{const t=localStorage.getItem("theme")||"dark";if(t==="dark")document.documentElement.classList.add("dark");else document.documentElement.classList.remove("dark")}catch(e){}`,
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <ThemeProvider>
          <ToastProvider>{children}</ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

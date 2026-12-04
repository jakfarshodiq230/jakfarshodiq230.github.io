"use client";

import { useState } from "react";
import { Download, Menu, Moon, Printer, Sun, X } from "lucide-react";
import { Locale, profile, uiCopy } from "@/data/cv";

interface NavbarProps {
  locale: Locale;
  onToggleLocale: (next: Locale) => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onDownloadPdf: () => void;
  isGeneratingPdf: boolean;
}

const navLinks = [
  { href: "#profile", key: "profile" as const },
  { href: "#experience", key: "experience" as const },
  { href: "#projects", key: "projects" as const },
  { href: "#skills", key: "skills" as const },
  { href: "#certifications", key: "certifications" as const },
  { href: "#contact", key: "contact" as const },
];

export default function Navbar({
  locale,
  onToggleLocale,
  theme,
  onToggleTheme,
  onDownloadPdf,
  isGeneratingPdf,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-[#FAF9F6]/90 backdrop-blur-md print:hidden dark:border-zinc-800/90 dark:bg-[#121316]/90">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-5 sm:px-8">
        {/* Quiet text brand */}
        <a
          href="#top"
          className="font-serif text-base font-semibold tracking-tight text-zinc-900 transition-opacity hover:opacity-75 dark:text-zinc-100"
        >
          {profile.name}
        </a>

        {/* Minimal text navigation */}
        <nav className="hidden items-center gap-5 md:flex" aria-label="Primary">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              {uiCopy.nav[item.key][locale]}
            </a>
          ))}
        </nav>

        {/* Subtle utility controls */}
        <div className="flex items-center gap-3">
          {/* Plain editorial ID / EN toggle */}
          <div
            className="flex items-center gap-1 font-mono text-xs"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onToggleLocale("id")}
              className={`cursor-pointer px-1 py-0.5 transition-colors ${
                locale === "id"
                  ? "font-medium text-zinc-950 underline underline-offset-4 dark:text-zinc-100"
                  : "text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300"
              }`}
              aria-pressed={locale === "id"}
            >
              ID
            </button>
            <span className="text-zinc-300 dark:text-zinc-700">/</span>
            <button
              type="button"
              onClick={() => onToggleLocale("en")}
              className={`cursor-pointer px-1 py-0.5 transition-colors ${
                locale === "en"
                  ? "font-medium text-zinc-950 underline underline-offset-4 dark:text-zinc-100"
                  : "text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300"
              }`}
              aria-pressed={locale === "en"}
            >
              EN
            </button>
          </div>

          <span className="h-3.5 w-px bg-zinc-200 dark:bg-zinc-800" />

          {/* Theme toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="cursor-pointer p-1 text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            title={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          {/* Compact Download PDF button */}
          <button
            type="button"
            onClick={onDownloadPdf}
            disabled={isGeneratingPdf}
            className="hidden cursor-pointer items-center gap-1.5 rounded-md border border-zinc-300 bg-white px-2.5 py-1 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-900 hover:text-zinc-950 disabled:opacity-60 sm:inline-flex dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-400 dark:hover:text-white"
          >
            <Download className="h-3.5 w-3.5" />
            <span>
              {isGeneratingPdf ? "..." : "PDF"}
            </span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="cursor-pointer p-1 text-zinc-600 md:hidden dark:text-zinc-300"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-[#FAF9F6] px-5 py-4 md:hidden dark:border-zinc-800 dark:bg-[#121316]">
          <nav className="flex flex-col gap-2.5" aria-label="Mobile navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
              >
                {uiCopy.nav[item.key][locale]}
              </a>
            ))}
            <div className="mt-2 flex gap-2 border-t border-zinc-200 pt-3 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onDownloadPdf();
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"
              >
                <Download className="h-3.5 w-3.5" />
                {uiCopy.actions.downloadPdf[locale]}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  window.print();
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:text-zinc-200"
              >
                <Printer className="h-3.5 w-3.5" />
                {uiCopy.actions.printCv[locale]}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

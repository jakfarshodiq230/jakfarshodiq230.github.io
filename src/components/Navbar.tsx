"use client";

import { useState } from "react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { Locale, profile, uiCopy } from "@/data/cv";

interface NavbarProps {
  locale: Locale;
  onToggleLocale: (next: Locale) => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

const navLinks = [
  { href: "#about", key: "about" as const },
  { href: "#skills", key: "skills" as const },
  { href: "#experience", key: "experience" as const },
  { href: "#projects", key: "projects" as const },
  { href: "#certifications", key: "certifications" as const },
  { href: "#contact", key: "contact" as const },
];

export default function Navbar({
  locale,
  onToggleLocale,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-slate-200/90 bg-white/85 backdrop-blur-xl transition-colors dark:border-slate-800/90 dark:bg-[#0F172A]/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Monogram */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1E3A8A] font-mono text-sm font-bold text-white shadow-xs transition-transform group-hover:scale-105 dark:bg-sky-500/20 dark:text-sky-300 dark:ring-1 dark:ring-sky-400/30">
            {profile.monogram}
          </span>
          <div className="hidden sm:block">
            <p className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100">
              {profile.name}
            </p>
            <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              Full Stack Engineer
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
            >
              {uiCopy.nav[item.key][locale]}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <div
            className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold dark:border-slate-700/80 dark:bg-slate-800/80"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onToggleLocale("id")}
              className={`cursor-pointer rounded-md px-2 py-1 font-mono transition-colors ${
                locale === "id"
                  ? "bg-blue-700 text-white shadow-xs dark:bg-sky-500 dark:text-slate-950"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
              aria-pressed={locale === "id"}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onToggleLocale("en")}
              className={`cursor-pointer rounded-md px-2 py-1 font-mono transition-colors ${
                locale === "en"
                  ? "bg-blue-700 text-white shadow-xs dark:bg-sky-500 dark:text-slate-950"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
              aria-pressed={locale === "en"}
            >
              EN
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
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

          {/* Download CV CTA */}
          <a
            href={profile.cvPdfPath}
            download="Jakfar_Shodiq_CV_ATS.pdf"
            className="hidden items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white transition-all hover:bg-blue-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            {uiCopy.nav.downloadCv[locale]}
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 md:hidden dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            aria-label="Toggle navigation menu"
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

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-[#162033]">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/80"
              >
                {uiCopy.nav[item.key][locale]}
              </a>
            ))}
            <a
              href={profile.cvPdfPath}
              download="Jakfar_Shodiq_CV_ATS.pdf"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white dark:bg-sky-500 dark:text-slate-950"
            >
              <Download className="h-4 w-4" />
              {uiCopy.hero.primaryCta[locale]}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

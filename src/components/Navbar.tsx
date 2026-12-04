"use client";

import { useEffect, useState } from "react";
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
  { id: "profile", href: "#profile", key: "profile" as const },
  { id: "experience", href: "#experience", key: "experience" as const },
  { id: "projects", href: "#projects", key: "projects" as const },
  { id: "github", href: "#github", key: "github" as const },
  { id: "skills", href: "#skills", key: "skills" as const },
  { id: "contact", href: "#contact", key: "contact" as const },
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
  const [activeSection, setActiveSection] = useState("profile");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 10);

      // If near the bottom of the document, highlight the last nav item (contact)
      const reachedBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 48;
      if (reachedBottom) {
        setActiveSection(navLinks[navLinks.length - 1].id);
        return;
      }

      // Reading anchor line just below the sticky 64px navbar
      const anchorOffset = 150;
      let current = navLinks[0].id;

      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + scrollY;
        if (scrollY + anchorOffset >= top) {
          current = link.id;
        }
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActiveSection();
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 print:hidden ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/85 shadow-[0_1px_12px_rgba(15,23,42,0.04)] backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#0B0F17]/85 dark:shadow-none"
          : "border-b border-transparent bg-[#F5F7FA]/80 backdrop-blur-md dark:bg-[#0B0F17]/80"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Clean executive brand mark */}
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F172A] text-xs font-bold tracking-tight text-white transition-colors group-hover:bg-blue-700 dark:bg-white dark:text-[#0B0F17] dark:group-hover:bg-blue-400">
            JS
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-slate-900 dark:text-white">
              {profile.name}
            </span>
            <span className="hidden text-[11px] text-slate-500 sm:block dark:text-slate-400">
              Full Stack Software Engineer
            </span>
          </div>
        </a>

        {/* Modern Pill Navigation */}
        <nav
          className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-white/90 p-1 shadow-[0_1px_2px_rgba(15,23,42,0.03)] md:flex dark:border-white/[0.08] dark:bg-[#111827]/90"
          aria-label="Primary"
        >
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveSection(item.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  isActive
                    ? "bg-[#0F172A] text-white shadow-2xs dark:bg-white dark:text-[#0B0F17]"
                    : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                {uiCopy.nav[item.key][locale]}
              </a>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Segmented ID / EN */}
          <div
            className="flex items-center gap-0.5 rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-[11px] font-semibold dark:border-white/10 dark:bg-[#111827]"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onToggleLocale("id")}
              className={`cursor-pointer rounded-md px-2.5 py-1 font-mono transition-all ${
                locale === "id"
                  ? "bg-blue-700 text-white shadow-xs dark:bg-blue-600 dark:text-white"
                  : "text-slate-500 hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-white"
              }`}
              aria-pressed={locale === "id"}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onToggleLocale("en")}
              className={`cursor-pointer rounded-md px-2.5 py-1 font-mono transition-all ${
                locale === "en"
                  ? "bg-blue-700 text-white shadow-xs dark:bg-blue-600 dark:text-white"
                  : "text-slate-500 hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-white"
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
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200/90 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-950 dark:border-white/[0.08] dark:bg-[#111827] dark:text-slate-300 dark:hover:border-white/20 dark:hover:text-white"
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            title={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            {theme === "dark" ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>

          {/* Primary Download PDF */}
          <button
            type="button"
            onClick={onDownloadPdf}
            disabled={isGeneratingPdf}
            className="hidden cursor-pointer items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-blue-800 disabled:opacity-60 sm:inline-flex dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{isGeneratingPdf ? "..." : "CV PDF"}</span>
          </button>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 md:hidden dark:border-white/[0.08] dark:bg-[#111827] dark:text-slate-200"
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

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-5 py-4 md:hidden dark:border-white/[0.08] dark:bg-[#111827]">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  setActiveSection(item.id);
                  setMobileOpen(false);
                }}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? "bg-slate-100 text-slate-950 dark:bg-white/[0.08] dark:text-white"
                    : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-white/[0.04]"
                }`}
              >
                {uiCopy.nav[item.key][locale]}
              </a>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-200 pt-3 dark:border-white/[0.08]">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onDownloadPdf();
                }}
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-blue-700 px-3 py-2 text-xs font-semibold text-white"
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
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 dark:border-white/15 dark:text-slate-200"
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

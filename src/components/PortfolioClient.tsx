"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Printer } from "lucide-react";
import {
  certifications,
  experiences,
  extraSections,
  Locale,
  profile,
  ProjectCategory,
  projects,
  skillGroups,
  uiCopy,
} from "@/data/cv";
import { downloadAtsCvPdf } from "@/lib/generateAtsPdf";
import AtsResumeDocument from "./AtsResumeDocument";
import GitHubActivitySection from "./GitHubActivitySection";
import Navbar from "./Navbar";

const projectCategories: ProjectCategory[] = [
  "all",
  "enterprise",
  "pos",
  "academic",
  "ai",
];

function SectionRow({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="border-t border-zinc-200/90 py-11 sm:py-14 dark:border-zinc-800/90"
    >
      <div className="grid gap-6 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-3">
          <h2 className="font-mono text-xs font-medium tracking-wider text-zinc-500 uppercase md:sticky md:top-20 dark:text-zinc-400">
            {label}
          </h2>
        </div>
        <div className="md:col-span-9">{children}</div>
      </div>
    </section>
  );
}

export default function PortfolioClient() {
  const [locale, setLocale] = useState<Locale>("id");
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("cv-theme");
      if (savedTheme === "dark" || savedTheme === "light") {
        setTheme(savedTheme);
        document.documentElement.classList.toggle("dark", savedTheme === "dark");
      } else {
        setTheme("light");
        document.documentElement.classList.remove("dark");
      }

      const savedLocale = localStorage.getItem("cv-locale");
      if (savedLocale === "id" || savedLocale === "en") {
        setLocale(savedLocale);
        document.documentElement.lang = savedLocale;
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleToggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("cv-theme", next);
    } catch {
      // ignore
    }
  };

  const handleToggleLocale = (next: Locale) => {
    setLocale(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem("cv-locale", next);
    } catch {
      // ignore
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleDownloadPdf = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    try {
      await downloadAtsCvPdf(locale);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Web Editorial View (hidden when printing) */}
      <div className="min-h-screen bg-[#FAF9F6] text-[#18181B] transition-colors duration-200 print:hidden dark:bg-[#121316] dark:text-[#EDEDEF]">
        <Navbar
          locale={locale}
          onToggleLocale={handleToggleLocale}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onDownloadPdf={handleDownloadPdf}
          isGeneratingPdf={isGeneratingPdf}
        />

        <main id="top" className="mx-auto max-w-4xl px-5 sm:px-8">
          {/* Editorial Header / Intro */}
          <header id="profile" className="pt-12 pb-12 sm:pt-16 sm:pb-14">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <h1 className="font-serif text-3xl font-semibold tracking-tight text-zinc-950 sm:text-[2.6rem] sm:leading-[1.12] dark:text-zinc-50">
                  {profile.name}
                </h1>
                <p className="mt-2 text-base font-medium text-zinc-700 sm:text-lg dark:text-zinc-300">
                  {profile.role[locale]}
                </p>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  {profile.locationFull}
                </p>
              </div>

              {/* Clean utility actions */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={isGeneratingPdf}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-300"
                >
                  <Download className="h-3.5 w-3.5" />
                  {isGeneratingPdf
                    ? uiCopy.actions.downloadingPdf[locale]
                    : uiCopy.actions.downloadPdf[locale]}
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-500 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-500 dark:hover:text-white"
                >
                  <Printer className="h-3.5 w-3.5" />
                  {uiCopy.actions.printCv[locale]}
                </button>
              </div>
            </div>

            {/* Direct contact bar */}
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-zinc-200/80 py-3 text-sm text-zinc-600 dark:border-zinc-800/90 dark:text-zinc-400">
              <a
                href={`mailto:${profile.email}`}
                className="text-zinc-800 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-[#1D4ED8] hover:decoration-[#1D4ED8] dark:text-zinc-200 dark:decoration-zinc-700 dark:hover:text-sky-400"
              >
                {profile.email}
              </a>
              <span className="text-zinc-300 dark:text-zinc-700">·</span>
              <a
                href={profile.phoneHref}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
              >
                {profile.phone}
              </a>
              <span className="text-zinc-300 dark:text-zinc-700">·</span>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
              </a>
              <span className="text-zinc-300 dark:text-zinc-700">·</span>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="ml-auto inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                    {uiCopy.actions.emailCopied[locale]}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    {uiCopy.actions.copyEmail[locale]}
                  </>
                )}
              </button>
            </div>

            {/* Personal Profile & Education */}
            <div className="mt-7 space-y-4">
              <p className="text-[15.5px] leading-[1.75] text-zinc-700 dark:text-zinc-300">
                {profile.summary[locale]}
              </p>

              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                <span className="font-medium text-zinc-900 dark:text-zinc-200">
                  {uiCopy.sections.education[locale]}:
                </span>{" "}
                {profile.education.degree[locale]}, {profile.education.institution}{" "}
                —{" "}
                <span className="font-mono text-xs text-zinc-700 dark:text-zinc-300">
                  {locale === "id" ? "IPK" : "GPA"} {profile.education.gpa}
                </span>
              </p>
            </div>
          </header>

          {/* WORK EXPERIENCE */}
          <SectionRow
            id="experience"
            label={uiCopy.sections.experience[locale]}
          >
            <div className="space-y-10">
              {experiences.map((exp, idx) => (
                <article
                  key={exp.id}
                  className={
                    idx > 0
                      ? "border-t border-zinc-200/70 pt-9 dark:border-zinc-800/70"
                      : ""
                  }
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                        {exp.role[locale]}
                      </h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        {exp.organization}
                        <span className="mx-1.5 text-zinc-300 dark:text-zinc-700">
                          ·
                        </span>
                        {exp.location}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-4 list-disc space-y-2.5 pl-4 text-sm leading-[1.7] text-zinc-600 marker:text-zinc-400 dark:text-zinc-300 dark:marker:text-zinc-600">
                    {exp.highlights.map((item) => (
                      <li key={item.title.en}>
                        <span className="font-medium text-zinc-900 dark:text-zinc-100">
                          {item.title[locale]}:
                        </span>{" "}
                        {item.description[locale]}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 font-mono text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {exp.tech.join(" · ")}
                  </p>
                </article>
              ))}
            </div>
          </SectionRow>

          {/* INDEPENDENT PROJECTS */}
          <SectionRow id="projects" label={uiCopy.sections.projects[locale]}>
            {/* Understated underline filter tabs */}
            <div
              className="mb-7 flex flex-wrap gap-x-5 gap-y-2 border-b border-zinc-200 pb-2.5 dark:border-zinc-800"
              role="tablist"
              aria-label="Project categories"
            >
              {projectCategories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat)}
                    className={`cursor-pointer pb-1 text-xs transition-colors ${
                      active
                        ? "border-b-2 border-zinc-900 font-semibold text-zinc-950 dark:border-zinc-100 dark:text-zinc-50"
                        : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                    }`}
                  >
                    {uiCopy.projectFilters[cat][locale]}
                  </button>
                );
              })}
            </div>

            <div className="divide-y divide-zinc-200/75 dark:divide-zinc-800/80">
              {filteredProjects.map((project, idx) => (
                <article
                  key={project.id}
                  className={idx === 0 ? "pb-6" : "py-6"}
                >
                  <h3 className="text-[15px] font-semibold text-zinc-950 dark:text-zinc-50">
                    {project.title[locale]}
                  </h3>
                  <p className="mt-1.5 text-sm leading-[1.7] text-zinc-600 dark:text-zinc-300">
                    {project.summary[locale]}
                  </p>
                  <p className="mt-2.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="text-zinc-700 dark:text-zinc-300">
                      Tech:
                    </span>{" "}
                    {project.tech.join(", ")}
                  </p>
                </article>
              ))}
            </div>
          </SectionRow>

          {/* GITHUB CONTRIBUTIONS & ACTIVITY */}
          <SectionRow
            id="github"
            label={locale === "id" ? "Aktivitas GitHub" : "GitHub Activity"}
          >
            <GitHubActivitySection locale={locale} />
          </SectionRow>

          {/* TECHNICAL SKILLS */}
          <SectionRow id="skills" label={uiCopy.sections.skills[locale]}>
            <dl className="divide-y divide-zinc-200/75 dark:divide-zinc-800/80">
              {skillGroups.map((group, idx) => (
                <div
                  key={group.id}
                  className={`grid gap-1.5 sm:grid-cols-12 sm:gap-4 ${
                    idx === 0 ? "pb-4" : "py-4"
                  }`}
                >
                  <dt className="text-sm font-medium text-zinc-900 sm:col-span-4 dark:text-zinc-100">
                    {group.title[locale]}
                  </dt>
                  <dd className="text-sm leading-relaxed text-zinc-600 sm:col-span-8 dark:text-zinc-300">
                    {group.subGroups && group.subGroups.length > 0 ? (
                      <div className="space-y-1">
                        {group.subGroups.map((sub) => (
                          <p key={sub.label.en}>
                            <span className="font-medium text-zinc-800 dark:text-zinc-200">
                              {sub.label[locale]}:
                            </span>{" "}
                            {sub.items.join(", ")}
                          </p>
                        ))}
                      </div>
                    ) : (
                      group.items?.join(", ")
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </SectionRow>

          {/* CERTIFICATIONS & TRAINING */}
          <SectionRow
            id="certifications"
            label={uiCopy.sections.certifications[locale]}
          >
            <ul className="divide-y divide-zinc-200/75 dark:divide-zinc-800/80">
              {certifications.map((cert, idx) => (
                <li
                  key={cert.id}
                  className={`flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-4 ${
                    idx === 0 ? "pb-3.5" : "py-3.5"
                  }`}
                >
                  <span className="text-sm text-zinc-800 dark:text-zinc-200">
                    {cert.title}
                  </span>
                  <span className="shrink-0 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {cert.category[locale]}
                  </span>
                </li>
              ))}
            </ul>
          </SectionRow>

          {/* DYNAMIC EXTRA SECTIONS (automatically renders whenever added in cv.ts) */}
          {extraSections.map((sec) => (
            <SectionRow key={sec.id} id={sec.id} label={sec.title[locale]}>
              {sec.format === "paragraph" && (
                <p className="text-sm leading-[1.75] text-zinc-700 dark:text-zinc-300">
                  {sec.content[locale]}
                </p>
              )}

              {sec.format === "bullets" && (
                <ul className="list-disc space-y-2 pl-4 text-sm leading-relaxed text-zinc-700 marker:text-zinc-400 dark:text-zinc-300">
                  {sec.items.map((item, idx) => (
                    <li key={idx}>{item[locale]}</li>
                  ))}
                </ul>
              )}

              {sec.format === "keyValue" && (
                <dl className="divide-y divide-zinc-200/75 dark:divide-zinc-800/80">
                  {sec.items.map((kv, idx) => (
                    <div
                      key={idx}
                      className={`grid gap-1 sm:grid-cols-12 sm:gap-4 ${
                        idx === 0 ? "pb-3.5" : "py-3.5"
                      }`}
                    >
                      <dt className="text-sm font-medium text-zinc-900 sm:col-span-4 dark:text-zinc-100">
                        {kv.label[locale]}
                      </dt>
                      <dd className="text-sm text-zinc-600 sm:col-span-8 dark:text-zinc-300">
                        {kv.value[locale]}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              {sec.format === "entries" && (
                <div className="space-y-6">
                  {sec.entries.map((entry, idx) => (
                    <div
                      key={idx}
                      className={
                        idx > 0
                          ? "border-t border-zinc-200/70 pt-6 dark:border-zinc-800/70"
                          : ""
                      }
                    >
                      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                        <div>
                          <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                            {entry.heading[locale]}
                          </h3>
                          {entry.subheading && (
                            <p className="text-sm text-zinc-600 dark:text-zinc-400">
                              {entry.subheading[locale]}
                            </p>
                          )}
                        </div>
                        {entry.period && (
                          <span className="shrink-0 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                            {entry.period}
                          </span>
                        )}
                      </div>
                      {entry.description && (
                        <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                          {entry.description[locale]}
                        </p>
                      )}
                      {entry.bullets && entry.bullets.length > 0 && (
                        <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-sm text-zinc-600 marker:text-zinc-400 dark:text-zinc-300">
                          {entry.bullets.map((b, bIdx) => (
                            <li key={bIdx}>{b[locale]}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </SectionRow>
          ))}

          {/* CONTACT */}
          <SectionRow id="contact" label={uiCopy.sections.contact[locale]}>
            <div className="grid gap-y-3 text-sm sm:grid-cols-2 sm:gap-x-8">
              <div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">Email</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-0.5 inline-block font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:text-[#1D4ED8] dark:text-zinc-100 dark:decoration-zinc-700 dark:hover:text-sky-400"
                >
                  {profile.email}
                </a>
              </div>
              <div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  WhatsApp / Telepon
                </p>
                <a
                  href={profile.phoneHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-block font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:text-[#1D4ED8] dark:text-zinc-100 dark:decoration-zinc-700 dark:hover:text-sky-400"
                >
                  {profile.phone}
                </a>
              </div>
              <div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  GitHub
                </p>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-flex items-center gap-1 font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:text-[#1D4ED8] dark:text-zinc-100 dark:decoration-zinc-700 dark:hover:text-sky-400"
                >
                  {profile.githubDisplay}
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
                </a>
              </div>
              <div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  LinkedIn
                </p>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-flex items-center gap-1 font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:text-[#1D4ED8] dark:text-zinc-100 dark:decoration-zinc-700 dark:hover:text-sky-400"
                >
                  {profile.linkedinDisplay}
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
                </a>
              </div>
            </div>
          </SectionRow>
        </main>

        {/* Minimal Footer */}
        <footer className="border-t border-zinc-200/80 py-8 dark:border-zinc-800/90">
          <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-2 px-5 text-xs text-zinc-500 sm:flex-row sm:items-center sm:px-8 dark:text-zinc-400">
            <p>
              © {new Date().getFullYear()} {profile.name}
            </p>
            <p className="font-mono">jakfarshodiq230.github.io</p>
          </div>
        </footer>
      </div>

      {/* Exact 1:1 ATS CV Print Layout (rendered only on print) */}
      <AtsResumeDocument locale={locale} />
    </>
  );
}

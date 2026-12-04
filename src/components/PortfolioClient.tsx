"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  Download,
  GraduationCap,
  MapPin,
  Printer,
} from "lucide-react";
import {
  certifications,
  experiences,
  extraSections,
  Locale,
  profile,
  ProjectCategory,
  projects,
  skillGroups,
  socialLinks,
  uiCopy,
} from "@/data/cv";
import githubSummary from "@/data/github-activity.json";
import { downloadAtsCvPdf } from "@/lib/generateAtsPdf";
import AtsResumeDocument from "./AtsResumeDocument";
import GitHubActivitySection from "./GitHubActivitySection";
import Navbar from "./Navbar";
import Reveal from "./Reveal";
import { SocialIcon, SocialPlatform } from "./SocialIcons";

const SOCIAL_ACCENT: Record<SocialPlatform, string> = {
  whatsapp:
    "bg-[#25D366]/12 text-[#16A34A] group-hover:bg-[#25D366] group-hover:text-white dark:bg-[#25D366]/15 dark:text-[#4ADE80] dark:group-hover:bg-[#25D366] dark:group-hover:text-slate-950",
  linkedin:
    "bg-[#0A66C2]/12 text-[#0A66C2] group-hover:bg-[#0A66C2] group-hover:text-white dark:bg-[#0A66C2]/20 dark:text-[#60A5FA] dark:group-hover:bg-[#0A66C2] dark:group-hover:text-white",
  github:
    "bg-slate-900/10 text-slate-900 group-hover:bg-slate-900 group-hover:text-white dark:bg-white/10 dark:text-white dark:group-hover:bg-white dark:group-hover:text-slate-950",
  email:
    "bg-blue-700/10 text-blue-700 group-hover:bg-blue-700 group-hover:text-white dark:bg-blue-500/15 dark:text-blue-400 dark:group-hover:bg-blue-600 dark:group-hover:text-white",
  telegram:
    "bg-[#229ED9]/12 text-[#229ED9] group-hover:bg-[#229ED9] group-hover:text-white dark:bg-[#229ED9]/20 dark:text-[#38BDF8]",
  instagram:
    "bg-[#E1306C]/12 text-[#E1306C] group-hover:bg-[#E1306C] group-hover:text-white dark:bg-[#E1306C]/20 dark:text-[#F472B6]",
  x:
    "bg-slate-900/10 text-slate-900 group-hover:bg-slate-900 group-hover:text-white dark:bg-white/10 dark:text-white",
  youtube:
    "bg-[#FF0000]/12 text-[#DC2626] group-hover:bg-[#DC2626] group-hover:text-white dark:bg-[#EF4444]/20 dark:text-[#F87171]",
};

const projectCategories: ProjectCategory[] = [
  "all",
  "enterprise",
  "mobile",
  "pos",
  "academic",
  "ai",
];

function SectionHeader({
  index,
  title,
  description,
  rightSlot,
}: {
  index?: string;
  title: string;
  description?: string;
  rightSlot?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {index && (
          <div className="mb-2 flex items-center gap-2">
            <span className="font-mono text-[11px] font-semibold tracking-wider text-blue-700 dark:text-blue-400">
              {index}
            </span>
            <span className="h-px w-6 bg-blue-700/30 dark:bg-blue-400/35" />
          </div>
        )}
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem] dark:text-white">
          {title}
        </h2>
        {description && (
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            {description}
          </p>
        )}
      </div>
      {rightSlot}
    </div>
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

  const latestExperience = experiences[0];
  const totalGithubContribs = (
    githubSummary.totalContributions || 0
  ).toLocaleString(locale === "id" ? "id-ID" : "en-US");

  return (
    <>
      <div className="min-h-screen bg-[#F5F7FA] text-[#0F172A] transition-colors duration-200 print:hidden dark:bg-[#0B0F17] dark:text-[#F1F5F9]">
        <Navbar
          locale={locale}
          onToggleLocale={handleToggleLocale}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onDownloadPdf={handleDownloadPdf}
          isGeneratingPdf={isGeneratingPdf}
        />

        <main id="top">
          {/* EXECUTIVE HERO — Band: Canvas */}
          <section
            id="profile"
            className="section-band-canvas pt-10 pb-14 sm:pt-14 sm:pb-16"
          >
            <div className="hero-enter mx-auto max-w-6xl px-5 sm:px-8">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
              {/* Primary Profile Block */}
              <div className="surface-card flex flex-col justify-between p-6 sm:p-9 lg:col-span-8">
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" />
                      {profile.locationFull}
                    </span>
                    <span className="text-slate-300 dark:text-slate-700">•</span>
                    <span>
                      {locale === "id"
                        ? "6+ Tahun Pengalaman Industri"
                        : "6+ Years Industry Experience"}
                    </span>
                  </div>

                  <h1 className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-5xl dark:text-white">
                    {profile.name}
                  </h1>

                  <p className="mt-2 text-lg font-semibold text-blue-700 sm:text-xl dark:text-blue-400">
                    {profile.role[locale]}
                  </p>

                  <p className="mt-5 text-justify text-[15px] leading-[1.78] text-slate-600 dark:text-slate-300">
                    {profile.summary[locale]}
                  </p>
                </div>

                {/* Action Row */}
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6 dark:border-white/[0.06]">
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    disabled={isGeneratingPdf}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-blue-700 disabled:opacity-60 dark:bg-white dark:text-[#0B0F17] dark:hover:bg-blue-400"
                  >
                    <Download className="h-4 w-4" />
                    {isGeneratingPdf
                      ? uiCopy.actions.downloadingPdf[locale]
                      : uiCopy.actions.downloadPdf[locale]}
                  </button>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-100 dark:hover:border-white/20 dark:hover:bg-white/[0.06]"
                  >
                    <Printer className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                    {uiCopy.actions.printCv[locale]}
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.05] dark:hover:text-white"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        {uiCopy.actions.emailCopied[locale]}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        {profile.email}
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Executive Quick-Scan Card for HRD */}
              <aside className="surface-card flex flex-col justify-between p-6 sm:p-7 lg:col-span-4">
                <div className="space-y-5">
                  <p className="text-xs font-bold tracking-wider text-slate-400 uppercase dark:text-slate-500">
                    {locale === "id" ? "Ringkasan Profil" : "Executive Summary"}
                  </p>

                  {/* Latest Role */}
                  <div className="flex items-start gap-3">
                    <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" />
                    <div>
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {locale === "id" ? "Peran Terbaru" : "Latest Role"}
                      </p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {latestExperience.role[locale]}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {latestExperience.organization} ({latestExperience.period})
                      </p>
                    </div>
                  </div>

                  {/* Education */}
                  <div className="flex items-start gap-3">
                    <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" />
                    <div>
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {uiCopy.sections.education[locale]}
                      </p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {profile.education.degree[locale]}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {profile.education.institution} ·{" "}
                        <span className="font-mono font-medium text-slate-800 dark:text-slate-200">
                          {locale === "id" ? "IPK" : "GPA"} {profile.education.gpa}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Core Stack */}
                  <div className="border-t border-slate-100 pt-4 dark:border-white/[0.06]">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {locale === "id" ? "Teknologi Utama" : "Core Stack"}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {[
                        "Golang",
                        "Laravel",
                        "Odoo ERP",
                        "React Native",
                        "Python",
                        "Vue.js",
                        "Next.js",
                        "GitHub Actions",
                        "Docker",
                        "Remote VPS",
                      ].map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-white/[0.06] dark:text-slate-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Live GitHub Strip & Links */}
                <div className="mt-6 space-y-3 border-t border-slate-100 pt-4 dark:border-white/[0.06]">
                  <a
                    href="#github"
                    className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 transition-colors hover:bg-slate-100 dark:bg-white/[0.03] dark:hover:bg-white/[0.06]"
                  >
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      GitHub (12m)
                    </span>
                    <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      {totalGithubContribs}{" "}
                      {locale === "id" ? "kontribusi" : "contribs"}
                    </span>
                  </a>

                  <div className="flex items-center gap-2 text-xs font-medium">
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-2 text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/[0.04]"
                    >
                      <SocialIcon platform="github" className="h-3.5 w-3.5" />
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                    </a>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-2 text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/[0.04]"
                    >
                      <SocialIcon platform="linkedin" className="h-3.5 w-3.5 text-[#0A66C2] dark:text-[#60A5FA]" />
                      LinkedIn
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                    </a>
                  </div>
                </div>
              </aside>
              </div>
            </div>
          </section>

          {/* WORK EXPERIENCE — Band: Paper */}
          <section
            id="experience"
            className="section-band-paper py-14 sm:py-20"
          >
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <Reveal>
                <SectionHeader
                  index="01"
                  title={uiCopy.sections.experience[locale]}
                  description={
                    locale === "id"
                      ? "Pengalaman membangun sistem skala enterprise, instansi pemerintahan, ekosistem akademik, dan pengajaran."
                      : "Track record delivering enterprise platforms, public-sector systems, higher-education ecosystems, and instruction."
                  }
                />
              </Reveal>

              <div className="space-y-5">
                {experiences.map((exp, idx) => (
                  <Reveal key={exp.id} delayMs={Math.min(idx * 50, 150)}>
                    <article className="surface-card-interactive overflow-hidden p-6 sm:p-7">
                      <div className="grid gap-5 lg:grid-cols-12">
                        {/* Left Meta Column */}
                        <div className="lg:col-span-3">
                          <div className="inline-flex items-center gap-2">
                            <span
                              className={`h-2 w-2 rounded-full ${
                                idx === 0
                                  ? "bg-blue-700 dark:bg-blue-400"
                                  : "bg-slate-300 dark:bg-slate-600"
                              }`}
                            />
                            <span className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-200">
                              {exp.period}
                            </span>
                          </div>

                          <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
                            {exp.organization}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            {exp.location} · {exp.type[locale]}
                          </p>
                        </div>

                        {/* Right Detail Column */}
                        <div className="lg:col-span-9">
                          <h3 className="text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                            {exp.role[locale]}
                          </h3>

                          <ul className="mt-4 space-y-2.5 text-sm leading-[1.72] text-slate-600 dark:text-slate-300">
                            {exp.highlights.map((item) => (
                              <li key={item.title.en} className="flex gap-2.5">
                                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300 dark:bg-slate-600" />
                                <div className="text-justify">
                                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                                    {item.title[locale]}:
                                  </span>{" "}
                                  {item.description[locale]}
                                </div>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 dark:border-white/[0.06]">
                            {exp.tech.map((t) => (
                              <span
                                key={t}
                                className="rounded-md bg-slate-100/90 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:bg-white/[0.05] dark:text-slate-300"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* INDEPENDENT PROJECTS — Band: Canvas */}
          <section
            id="projects"
            className="section-band-canvas py-14 sm:py-20"
          >
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <Reveal>
                <SectionHeader
                  index="02"
                  title={uiCopy.sections.projects[locale]}
                  description={
                    locale === "id"
                      ? "Implementasi sistem produksi mulai dari microservices Golang, integrasi PDDIKTI, POS ritel, hingga riset NLP."
                      : "Production software spanning Golang microservices, PDDIKTI integration, retail POS suites, and NLP research."
                  }
                  rightSlot={
                    <div
                      className="inline-flex flex-wrap gap-1 rounded-xl border border-slate-200/80 bg-slate-200/50 p-1 dark:border-white/[0.08] dark:bg-[#111827]"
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
                            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                              active
                                ? "bg-white text-slate-950 shadow-2xs dark:bg-white/[0.12] dark:text-white"
                                : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                            }`}
                          >
                            {uiCopy.projectFilters[cat][locale]}
                          </button>
                        );
                      })}
                    </div>
                  }
                />
              </Reveal>

              <div className="grid gap-5 md:grid-cols-2">
                {filteredProjects.map((project, idx) => (
                  <Reveal key={project.id} delayMs={Math.min((idx % 2) * 60, 120)}>
                    <article className="surface-card-interactive flex h-full flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-semibold text-blue-700 uppercase dark:text-blue-400">
                            {uiCopy.projectFilters[project.category][locale]}
                          </span>
                          {project.repoUrl && !project.isPrivateRepo && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-0.5 font-mono text-[11px] font-medium text-slate-500 transition-colors hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-400"
                            >
                              GitHub
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                        <h3 className="mt-2 text-base font-bold tracking-tight text-slate-950 sm:text-[17px] dark:text-white">
                          {project.title[locale]}
                        </h3>
                        <p className="mt-2.5 text-justify text-sm leading-[1.7] text-slate-600 dark:text-slate-300">
                          {project.summary[locale]}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 dark:border-white/[0.06]">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-md bg-slate-100/90 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-white/[0.05] dark:text-slate-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* GITHUB CONTRIBUTIONS & ACTIVITY — Band: Paper */}
          <section
            id="github"
            className="section-band-paper py-14 sm:py-20"
          >
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <Reveal>
                <SectionHeader
                  index="03"
                  title={locale === "id" ? "Aktivitas GitHub" : "GitHub Activity"}
                  description={
                    locale === "id"
                      ? "Riwayat kontribusi langsung dari akun GitHub jakfarshodiq230, mencakup repositori publik maupun privat."
                      : "Live contribution history from jakfarshodiq230 covering both public and private repositories."
                  }
                />
              </Reveal>
              <Reveal delayMs={70}>
                <GitHubActivitySection locale={locale} />
              </Reveal>
            </div>
          </section>

          {/* TECHNICAL SKILLS — Band: Canvas */}
          <section
            id="skills"
            className="section-band-canvas py-14 sm:py-20"
          >
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <Reveal>
                <SectionHeader
                  index="04"
                  title={uiCopy.sections.skills[locale]}
                  description={
                    locale === "id"
                      ? "Keahlian teknis yang digunakan sehari-hari dalam pengembangan backend, frontend, basis data, dan infrastruktur."
                      : "Core engineering stack across backend services, frontend interfaces, databases, and infrastructure."
                  }
                />
              </Reveal>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {skillGroups.map((group, idx) => (
                  <Reveal key={group.id} delayMs={(idx % 3) * 55}>
                    <div className="surface-card h-full p-6">
                      <div className="flex items-center gap-2">
                        <span className="h-4 w-1 rounded-full bg-blue-700 dark:bg-blue-400" />
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                          {group.title[locale]}
                        </h3>
                      </div>

                      {group.subGroups && group.subGroups.length > 0 ? (
                        <div className="mt-4 space-y-3.5">
                          {group.subGroups.map((sub) => (
                            <div key={sub.label.en}>
                              <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                                {sub.label[locale]}
                              </p>
                              <div className="mt-1.5 flex flex-wrap gap-1.5">
                                {sub.items.map((skill) => (
                                  <span
                                    key={skill}
                                    className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-white/[0.06] dark:text-slate-200"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {group.items?.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-white/[0.06] dark:text-slate-200"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* CERTIFICATIONS — Band: Paper */}
          <section
            id="certifications"
            className="section-band-paper py-14 sm:py-20"
          >
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <Reveal>
                <SectionHeader
                  index="05"
                  title={uiCopy.sections.certifications[locale]}
                />
              </Reveal>

              <div className="grid gap-4 sm:grid-cols-2">
                {certifications.map((cert, idx) => (
                  <Reveal key={cert.id} delayMs={(idx % 2) * 55}>
                    <div className="surface-card flex h-full flex-col justify-between gap-2 p-5">
                      <span className="font-mono text-[11px] font-semibold text-blue-700 uppercase dark:text-blue-400">
                        {cert.category[locale]}
                      </span>
                      <h3 className="text-sm font-semibold leading-snug text-slate-900 sm:text-[15px] dark:text-slate-100">
                        {cert.title}
                      </h3>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* DYNAMIC EXTRA SECTIONS (automatically alternates bands whenever added in cv.ts) */}
          {extraSections.map((sec, sIdx) => (
            <section
              key={sec.id}
              id={sec.id}
              className={`${sIdx % 2 === 0 ? "section-band-canvas" : "section-band-paper"} py-14 sm:py-20`}
            >
              <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <Reveal>
                  <SectionHeader
                    index={String(6 + sIdx).padStart(2, "0")}
                    title={sec.title[locale]}
                  />
                </Reveal>

                <Reveal delayMs={60}>
                  <div className="surface-card p-6 sm:p-7">
                    {sec.format === "paragraph" && (
                      <p className="text-justify text-sm leading-[1.75] text-slate-600 dark:text-slate-300">
                        {sec.content[locale]}
                      </p>
                    )}

                    {sec.format === "bullets" && (
                      <ul className="space-y-2 text-justify text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {sec.items.map((item, idx) => (
                          <li key={idx} className="flex gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700 dark:bg-blue-400" />
                            <span>{item[locale]}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {sec.format === "keyValue" && (
                      <dl className="divide-y divide-slate-100 dark:divide-white/[0.06]">
                        {sec.items.map((kv, idx) => (
                          <div
                            key={idx}
                            className={`grid gap-1 sm:grid-cols-12 sm:gap-4 ${
                              idx === 0 ? "pb-3.5" : "py-3.5"
                            }`}
                          >
                            <dt className="text-sm font-semibold text-slate-900 sm:col-span-4 dark:text-white">
                              {kv.label[locale]}
                            </dt>
                            <dd className="text-sm text-slate-600 sm:col-span-8 dark:text-slate-300">
                              {kv.value[locale]}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    {sec.format === "entries" && (
                      <div className="divide-y divide-slate-100 dark:divide-white/[0.06]">
                        {sec.entries.map((entry, idx) => (
                          <div key={idx} className={idx === 0 ? "pb-5" : "py-5"}>
                            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                              <div>
                                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                                  {entry.heading[locale]}
                                </h3>
                                {entry.subheading && (
                                  <p className="text-sm text-slate-600 dark:text-slate-400">
                                    {entry.subheading[locale]}
                                  </p>
                                )}
                              </div>
                              {entry.period && (
                                <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                                  {entry.period}
                                </span>
                              )}
                            </div>
                            {entry.description && (
                              <p className="mt-2 text-justify text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                {entry.description[locale]}
                              </p>
                            )}
                            {entry.bullets && entry.bullets.length > 0 && (
                              <ul className="mt-2.5 space-y-1.5 text-justify text-sm text-slate-600 dark:text-slate-300">
                                {entry.bullets.map((b, bIdx) => (
                                  <li key={bIdx} className="flex gap-2.5">
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300 dark:bg-slate-600" />
                                    <span>{b[locale]}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </Reveal>
              </div>
            </section>
          ))}

          {/* CONTACT & SOCIAL MEDIA — Band: Canvas */}
          <section
            id="contact"
            className="section-band-canvas py-14 pb-20 sm:py-20"
          >
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <Reveal>
                <SectionHeader
                  index={String(6 + extraSections.length).padStart(2, "0")}
                  title={
                    locale === "id"
                      ? "Kontak & Media Sosial"
                      : "Contact & Social Media"
                  }
                  description={
                    locale === "id"
                      ? "Klik langsung salah satu kanal di bawah untuk terhubung lewat WhatsApp, LinkedIn, GitHub, atau Email."
                      : "Click any channel below to connect directly via WhatsApp, LinkedIn, GitHub, or Email."
                  }
                  rightSlot={
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex cursor-pointer items-center gap-1.5 self-start rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-slate-300 hover:text-slate-950 sm:self-auto dark:border-white/10 dark:bg-[#111827] dark:text-slate-200 dark:hover:border-white/20 dark:hover:text-white"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          {uiCopy.actions.emailCopied[locale]}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          {uiCopy.actions.copyEmail[locale]}
                        </>
                      )}
                    </button>
                  }
                />
              </Reveal>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {socialLinks.map((social, idx) => {
                  const isExternal = social.platform !== "email";
                  return (
                    <Reveal key={social.id} delayMs={idx * 55}>
                      <a
                        href={social.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="surface-card-interactive group flex h-full flex-col justify-between p-5"
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${SOCIAL_ACCENT[social.platform]}`}
                          >
                            <SocialIcon
                              platform={social.platform}
                              className="h-5 w-5"
                            />
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-900 dark:group-hover:text-white" />
                        </div>

                        <div className="mt-5">
                          <p className="text-sm font-bold text-slate-900 dark:text-white">
                            {social.label}
                          </p>
                          <p className="mt-0.5 truncate font-mono text-xs text-slate-600 dark:text-slate-300">
                            {social.handle}
                          </p>
                          <p className="mt-2.5 text-[11px] font-medium text-blue-700 group-hover:underline dark:text-blue-400">
                            {social.actionText[locale]} →
                          </p>
                        </div>
                      </a>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>
        </main>

        {/* Clean Footer */}
        <footer className="border-t border-slate-200/80 bg-white/70 py-7 dark:border-white/[0.08] dark:bg-[#0B0F17]">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 text-xs text-slate-500 sm:flex-row sm:px-8 dark:text-slate-400">
            <p>
              © {new Date().getFullYear()} {profile.name} — Full Stack Software Engineer
            </p>
            <p className="font-mono text-[11px]">jakfarshodiq230.github.io</p>
          </div>
        </footer>
      </div>

      {/* Exact 1:1 ATS CV Print Layout (rendered only on print) */}
      <AtsResumeDocument locale={locale} />
    </>
  );
}

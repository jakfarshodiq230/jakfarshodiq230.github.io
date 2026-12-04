"use client";

import { useEffect, useState } from "react";
import {
  Award,
  Briefcase,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Database,
  Download,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Layers,
  Layout,
  Mail,
  MapPin,
  Network,
  Phone,
  Server,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  certifications,
  experiences,
  Locale,
  profile,
  ProjectCategory,
  projects,
  SkillGroup,
  skillGroups,
  uiCopy,
} from "@/data/cv";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

function SkillIcon({ icon }: { icon: SkillGroup["icon"] }) {
  const cls = "h-5 w-5 text-blue-700 dark:text-sky-400";
  switch (icon) {
    case "code":
      return <Code2 className={cls} />;
    case "server":
      return <Server className={cls} />;
    case "layout":
      return <Layout className={cls} />;
    case "database":
      return <Database className={cls} />;
    case "network":
      return <Network className={cls} />;
    case "wrench":
      return <Wrench className={cls} />;
  }
}

function SectionHeading({
  badge,
  title,
  subtitle,
}: {
  badge: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="max-w-2xl">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono text-xs font-medium text-blue-800 dark:border-sky-500/25 dark:bg-sky-500/10 dark:text-sky-300">
        {badge}
      </span>
      <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}

const projectCategories: ProjectCategory[] = [
  "all",
  "enterprise",
  "pos",
  "academic",
  "ai",
];

export default function PortfolioClient() {
  const [locale, setLocale] = useState<Locale>("id");
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [copiedEmail, setCopiedEmail] = useState(false);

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
      // ignore storage errors in restricted environments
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
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B] transition-colors duration-200 dark:bg-[#0F172A] dark:text-[#E2E8F0]">
      <Navbar
        locale={locale}
        onToggleLocale={handleToggleLocale}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main>
        <HeroSection locale={locale} />

        {/* ABOUT & EDUCATION */}
        <section id="about" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge={uiCopy.sections.aboutBadge[locale]}
              title={uiCopy.sections.aboutTitle[locale]}
            />

            <div className="mt-8 grid gap-6 lg:grid-cols-12">
              {/* Personal Profile */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8 lg:col-span-7 dark:border-slate-700/80 dark:bg-[#162033]">
                <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
                  {profile.summary[locale]}
                </p>

                <div className="mt-7 border-t border-slate-200 pt-6 dark:border-slate-700/80">
                  <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    <Sparkles className="h-4 w-4 text-blue-700 dark:text-sky-400" />
                    {uiCopy.sections.competenciesTitle[locale]}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {profile.coreCompetencies.map((item) => (
                      <span
                        key={item.en}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-blue-700 dark:text-sky-400" />
                        {item[locale]}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Education Card */}
              <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8 lg:col-span-5 dark:border-slate-700/80 dark:bg-[#162033]">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-sky-500/15 dark:text-sky-400">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-mono text-xs font-medium text-blue-700 dark:text-sky-400">
                        {uiCopy.sections.educationTitle[locale]}
                      </p>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">
                        {profile.education.degree[locale]}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    <p className="font-semibold text-slate-900 dark:text-slate-100">
                      {profile.education.institution}
                    </p>
                    <p className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5" />
                      {profile.education.location}
                    </p>
                    <p className="pt-2 leading-relaxed text-slate-600 dark:text-slate-400">
                      {profile.education.focus[locale]}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between rounded-xl border border-blue-200/80 bg-blue-50/70 px-4 py-3 dark:border-sky-500/20 dark:bg-sky-500/10">
                  <span className="text-xs font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-300">
                    {locale === "id"
                      ? "Indeks Prestasi Kumulatif"
                      : "Cumulative GPA"}
                  </span>
                  <span className="font-mono text-lg font-bold text-blue-800 dark:text-sky-300">
                    {profile.education.gpa}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TECHNICAL SKILLS */}
        <section
          id="skills"
          className="border-y border-slate-200/90 bg-slate-100/70 py-16 sm:py-24 dark:border-slate-800/90 dark:bg-[#111b2e]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge={uiCopy.sections.skillsBadge[locale]}
              title={uiCopy.sections.skillsTitle[locale]}
              subtitle={uiCopy.sections.skillsSubtitle[locale]}
            />

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map((group) => (
                <div
                  key={group.id}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-sm dark:border-slate-700/80 dark:bg-[#162033] dark:hover:border-sky-500/40"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 dark:bg-sky-500/15">
                      <SkillIcon icon={group.icon} />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                      {group.title[locale]}
                    </h3>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WORK EXPERIENCE TIMELINE */}
        <section id="experience" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge={uiCopy.sections.expBadge[locale]}
              title={uiCopy.sections.expTitle[locale]}
              subtitle={uiCopy.sections.expSubtitle[locale]}
            />

            <div className="relative mt-12 space-y-8 before:absolute before:top-2 before:bottom-2 before:left-[15px] before:w-px before:bg-slate-200 sm:before:left-[19px] dark:before:bg-slate-700/80">
              {experiences.map((exp, idx) => (
                <article key={exp.id} className="relative pl-11 sm:pl-14">
                  {/* Timeline Node */}
                  <span
                    className={`absolute top-6 left-2 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:left-3 ${
                      idx === 0
                        ? "border-blue-700 bg-blue-50 ring-4 ring-blue-100 dark:border-sky-400 dark:bg-sky-500/20 dark:ring-sky-500/15"
                        : "border-slate-300 bg-white dark:border-slate-600 dark:bg-[#0F172A]"
                    }`}
                  >
                    {idx === 0 && (
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-700 dark:bg-sky-400" />
                    )}
                  </span>

                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-colors hover:border-blue-300 sm:p-7 dark:border-slate-700/80 dark:bg-[#162033] dark:hover:border-sky-500/40">
                    {/* Header */}
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-bold text-slate-900 sm:text-xl dark:text-slate-50">
                            {exp.role[locale]}
                          </h3>
                          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            {exp.type[locale]}
                          </span>
                        </div>
                        <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm font-semibold text-blue-700 dark:text-sky-400">
                          <Briefcase className="h-4 w-4 shrink-0" />
                          <span>{exp.organization}</span>
                          <span className="text-slate-300 dark:text-slate-600">
                            •
                          </span>
                          <span className="font-normal text-slate-500 dark:text-slate-400">
                            {exp.location}
                          </span>
                        </p>
                      </div>

                      <span className="inline-flex shrink-0 self-start rounded-lg border border-blue-200 bg-blue-50 px-3 py-1 font-mono text-xs font-semibold text-blue-800 dark:border-sky-500/25 dark:bg-sky-500/10 dark:text-sky-300">
                        {exp.period}
                      </span>
                    </div>

                    {/* Highlights */}
                    <ul className="mt-5 space-y-3">
                      {exp.highlights.map((item) => (
                        <li
                          key={item.title.en}
                          className="flex gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600/80 dark:bg-sky-400/80" />
                          <div>
                            <span className="font-semibold text-slate-900 dark:text-slate-100">
                              {item.title[locale]}:{" "}
                            </span>
                            <span>{item.description[locale]}</span>
                          </div>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Pills */}
                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 dark:border-slate-700/70">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800/90 dark:text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* INDEPENDENT PROJECTS */}
        <section
          id="projects"
          className="border-y border-slate-200/90 bg-slate-100/70 py-16 sm:py-24 dark:border-slate-800/90 dark:bg-[#111b2e]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                badge={uiCopy.sections.projBadge[locale]}
                title={uiCopy.sections.projTitle[locale]}
                subtitle={uiCopy.sections.projSubtitle[locale]}
              />

              {/* Category Filter Tabs */}
              <div
                className="no-print flex flex-wrap gap-2"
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
                      className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                        active
                          ? "bg-blue-700 text-white shadow-xs dark:bg-sky-500 dark:text-slate-950"
                          : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-slate-900 dark:border-slate-700 dark:bg-[#162033] dark:text-slate-300 dark:hover:text-white"
                      }`}
                    >
                      {uiCopy.projectFilters[cat][locale]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-slate-700/80 dark:bg-[#162033] dark:hover:border-sky-500/40"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-sky-500/15 dark:text-sky-400">
                        <FolderGit2 className="h-5 w-5" />
                      </div>
                      {project.highlightMetric && (
                        <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                          {project.highlightMetric[locale]}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-700 dark:text-slate-50 dark:group-hover:text-sky-300">
                      {project.title[locale]}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.summary[locale]}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 dark:border-slate-700/70">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS & TRAINING */}
        <section id="certifications" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge={uiCopy.sections.certBadge[locale]}
              title={uiCopy.sections.certTitle[locale]}
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition-colors hover:border-blue-300 dark:border-slate-700/80 dark:bg-[#162033] dark:hover:border-sky-500/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-sky-500/15 dark:text-sky-400">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] font-semibold text-blue-700 uppercase dark:text-sky-400">
                      {cert.category[locale]}
                    </span>
                    <h3 className="mt-1 text-sm font-semibold leading-snug text-slate-900 sm:text-base dark:text-slate-100">
                      {cert.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section
          id="contact"
          className="border-t border-slate-200/90 bg-slate-100/70 py-16 sm:py-24 dark:border-slate-800/90 dark:bg-[#111b2e]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-xs sm:p-12 dark:border-slate-700/80 dark:bg-[#162033]">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono text-xs font-medium text-blue-800 dark:border-sky-500/25 dark:bg-sky-500/10 dark:text-sky-300">
                    {uiCopy.sections.contactBadge[locale]}
                  </span>
                  <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
                    {uiCopy.sections.contactTitle[locale]}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                    {uiCopy.sections.contactSubtitle[locale]}
                  </p>

                  <div className="no-print mt-7 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-4 w-4" />
                          {uiCopy.sections.emailCopied[locale]}
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          {uiCopy.sections.copyEmail[locale]}
                        </>
                      )}
                    </button>

                    <a
                      href={profile.cvPdfPath}
                      download="Jakfar_Shodiq_CV_ATS.pdf"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
                    >
                      <Download className="h-4 w-4" />
                      {uiCopy.hero.primaryCta[locale]}
                    </a>
                  </div>
                </div>

                {/* Contact Cards */}
                <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-6">
                  <a
                    href={`mailto:${profile.email}`}
                    className="group flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-slate-50 p-4 transition-all hover:border-blue-300 hover:bg-blue-50/40 dark:border-slate-700/80 dark:bg-slate-800/60 dark:hover:border-sky-500/40"
                  >
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-blue-700 dark:text-sky-400" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Email
                      </p>
                      <p className="mt-0.5 truncate text-sm font-semibold text-slate-900 group-hover:text-blue-700 dark:text-slate-100 dark:group-hover:text-sky-300">
                        {profile.email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={profile.phoneHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-slate-50 p-4 transition-all hover:border-blue-300 hover:bg-blue-50/40 dark:border-slate-700/80 dark:bg-slate-800/60 dark:hover:border-sky-500/40"
                  >
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-blue-700 dark:text-sky-400" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {uiCopy.sections.whatsappLabel[locale]}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-900 group-hover:text-blue-700 dark:text-slate-100 dark:group-hover:text-sky-300">
                        {profile.phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-slate-50 p-4 transition-all hover:border-blue-300 hover:bg-blue-50/40 dark:border-slate-700/80 dark:bg-slate-800/60 dark:hover:border-sky-500/40"
                  >
                    <GitHubIcon className="mt-0.5 h-5 w-5 shrink-0 text-blue-700 dark:text-sky-400" />
                    <div className="min-w-0">
                      <p className="flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                        GitHub <ExternalLink className="h-3 w-3" />
                      </p>
                      <p className="mt-0.5 truncate text-sm font-semibold text-slate-900 group-hover:text-blue-700 dark:text-slate-100 dark:group-hover:text-sky-300">
                        {profile.githubHandle}
                      </p>
                    </div>
                  </a>

                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-slate-50 p-4 transition-all hover:border-blue-300 hover:bg-blue-50/40 dark:border-slate-700/80 dark:bg-slate-800/60 dark:hover:border-sky-500/40"
                  >
                    <LinkedInIcon className="mt-0.5 h-5 w-5 shrink-0 text-blue-700 dark:text-sky-400" />
                    <div className="min-w-0">
                      <p className="flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                        LinkedIn <ExternalLink className="h-3 w-3" />
                      </p>
                      <p className="mt-0.5 truncate text-sm font-semibold text-slate-900 group-hover:text-blue-700 dark:text-slate-100 dark:group-hover:text-sky-300">
                        {profile.linkedinHandle}
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200/90 bg-white py-8 dark:border-slate-800/90 dark:bg-[#0F172A]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-blue-700 dark:text-sky-400" />
            <span>
              © {new Date().getFullYear()} {profile.name}.{" "}
              {uiCopy.sections.footerNote[locale]}
            </span>
          </div>
          <p className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
            jakfarshodiq230.github.io
          </p>
        </div>
      </footer>
    </div>
  );
}

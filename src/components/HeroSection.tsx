"use client";

import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Printer,
  Terminal,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { Locale, profile, uiCopy } from "@/data/cv";

interface HeroSectionProps {
  locale: Locale;
}

export default function HeroSection({ locale }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 bg-engineering-grid pt-14 pb-16 sm:pt-20 sm:pb-24 dark:border-slate-800/80"
    >
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-emerald-500/15 via-cyan-500/15 to-blue-500/10 blur-3xl dark:from-emerald-500/20 dark:via-cyan-500/15 dark:to-indigo-500/10"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {profile.availability[locale]}
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08] dark:text-white">
              {profile.name}
            </h1>

            <p className="mt-3 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text font-mono text-lg font-semibold text-transparent sm:text-xl dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-400">
              {profile.role[locale]}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {profile.heroTagline[locale]}
            </p>

            {/* Quick Location & Social Row */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                {profile.location}
              </span>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>jakfarshodiq230</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                <Mail className="h-4 w-4" />
                <span>{profile.email}</span>
              </a>
            </div>

            {/* Action Buttons */}
            <div className="no-print mt-8 flex flex-wrap items-center gap-3">
              <a
                href={profile.cvPdfPath}
                download="Jakfar_Shodiq_CV_ATS.pdf"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all hover:-translate-y-0.5 hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:shadow-emerald-500/20 dark:hover:bg-emerald-400"
              >
                <Download className="h-4 w-4" />
                {uiCopy.hero.primaryCta[locale]}
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-emerald-500/60 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:border-emerald-400/60 dark:hover:text-emerald-300"
              >
                {uiCopy.hero.secondaryCta[locale]}
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-transparent px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:bg-slate-900 dark:hover:text-slate-200"
              >
                <Printer className="h-4 w-4" />
                {uiCopy.hero.printCta[locale]}
              </button>
            </div>
          </div>

          {/* Right Engineered Code / Spec Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white/95 shadow-xl shadow-slate-900/5 backdrop-blur dark:border-slate-800 dark:bg-[#0d1424]/95 dark:shadow-black/40">
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/80">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-emerald-500" />
                  {uiCopy.hero.terminalTitle[locale]}
                </div>
                <span className="w-10" />
              </div>

              {/* JSON Body */}
              <div className="p-5 font-mono text-[13px] leading-6 text-slate-700 dark:text-slate-300">
                <p className="text-slate-400 dark:text-slate-500">{"{"}</p>
                <div className="space-y-1 pl-4">
                  <p>
                    <span className="text-cyan-700 dark:text-cyan-400">
                      &quot;engineer&quot;
                    </span>
                    : <span className="text-emerald-700 dark:text-emerald-300">&quot;Jakfar Shodiq&quot;</span>,
                  </p>
                  <p>
                    <span className="text-cyan-700 dark:text-cyan-400">
                      &quot;experience&quot;
                    </span>
                    : <span className="text-amber-600 dark:text-amber-300">&quot;6+ years&quot;</span>,
                  </p>
                  <p>
                    <span className="text-cyan-700 dark:text-cyan-400">
                      &quot;coreStack&quot;
                    </span>
                    : [
                    <span className="text-emerald-700 dark:text-emerald-300">
                      &quot;Golang&quot;
                    </span>
                    ,{" "}
                    <span className="text-emerald-700 dark:text-emerald-300">
                      &quot;Laravel&quot;
                    </span>
                    ,{" "}
                    <span className="text-emerald-700 dark:text-emerald-300">
                      &quot;Python&quot;
                    </span>
                    ,{" "}
                    <span className="text-emerald-700 dark:text-emerald-300">
                      &quot;Vue.js&quot;
                    </span>
                    ,{" "}
                    <span className="text-emerald-700 dark:text-emerald-300">
                      &quot;Next.js&quot;
                    </span>
                    ],
                  </p>
                  <p>
                    <span className="text-cyan-700 dark:text-cyan-400">
                      &quot;architecture&quot;
                    </span>
                    : [
                    <span className="text-emerald-700 dark:text-emerald-300">
                      &quot;Microservices&quot;
                    </span>
                    ,{" "}
                    <span className="text-emerald-700 dark:text-emerald-300">
                      &quot;REST API&quot;
                    </span>
                    ,{" "}
                    <span className="text-emerald-700 dark:text-emerald-300">
                      &quot;LDAP SSO&quot;
                    </span>
                    ,{" "}
                    <span className="text-emerald-700 dark:text-emerald-300">
                      &quot;Docker CI/CD&quot;
                    </span>
                    ],
                  </p>
                  <p>
                    <span className="text-cyan-700 dark:text-cyan-400">
                      &quot;databases&quot;
                    </span>
                    : [
                    <span className="text-emerald-700 dark:text-emerald-300">
                      &quot;PostgreSQL&quot;
                    </span>
                    ,{" "}
                    <span className="text-emerald-700 dark:text-emerald-300">
                      &quot;MySQL&quot;
                    </span>
                    ,{" "}
                    <span className="text-emerald-700 dark:text-emerald-300">
                      &quot;MongoDB&quot;
                    </span>
                    ,{" "}
                    <span className="text-emerald-700 dark:text-emerald-300">
                      &quot;Redis&quot;
                    </span>
                    ],
                  </p>
                  <p>
                    <span className="text-cyan-700 dark:text-cyan-400">
                      &quot;education&quot;
                    </span>
                    :{" "}
                    <span className="text-emerald-700 dark:text-emerald-300">
                      &quot;UIR — S1 Informatics (GPA 3.51)&quot;
                    </span>
                  </p>
                </div>
                <p className="text-slate-400 dark:text-slate-500">{"}"}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Metric Strip */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {profile.stats.map((stat) => (
            <div
              key={stat.label.en}
              className="rounded-xl border border-slate-200/90 bg-white/80 p-4 backdrop-blur-sm transition-colors hover:border-emerald-500/40 dark:border-slate-800/90 dark:bg-slate-900/60"
            >
              <p className="font-mono text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-600 sm:text-sm dark:text-slate-400">
                {stat.label[locale]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

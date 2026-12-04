"use client";

import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Printer,
  Terminal,
} from "lucide-react";
import { Locale, profile, uiCopy } from "@/data/cv";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

interface HeroSectionProps {
  locale: Locale;
}

export default function HeroSection({ locale }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/90 bg-gradient-to-b from-blue-50/60 via-[#F8FAFC] to-[#F8FAFC] bg-engineering-grid pt-14 pb-16 sm:pt-20 sm:pb-24 dark:border-slate-800/90 dark:from-[#162033] dark:via-[#0F172A] dark:to-[#0F172A]"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50/90 px-3.5 py-1.5 text-xs font-medium text-teal-800 dark:border-teal-500/25 dark:bg-teal-500/10 dark:text-teal-300">
              <span className="h-2 w-2 rounded-full bg-teal-600 dark:bg-teal-400" />
              {profile.availability[locale]}
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1] dark:text-slate-50">
              {profile.name}
            </h1>

            <p className="mt-3 font-mono text-lg font-semibold text-blue-700 sm:text-xl dark:text-sky-400">
              {profile.role[locale]}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {profile.heroTagline[locale]}
            </p>

            {/* Quick Location & Social Row */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-blue-700 dark:text-sky-400" />
                {profile.location}
              </span>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-blue-700 dark:hover:text-sky-300"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>jakfarshodiq230</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-blue-700 dark:hover:text-sky-300"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-blue-700 dark:hover:text-sky-300"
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
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-blue-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <Download className="h-4 w-4" />
                {uiCopy.hero.primaryCta[locale]}
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-[#162033] dark:text-slate-100 dark:hover:border-sky-400/60 dark:hover:text-sky-300"
              >
                {uiCopy.hero.secondaryCta[locale]}
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-white hover:text-slate-900 dark:border-slate-700/80 dark:bg-transparent dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
              >
                <Printer className="h-4 w-4" />
                {uiCopy.hero.printCta[locale]}
              </button>
            </div>
          </div>

          {/* Right Engineered Code / Spec Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700/80 dark:bg-[#162033]">
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700/80 dark:bg-slate-800/70">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-blue-700 dark:text-sky-400" />
                  {uiCopy.hero.terminalTitle[locale]}
                </div>
                <span className="w-10" />
              </div>

              {/* JSON Body — soft, low-glare syntax tones */}
              <div className="p-5 font-mono text-[13px] leading-6 text-slate-700 dark:text-slate-300">
                <p className="text-slate-400 dark:text-slate-500">{"{"}</p>
                <div className="space-y-1 pl-4">
                  <p>
                    <span className="text-blue-700 dark:text-sky-300">
                      &quot;engineer&quot;
                    </span>
                    :{" "}
                    <span className="text-teal-700 dark:text-teal-300">
                      &quot;Jakfar Shodiq&quot;
                    </span>
                    ,
                  </p>
                  <p>
                    <span className="text-blue-700 dark:text-sky-300">
                      &quot;experience&quot;
                    </span>
                    :{" "}
                    <span className="text-slate-900 font-semibold dark:text-slate-100">
                      &quot;6+ years&quot;
                    </span>
                    ,
                  </p>
                  <p>
                    <span className="text-blue-700 dark:text-sky-300">
                      &quot;coreStack&quot;
                    </span>
                    : [
                    <span className="text-teal-700 dark:text-teal-300">
                      &quot;Golang&quot;
                    </span>
                    ,{" "}
                    <span className="text-teal-700 dark:text-teal-300">
                      &quot;Laravel&quot;
                    </span>
                    ,{" "}
                    <span className="text-teal-700 dark:text-teal-300">
                      &quot;Python&quot;
                    </span>
                    ,{" "}
                    <span className="text-teal-700 dark:text-teal-300">
                      &quot;Vue.js&quot;
                    </span>
                    ,{" "}
                    <span className="text-teal-700 dark:text-teal-300">
                      &quot;Next.js&quot;
                    </span>
                    ],
                  </p>
                  <p>
                    <span className="text-blue-700 dark:text-sky-300">
                      &quot;architecture&quot;
                    </span>
                    : [
                    <span className="text-teal-700 dark:text-teal-300">
                      &quot;Microservices&quot;
                    </span>
                    ,{" "}
                    <span className="text-teal-700 dark:text-teal-300">
                      &quot;REST API&quot;
                    </span>
                    ,{" "}
                    <span className="text-teal-700 dark:text-teal-300">
                      &quot;LDAP SSO&quot;
                    </span>
                    ,{" "}
                    <span className="text-teal-700 dark:text-teal-300">
                      &quot;Docker CI/CD&quot;
                    </span>
                    ],
                  </p>
                  <p>
                    <span className="text-blue-700 dark:text-sky-300">
                      &quot;databases&quot;
                    </span>
                    : [
                    <span className="text-teal-700 dark:text-teal-300">
                      &quot;PostgreSQL&quot;
                    </span>
                    ,{" "}
                    <span className="text-teal-700 dark:text-teal-300">
                      &quot;MySQL&quot;
                    </span>
                    ,{" "}
                    <span className="text-teal-700 dark:text-teal-300">
                      &quot;MongoDB&quot;
                    </span>
                    ,{" "}
                    <span className="text-teal-700 dark:text-teal-300">
                      &quot;Redis&quot;
                    </span>
                    ],
                  </p>
                  <p>
                    <span className="text-blue-700 dark:text-sky-300">
                      &quot;education&quot;
                    </span>
                    :{" "}
                    <span className="text-teal-700 dark:text-teal-300">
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
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs transition-colors hover:border-blue-300 dark:border-slate-700/80 dark:bg-[#162033] dark:hover:border-sky-500/40"
            >
              <p className="font-mono text-2xl font-bold text-slate-900 sm:text-3xl dark:text-slate-50">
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

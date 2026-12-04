"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  FolderPlus,
  GitCommitHorizontal,
  GitPullRequest,
  Lock,
} from "lucide-react";
import rawData from "@/data/github-activity.json";
import { Locale } from "@/data/cv";

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface RepoActivity {
  name: string;
  url: string;
  commits: number | null;
  language: string | null;
  date: string | null;
}

interface ActivityEntry {
  type: "commits" | "created_repo" | "private" | "pull_requests";
  summary: string;
  count: number;
  dateRange: string | null;
  repos: RepoActivity[];
}

interface MonthlyActivity {
  month: string;
  contributions: number;
  activeDays: number;
  items: ActivityEntry[];
}

interface GitHubActivityData {
  username: string;
  profileUrl: string;
  source: string;
  syncedAt: string;
  totalContributions: number;
  weeks: (ContributionDay | null)[][];
  activityByMonth: MonthlyActivity[];
}

const githubData = rawData as GitHubActivityData;

const LEVEL_CLASSES: Record<number, string> = {
  0: "bg-[#EBEDF0] dark:bg-[#1E222A]",
  1: "bg-[#9BE9A8] dark:bg-[#0E4429]",
  2: "bg-[#40C463] dark:bg-[#006D32]",
  3: "bg-[#30A14E] dark:bg-[#26A641]",
  4: "bg-[#216E39] dark:bg-[#39D353]",
};

const MONTH_SHORT_EN = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const MONTH_LONG_EN = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const MONTH_LONG_ID = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

function formatMonthHeading(ym: string, locale: Locale): string {
  const [year, monthStr] = ym.split("-");
  const idx = Number(monthStr) - 1;
  const name =
    locale === "id"
      ? MONTH_LONG_ID[idx] || monthStr
      : MONTH_LONG_EN[idx] || monthStr;
  return `${name} ${year}`;
}

function formatDateReadable(dateStr: string, locale: Locale): string {
  const [year, monthStr, dayStr] = dateStr.split("-");
  const idx = Number(monthStr) - 1;
  const day = Number(dayStr);
  const monthName =
    locale === "id"
      ? MONTH_LONG_ID[idx] || monthStr
      : MONTH_SHORT_EN[idx] || monthStr;
  return `${day} ${monthName} ${year}`;
}

function localizeEntrySummary(entry: ActivityEntry, locale: Locale): string {
  if (locale === "en") return entry.summary;
  if (entry.type === "private") {
    return `${entry.count.toLocaleString("id-ID")} kontribusi pada repositori privat`;
  }
  if (entry.type === "commits") {
    const repoCount = entry.repos.length || 1;
    return `Membuat ${entry.count.toLocaleString("id-ID")} commit di ${repoCount} repositori publik`;
  }
  if (entry.type === "created_repo") {
    return `Membuat ${entry.count} repositori publik baru`;
  }
  if (entry.type === "pull_requests") {
    return `Membuka ${entry.count} pull request`;
  }
  return entry.summary;
}

export default function GitHubActivitySection({ locale }: { locale: Locale }) {
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);
  const [visibleMonths, setVisibleMonths] = useState(2);

  // Compute month labels aligned to week columns
  const monthLabels = useMemo(() => {
    const labels: { weekIndex: number; label: string }[] = [];
    let lastMonth = -1;

    githubData.weeks.forEach((week, weekIdx) => {
      const firstValid = week.find((d) => d !== null);
      if (!firstValid) return;
      const monthIdx = Number(firstValid.date.slice(5, 7)) - 1;
      if (monthIdx !== lastMonth) {
        // Avoid crowded label right next to previous label
        const prev = labels[labels.length - 1];
        if (!prev || weekIdx - prev.weekIndex >= 3) {
          labels.push({
            weekIndex: weekIdx,
            label: MONTH_SHORT_EN[monthIdx] || "",
          });
        }
        lastMonth = monthIdx;
      }
    });
    return labels;
  }, []);

  const displayedMonths = githubData.activityByMonth.slice(0, visibleMonths);
  const hasMoreMonths = visibleMonths < githubData.activityByMonth.length;

  const formattedTotal = githubData.totalContributions.toLocaleString(
    locale === "id" ? "id-ID" : "en-US"
  );

  return (
    <div className="space-y-9">
      {/* 1. Contributions in the last year */}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            <span className="font-mono font-semibold">{formattedTotal}</span>{" "}
            {locale === "id"
              ? "kontribusi dalam setahun terakhir"
              : "contributions in the last year"}
          </p>
          <a
            href={githubData.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 font-mono text-xs text-zinc-500 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:decoration-zinc-700 dark:hover:text-zinc-100"
          >
            @{githubData.username}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Heatmap Container */}
        <div className="mt-3 rounded-lg border border-zinc-200/90 bg-white p-3.5 sm:p-4 dark:border-zinc-800 dark:bg-[#16181D]">
          <div className="overflow-x-auto pb-1">
            <div className="inline-flex flex-col gap-1">
              {/* Month Header Row */}
              <div className="relative ml-7 h-4 text-[10px] text-zinc-500 dark:text-zinc-400">
                {monthLabels.map((m) => (
                  <span
                    key={`${m.weekIndex}-${m.label}`}
                    style={{ left: `${m.weekIndex * 13}px` }}
                    className="absolute top-0 font-mono"
                  >
                    {m.label}
                  </span>
                ))}
              </div>

              {/* Weekday Labels + 53-Week Grid */}
              <div className="flex gap-1.5">
                <div className="flex w-5 flex-col justify-between py-[13px] font-mono text-[9px] text-zinc-400 dark:text-zinc-500">
                  <span>Mon</span>
                  <span>Wed</span>
                  <span>Fri</span>
                </div>

                <div
                  className="flex gap-[3px]"
                  role="img"
                  aria-label={`${formattedTotal} GitHub contributions in the last year`}
                >
                  {githubData.weeks.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-[3px]">
                      {week.map((day, dIdx) => {
                        if (!day) {
                          return (
                            <span
                              key={`empty-${wIdx}-${dIdx}`}
                              className="h-[10px] w-[10px]"
                            />
                          );
                        }
                        const levelCls =
                          LEVEL_CLASSES[day.level] ?? LEVEL_CLASSES[0];
                        const label =
                          day.count === 0
                            ? `${locale === "id" ? "Tidak ada kontribusi pada" : "No contributions on"} ${formatDateReadable(day.date, locale)}`
                            : `${day.count} ${locale === "id" ? "kontribusi pada" : day.count === 1 ? "contribution on" : "contributions on"} ${formatDateReadable(day.date, locale)}`;
                        return (
                          <button
                            key={day.date}
                            type="button"
                            title={label}
                            aria-label={label}
                            onMouseEnter={() => setHoveredDay(day)}
                            onFocus={() => setHoveredDay(day)}
                            onMouseLeave={() => setHoveredDay(null)}
                            className={`h-[10px] w-[10px] cursor-pointer rounded-[2px] transition-opacity hover:ring-1 hover:ring-zinc-500 focus:outline-none dark:hover:ring-zinc-300 ${levelCls}`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Readout & Legend Footer */}
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-2.5 text-[11px] text-zinc-500 dark:border-zinc-800/80 dark:text-zinc-400">
            <p className="font-mono">
              {hoveredDay ? (
                <>
                  <span className="font-medium text-zinc-800 dark:text-zinc-200">
                    {hoveredDay.count}
                  </span>{" "}
                  {locale === "id"
                    ? "kontribusi pada"
                    : hoveredDay.count === 1
                      ? "contribution on"
                      : "contributions on"}{" "}
                  {formatDateReadable(hoveredDay.date, locale)}
                </>
              ) : locale === "id" ? (
                "Mencakup repositori publik & privat (sinkronisasi otomatis)"
              ) : (
                "Includes public & private repositories (auto-synced)"
              )}
            </p>

            <div className="flex items-center gap-1 font-mono text-[10px]">
              <span>{locale === "id" ? "Sedikit" : "Less"}</span>
              {[0, 1, 2, 3, 4].map((lvl) => (
                <span
                  key={lvl}
                  className={`h-[10px] w-[10px] rounded-[2px] ${LEVEL_CLASSES[lvl]}`}
                />
              ))}
              <span>{locale === "id" ? "Banyak" : "More"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Contribution Activity */}
      <div>
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          {locale === "id" ? "Aktivitas Kontribusi" : "Contribution activity"}
        </h3>

        <div className="mt-4 space-y-6">
          {displayedMonths.map((monthBlock) => (
            <div key={monthBlock.month}>
              {/* Month Divider */}
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                  {formatMonthHeading(monthBlock.month, locale)}
                </span>
                <span className="h-px flex-1 bg-zinc-200/90 dark:bg-zinc-800" />
                <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  {monthBlock.contributions.toLocaleString(
                    locale === "id" ? "id-ID" : "en-US"
                  )}{" "}
                  {locale === "id" ? "kontribusi" : "contributions"}
                </span>
              </div>

              {/* Activity Timeline Items */}
              <div className="relative mt-3 ml-2 space-y-4 border-l border-zinc-200 pl-5 dark:border-zinc-800">
                {monthBlock.items.length > 0 ? (
                  monthBlock.items.map((item, idx) => (
                    <div key={`${monthBlock.month}-${item.type}-${idx}`} className="relative">
                      {/* Timeline Icon Dot */}
                      <span className="absolute top-0.5 -left-[29px] flex h-5 w-5 items-center justify-center rounded-full border border-zinc-200 bg-[#FAF9F6] text-zinc-500 dark:border-zinc-700 dark:bg-[#121316] dark:text-zinc-400">
                        {item.type === "private" && <Lock className="h-3 w-3" />}
                        {item.type === "commits" && (
                          <GitCommitHorizontal className="h-3 w-3" />
                        )}
                        {item.type === "created_repo" && (
                          <FolderPlus className="h-3 w-3" />
                        )}
                        {item.type === "pull_requests" && (
                          <GitPullRequest className="h-3 w-3" />
                        )}
                      </span>

                      <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                        <p className="font-medium text-zinc-800 dark:text-zinc-200">
                          {localizeEntrySummary(item, locale)}
                        </p>
                        {item.dateRange && (
                          <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                            {item.dateRange}
                          </span>
                        )}
                      </div>

                      {item.repos.length > 0 && (
                        <ul className="mt-2 space-y-1.5">
                          {item.repos.map((repo) => (
                            <li
                              key={repo.name}
                              className="flex flex-wrap items-baseline justify-between gap-2 text-xs"
                            >
                              <a
                                href={repo.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-mono text-zinc-700 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-[#1D4ED8] dark:text-zinc-300 dark:decoration-zinc-700 dark:hover:text-sky-400"
                              >
                                {repo.name}
                              </a>
                              <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                                {repo.commits !== null
                                  ? `${repo.commits} ${repo.commits === 1 ? "commit" : "commits"}`
                                  : [repo.language, repo.date]
                                      .filter(Boolean)
                                      .join(" · ")}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {monthBlock.contributions}{" "}
                    {locale === "id"
                      ? `kontribusi pada ${monthBlock.activeDays} hari aktif`
                      : `contributions across ${monthBlock.activeDays} active days`}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Show More / Less Activity */}
        {githubData.activityByMonth.length > 2 && (
          <div className="mt-5">
            <button
              type="button"
              onClick={() =>
                setVisibleMonths((prev) =>
                  hasMoreMonths ? githubData.activityByMonth.length : 2
                )
              }
              className="w-full cursor-pointer rounded-md border border-zinc-200 bg-white py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:bg-[#16181D] dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white"
            >
              {hasMoreMonths
                ? locale === "id"
                  ? "Tampilkan aktivitas lainnya"
                  : "Show more activity"
                : locale === "id"
                  ? "Tampilkan lebih ringkas"
                  : "Show less activity"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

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
  0: "bg-[#EBEDF0] dark:bg-[#1B2230]",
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

  const monthLabels = useMemo(() => {
    const labels: { weekIndex: number; label: string }[] = [];
    let lastMonth = -1;

    githubData.weeks.forEach((week, weekIdx) => {
      const firstValid = week.find((d) => d !== null);
      if (!firstValid) return;
      const monthIdx = Number(firstValid.date.slice(5, 7)) - 1;
      if (monthIdx !== lastMonth) {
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
    <div className="space-y-6">
      {/* Heatmap Card */}
      <div className="surface-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
              <span className="font-mono text-blue-700 dark:text-blue-400">
                {formattedTotal}
              </span>{" "}
              {locale === "id"
                ? "kontribusi dalam setahun terakhir"
                : "contributions in the last year"}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {locale === "id"
                ? "Gabungan aktivitas repositori publik & privat — sinkronisasi otomatis setiap hari"
                : "Combined public & private repository activity — synced automatically daily"}
            </p>
          </div>

          <a
            href={githubData.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-white hover:text-blue-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-white/20 dark:hover:text-white"
          >
            @{githubData.username}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* 53-Week Heatmap */}
        <div className="mt-5 overflow-x-auto pb-1">
          <div className="inline-flex flex-col gap-1.5">
            <div className="relative ml-8 h-4 text-[11px] text-slate-500 dark:text-slate-400">
              {monthLabels.map((m) => (
                <span
                  key={`${m.weekIndex}-${m.label}`}
                  style={{ left: `${m.weekIndex * 15}px` }}
                  className="absolute top-0 font-mono"
                >
                  {m.label}
                </span>
              ))}
            </div>

            <div className="flex gap-2">
              <div className="flex w-6 flex-col justify-between py-[15px] font-mono text-[10px] text-slate-400 dark:text-slate-500">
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
                            className="h-3 w-3"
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
                          className={`h-3 w-3 cursor-pointer rounded-[2.5px] transition-transform hover:scale-110 hover:ring-1 hover:ring-slate-500 focus:outline-none dark:hover:ring-slate-300 ${levelCls}`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Readout & Legend */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-white/[0.06] dark:text-slate-400">
          <p className="font-mono text-[11px]">
            {hoveredDay ? (
              <>
                <span className="font-semibold text-slate-900 dark:text-white">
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
              "Arahkan kursor ke kotak tanggal untuk melihat detail kontribusi harian"
            ) : (
              "Hover any day square to inspect daily contribution counts"
            )}
          </p>

          <div className="flex items-center gap-1 font-mono text-[11px]">
            <span>{locale === "id" ? "Sedikit" : "Less"}</span>
            {[0, 1, 2, 3, 4].map((lvl) => (
              <span
                key={lvl}
                className={`h-3 w-3 rounded-[2.5px] ${LEVEL_CLASSES[lvl]}`}
              />
            ))}
            <span>{locale === "id" ? "Banyak" : "More"}</span>
          </div>
        </div>
      </div>

      {/* Contribution Activity Card */}
      <div className="surface-card p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
            {locale === "id" ? "Aktivitas Kontribusi" : "Contribution activity"}
          </h3>
          <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
            github.com/{githubData.username}
          </span>
        </div>

        <div className="mt-5 space-y-6">
          {displayedMonths.map((monthBlock) => (
            <div key={monthBlock.month}>
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {formatMonthHeading(monthBlock.month, locale)}
                </span>
                <span className="h-px flex-1 bg-slate-200/80 dark:bg-white/[0.08]" />
                <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:bg-white/[0.06] dark:text-slate-300">
                  {monthBlock.contributions.toLocaleString(
                    locale === "id" ? "id-ID" : "en-US"
                  )}{" "}
                  {locale === "id" ? "kontribusi" : "contributions"}
                </span>
              </div>

              <div className="relative mt-4 ml-3 space-y-4 border-l border-slate-200 pl-6 dark:border-white/[0.08]">
                {monthBlock.items.length > 0 ? (
                  monthBlock.items.map((item, idx) => (
                    <div
                      key={`${monthBlock.month}-${item.type}-${idx}`}
                      className="relative"
                    >
                      <span className="absolute top-0 -left-[35px] flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-2xs dark:border-white/10 dark:bg-[#111827] dark:text-slate-400">
                        {item.type === "private" && (
                          <Lock className="h-3 w-3" />
                        )}
                        {item.type === "commits" && (
                          <GitCommitHorizontal className="h-3.5 w-3.5" />
                        )}
                        {item.type === "created_repo" && (
                          <FolderPlus className="h-3 w-3" />
                        )}
                        {item.type === "pull_requests" && (
                          <GitPullRequest className="h-3 w-3" />
                        )}
                      </span>

                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                          {localizeEntrySummary(item, locale)}
                        </p>
                        {item.dateRange && (
                          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            {item.dateRange}
                          </span>
                        )}
                      </div>

                      {item.repos.length > 0 && (
                        <ul className="mt-2 space-y-1.5 rounded-xl bg-slate-50/90 px-3.5 py-2.5 dark:bg-white/[0.03]">
                          {item.repos.map((repo) => (
                            <li
                              key={repo.name}
                              className="flex flex-wrap items-baseline justify-between gap-2 text-xs"
                            >
                              <a
                                href={repo.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-mono font-medium text-blue-700 hover:underline dark:text-blue-400"
                              >
                                {repo.name}
                              </a>
                              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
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
                  <p className="text-xs text-slate-500 dark:text-slate-400">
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

        {githubData.activityByMonth.length > 2 && (
          <button
            type="button"
            onClick={() =>
              setVisibleMonths((prev) =>
                hasMoreMonths
                  ? Math.min(prev + 3, githubData.activityByMonth.length)
                  : 2
              )
            }
            className="mt-6 w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50/80 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-950 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-white/15 dark:hover:bg-white/[0.06] dark:hover:text-white"
          >
            {hasMoreMonths
              ? locale === "id"
                ? "Tampilkan aktivitas lainnya"
                : "Show more activity"
              : locale === "id"
                ? "Tampilkan lebih ringkas"
                : "Show less activity"}
          </button>
        )}
      </div>
    </div>
  );
}

import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = resolve(__dirname, "../src/data/github-activity.json");
const USERNAME = process.env.GITHUB_USERNAME || "jakfarshodiq230";
const TOKEN = process.env.GH_STATS_TOKEN || process.env.GITHUB_TOKEN || "";

const LEVEL_MAP = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

function getMonthDateRange(ym) {
  const [yearStr, monthStr] = ym.split("-");
  const year = Number(yearStr);
  const month = Number(monthStr);
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return {
    from: `${yearStr}-${monthStr}-01`,
    to: `${yearStr}-${monthStr}-${String(lastDay).padStart(2, "0")}`,
  };
}

function stripTags(html) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function buildMonthlySummary(days) {
  const byMonth = new Map();
  for (const d of days) {
    const ym = d.date.slice(0, 7);
    const prev = byMonth.get(ym) || {
      month: ym,
      contributions: 0,
      activeDays: 0,
    };
    prev.contributions += d.count;
    if (d.count > 0) prev.activeDays += 1;
    byMonth.set(ym, prev);
  }
  return [...byMonth.values()]
    .filter((m) => m.contributions > 0)
    .sort((a, b) => b.month.localeCompare(a.month));
}

function groupDaysIntoWeeks(days) {
  if (!days.length) return [];
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const weeks = [];
  let currentWeek = [];

  for (const day of sorted) {
    const dow = new Date(`${day.date}T00:00:00Z`).getUTCDay(); // 0 = Sun
    if (currentWeek.length === 0 && dow > 0) {
      for (let i = 0; i < dow; i++) {
        currentWeek.push(null);
      }
    }
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) currentWeek.push(null);
    weeks.push(currentWeek);
  }
  return weeks;
}

/**
 * Fetches GitHub's official "Contribution activity" timeline for a given YYYY-MM month.
 * Captures both public repository activity AND anonymized private repository contributions
 * ("X contributions in private repositories") exactly as shown on github.com/<username>.
 */
async function fetchMonthContributionActivity(ym) {
  const { from, to } = getMonthDateRange(ym);
  const url = `https://github.com/${USERNAME}?action=show&controller=profiles&tab=contributions&user_id=${USERNAME}&from=${from}&to=${to}`;
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0",
      "X-Requested-With": "XMLHttpRequest",
      Accept: "text/html",
    },
  });

  if (!res.ok) return [];
  const fullHtml = await res.text();
  const markerIdx = fullHtml.indexOf("contribution-activity-listing");
  if (markerIdx === -1) return [];
  const html = fullHtml.slice(markerIdx);
  const entries = [];

  // Split by TimelineItem-body blocks inside contribution-activity-listing
  const parts = html.split(/class="TimelineItem-body[^"]*"[^>]*>/i).slice(1);
  const seenKeys = new Set();

  for (const rawPart of parts) {
    const endIdx = rawPart.search(/<div[^>]+class="TimelineItem"|<form[^>]+class="ajax-pagination-form"/i);
    const block = endIdx !== -1 ? rawPart.slice(0, endIdx) : rawPart;
    const text = stripTags(block);

    // 1. Private contributions: e.g. "13 contributions in private repositories Dec 2 – Dec 3"
    const privMatch = text.match(
      /([0-9,]+)\s+contributions?\s+in\s+private\s+repositories(?:\s+([A-Z][a-z]{2}\s+\d+(?:\s*[–-]\s*[A-Z][a-z]{2}\s+\d+)?))?/i
    );
    if (privMatch) {
      const count = parseInt(privMatch[1].replace(/,/g, ""), 10);
      const dateRange = privMatch[2]?.trim() || null;
      const key = `private:${count}`;
      if (!seenKeys.has(key)) {
        seenKeys.add(key);
        entries.push({
          type: "private",
          summary: `${count.toLocaleString("en-US")} contributions in private repositories`,
          count,
          dateRange,
          repos: [],
        });
      }
      continue;
    }

    // 2. Created commits in public repositories
    const commitMatch = text.match(
      /Created\s+([0-9,]+)\s+commits?\s+in\s+([0-9,]+)\s+repositor(?:y|ies)/i
    );
    if (commitMatch) {
      const count = parseInt(commitMatch[1].replace(/,/g, ""), 10);
      const repoTotal = parseInt(commitMatch[2].replace(/,/g, ""), 10);
      const repos = [];
      const liParts = block.split(/<li\b[^>]*>/i).slice(1);
      for (const li of liParts) {
        const hrefM = li.match(/href="\/([^"/]+\/[^"/?#]+)"/i);
        const cM = stripTags(li).match(/([0-9,]+)\s+commits?/i);
        if (hrefM && cM) {
          const fullName = hrefM[1];
          const rCount = parseInt(cM[1].replace(/,/g, ""), 10);
          if (!repos.some((r) => r.name === fullName)) {
            repos.push({
              name: fullName,
              url: `https://github.com/${fullName}`,
              commits: rCount,
              language: null,
              date: null,
            });
          }
        }
      }
      const key = `commits:${count}:${repoTotal}`;
      if (!seenKeys.has(key)) {
        seenKeys.add(key);
        entries.push({
          type: "commits",
          summary: `Created ${count} commit${count === 1 ? "" : "s"} in ${repoTotal} repositor${repoTotal === 1 ? "y" : "ies"}`,
          count,
          dateRange: null,
          repos,
        });
      }
      continue;
    }

    // 3. Created repositories
    const createdRepoMatch = text.match(
      /Created\s+([0-9,]+)\s+repositor(?:y|ies)/i
    );
    if (createdRepoMatch && !/commits?/i.test(text.slice(0, 40))) {
      const count = parseInt(createdRepoMatch[1].replace(/,/g, ""), 10);
      const repos = [];
      const liParts = block.split(/<li\b[^>]*>/i).slice(1);
      for (const li of liParts) {
        const hrefM = li.match(/href="\/([^"/]+\/[^"/?#]+)"/i);
        if (!hrefM) continue;
        const fullName = hrefM[1];
        const langM = li.match(/itemprop="programmingLanguage"[^>]*>([^<]+)</i);
        const dateM = li.match(/<time[^>]*>([^<]+)</i);
        if (!repos.some((r) => r.name === fullName)) {
          repos.push({
            name: fullName,
            url: `https://github.com/${fullName}`,
            commits: null,
            language: langM ? langM[1].trim() : null,
            date: dateM ? dateM[1].trim() : null,
          });
        }
      }
      const key = `created_repo:${count}`;
      if (!seenKeys.has(key)) {
        seenKeys.add(key);
        entries.push({
          type: "created_repo",
          summary: `Created ${count} repositor${count === 1 ? "y" : "ies"}`,
          count,
          dateRange: null,
          repos,
        });
      }
      continue;
    }

    // 4. Opened Pull Requests
    const prMatch = text.match(
      /Opened\s+([0-9,]+)\s+pull\s+requests?\s+in\s+([0-9,]+)\s+repositor(?:y|ies)/i
    );
    if (prMatch) {
      const count = parseInt(prMatch[1].replace(/,/g, ""), 10);
      const repoTotal = parseInt(prMatch[2].replace(/,/g, ""), 10);
      const key = `pr:${count}:${repoTotal}`;
      if (!seenKeys.has(key)) {
        seenKeys.add(key);
        entries.push({
          type: "pull_requests",
          summary: `Opened ${count} pull request${count === 1 ? "" : "s"} in ${repoTotal} repositor${repoTotal === 1 ? "y" : "ies"}`,
          count,
          dateRange: null,
          repos: [],
        });
      }
    }
  }

  return entries;
}

async function fetchMonthViaGraphQL(token, ym) {
  const { from, to } = getMonthDateRange(ym);
  const query = `
    query($login: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $login) {
        contributionsCollection(from: $from, to: $to) {
          totalCommitContributions
          totalRepositoryContributions
          totalPullRequestContributions
          restrictedContributionsCount
          commitContributionsByRepository(maxRepositories: 100) {
            repository {
              nameWithOwner
              url
            }
            contributions {
              totalCount
            }
          }
          repositoryContributions(first: 100) {
            nodes {
              occurredAt
              repository {
                nameWithOwner
                url
                primaryLanguage {
                  name
                }
              }
            }
          }
          pullRequestContributionsByRepository(maxRepositories: 100) {
            repository {
              nameWithOwner
              url
            }
            contributions {
              totalCount
            }
          }
        }
      }
    }
  `;

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "jakfarshodiq-cv",
    },
    body: JSON.stringify({
      query,
      variables: {
        login: USERNAME,
        from: `${from}T00:00:00Z`,
        to: `${to}T23:59:59Z`,
      },
    }),
  });

  if (!res.ok) {
    throw new Error(`GraphQL month ${ym} HTTP ${res.status}`);
  }
  const json = await res.json();
  if (json.errors || !json.data?.user) {
    throw new Error(
      `GraphQL month ${ym} error: ${JSON.stringify(json.errors || "no user")}`
    );
  }

  const col = json.data.user.contributionsCollection;
  const entries = [];

  // 1. Commits
  const commitRepos = (col.commitContributionsByRepository || [])
    .filter((r) => r.contributions?.totalCount > 0)
    .map((r) => ({
      name: r.repository.nameWithOwner,
      url: r.repository.url,
      commits: r.contributions.totalCount,
      language: null,
      date: null,
    }))
    .sort((a, b) => (b.commits || 0) - (a.commits || 0));

  const commitCount =
    col.totalCommitContributions ||
    commitRepos.reduce((sum, r) => sum + (r.commits || 0), 0);

  if (commitCount > 0) {
    const repoTotal = commitRepos.length || 1;
    entries.push({
      type: "commits",
      summary: `Created ${commitCount} commit${commitCount === 1 ? "" : "s"} in ${repoTotal} repositor${repoTotal === 1 ? "y" : "ies"}`,
      count: commitCount,
      dateRange: null,
      repos: commitRepos,
    });
  }

  // 2. Created repositories
  const createdNodes = col.repositoryContributions?.nodes || [];
  const createdRepos = createdNodes.map((n) => {
    const d = new Date(n.occurredAt);
    const dateLabel = d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    });
    return {
      name: n.repository.nameWithOwner,
      url: n.repository.url,
      commits: null,
      language: n.repository.primaryLanguage?.name || null,
      date: dateLabel,
    };
  });

  const createdCount = col.totalRepositoryContributions || createdRepos.length;
  if (createdCount > 0) {
    entries.push({
      type: "created_repo",
      summary: `Created ${createdCount} repositor${createdCount === 1 ? "y" : "ies"}`,
      count: createdCount,
      dateRange: null,
      repos: createdRepos,
    });
  }

  // 3. Pull requests
  const prRepos = (col.pullRequestContributionsByRepository || [])
    .filter((r) => r.contributions?.totalCount > 0)
    .map((r) => ({
      name: r.repository.nameWithOwner,
      url: r.repository.url,
      commits: r.contributions.totalCount,
      language: null,
      date: null,
    }))
    .sort((a, b) => (b.commits || 0) - (a.commits || 0));

  const prCount =
    col.totalPullRequestContributions ||
    prRepos.reduce((sum, r) => sum + (r.commits || 0), 0);

  if (prCount > 0) {
    const repoTotal = prRepos.length || 1;
    entries.push({
      type: "pull_requests",
      summary: `Opened ${prCount} pull request${prCount === 1 ? "" : "s"} in ${repoTotal} repositor${repoTotal === 1 ? "y" : "ies"}`,
      count: prCount,
      dateRange: null,
      repos: prRepos,
    });
  }

  // 4. Restricted (private) contributions if token lacks private repo scope
  if (col.restrictedContributionsCount > 0) {
    const count = col.restrictedContributionsCount;
    entries.push({
      type: "private",
      summary: `${count.toLocaleString("en-US")} contributions in private repositories`,
      count,
      dateRange: null,
      repos: [],
    });
  }

  return entries;
}

async function fetchViaGraphQL(token) {
  const query = `
    query($login: String!) {
      user(login: $login) {
        login
        url
        contributionsCollection {
          totalCommitContributions
          totalPullRequestContributions
          totalIssueContributions
          totalRepositoryContributions
          restrictedContributionsCount
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "jakfarshodiq-cv",
    },
    body: JSON.stringify({ query, variables: { login: USERNAME } }),
  });

  if (!res.ok) throw new Error(`GraphQL HTTP ${res.status}`);
  const json = await res.json();
  if (json.errors || !json.data?.user) {
    throw new Error(`GraphQL error: ${JSON.stringify(json.errors || "no user")}`);
  }

  const user = json.data.user;
  const col = user.contributionsCollection;
  const cal = col.contributionCalendar;

  const days = [];
  for (const w of cal.weeks) {
    for (const d of w.contributionDays) {
      days.push({
        date: d.date,
        count: d.contributionCount,
        level: LEVEL_MAP[d.contributionLevel] ?? 0,
      });
    }
  }

  const monthlySummary = buildMonthlySummary(days);
  const activityByMonth = [];
  for (const m of monthlySummary) {
    const items = await fetchMonthViaGraphQL(token, m.month);
    activityByMonth.push({
      month: m.month,
      contributions: m.contributions,
      activeDays: m.activeDays,
      items,
    });
  }

  return {
    username: user.login,
    profileUrl: user.url,
    source: "graphql",
    syncedAt: new Date().toISOString(),
    totalContributions: cal.totalContributions,
    weeks: groupDaysIntoWeeks(days),
    activityByMonth,
  };
}

async function fetchViaPublicEndpoints() {
  const contribRes = await fetch(
    `https://github.com/users/${USERNAME}/contributions`,
    {
      headers: {
        "User-Agent": "jakfarshodiq-cv",
        Accept: "text/html",
      },
    }
  );

  if (!contribRes.ok) {
    throw new Error(`Contributions page HTTP ${contribRes.status}`);
  }

  const html = await contribRes.text();

  const totalMatch = html.match(
    /([0-9,]+)\s+contributions?\s+in\s+the\s+last\s+year/i
  );
  const parsedTotal = totalMatch
    ? parseInt(totalMatch[1].replace(/,/g, ""), 10)
    : 0;

  const tooltipCounts = new Map();
  const tooltipRegex = /<tool-tip[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/gi;
  let ttMatch;
  while ((ttMatch = tooltipRegex.exec(html)) !== null) {
    const id = ttMatch[1];
    const text = stripTags(ttMatch[2]);
    const numMatch = text.match(/^([0-9,]+)\s+contribution/i);
    tooltipCounts.set(
      id,
      numMatch ? parseInt(numMatch[1].replace(/,/g, ""), 10) : 0
    );
  }

  const days = [];
  const tdRegex = /<td\b[^>]*class="[^"]*ContributionCalendar-day[^"]*"[^>]*>/gi;
  let tdMatch;
  while ((tdMatch = tdRegex.exec(html)) !== null) {
    const tag = tdMatch[0];
    const dateM = tag.match(/data-date="(\d{4}-\d{2}-\d{2})"/);
    const levelM = tag.match(/data-level="(\d)"/);
    const idM = tag.match(/\bid="([^"]+)"/);
    if (!dateM) continue;
    const date = dateM[1];
    const level = levelM ? parseInt(levelM[1], 10) : 0;
    const count =
      idM && tooltipCounts.has(idM[1]) ? tooltipCounts.get(idM[1]) : level;
    days.push({ date, count, level });
  }

  const summedTotal = days.reduce((acc, d) => acc + d.count, 0);
  const totalContributions = parsedTotal || summedTotal;

  const monthlySummary = buildMonthlySummary(days);
  const activityByMonth = [];

  for (const m of monthlySummary) {
    try {
      const items = await fetchMonthContributionActivity(m.month);
      activityByMonth.push({
        month: m.month,
        contributions: m.contributions,
        activeDays: m.activeDays,
        items,
      });
    } catch {
      activityByMonth.push({
        month: m.month,
        contributions: m.contributions,
        activeDays: m.activeDays,
        items: [],
      });
    }
  }

  return {
    username: USERNAME,
    profileUrl: `https://github.com/${USERNAME}`,
    source: "github-profile",
    syncedAt: new Date().toISOString(),
    totalContributions,
    weeks: groupDaysIntoWeeks(days),
    activityByMonth,
  };
}

async function main() {
  let payload = null;

  if (TOKEN) {
    try {
      console.log(`Fetching GitHub data for ${USERNAME} via GraphQL API...`);
      payload = await fetchViaGraphQL(TOKEN);
    } catch (err) {
      console.warn(
        `GraphQL fetch failed (${err.message}), falling back to GitHub profile endpoint...`
      );
    }
  }

  if (!payload) {
    try {
      console.log(`Fetching GitHub data for ${USERNAME} via GitHub profile endpoint...`);
      payload = await fetchViaPublicEndpoints();
    } catch (err) {
      console.error(`Failed to fetch GitHub contributions: ${err.message}`);
      if (existsSync(OUTPUT_PATH)) {
        console.log("Keeping existing cached src/data/github-activity.json.");
        process.exit(0);
      }
      payload = {
        username: USERNAME,
        profileUrl: `https://github.com/${USERNAME}`,
        source: "fallback-empty",
        syncedAt: new Date().toISOString(),
        totalContributions: 0,
        weeks: [],
        activityByMonth: [],
      };
    }
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, JSON.stringify(payload, null, 2) + "\n", "utf-8");
  console.log(
    `Saved GitHub activity (${payload.source}): ${payload.totalContributions} contributions across ${payload.weeks.length} weeks.`
  );
  console.log(
    "Activity by month:",
    JSON.stringify(payload.activityByMonth, null, 2)
  );
}

main();

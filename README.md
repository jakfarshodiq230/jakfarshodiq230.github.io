# jakfarshodiq230.github.io

Interactive CV & Portfolio website for **Jakfar Shodiq** — Full Stack Software Engineer, built with **Next.js (Static Export)**, **TypeScript**, and **Tailwind CSS**, automatically deployed to GitHub Pages via GitHub Actions.

🌐 Live Site: https://jakfarshodiq230.github.io

## Features

- **Bilingual (ID / EN)** switcher with preference persistence
- **Dark & Light Mode** toggle (default modern dark theme)
- **Interactive Project Filtering** (Enterprise & API, POS & Retail, Academic & Islamic, AI & Data)
- **GitHub Contributions & Activity Timeline** synced from GitHub (53-week heatmap + expandable monthly contribution activity via **Show more activity**)
- **Downloadable ATS CV (PDF)** & print-friendly layout
- **Automated Deployment** via `.github/workflows/deploy.yml`

## Tech Stack & Library Versions

Runtime: **Node.js 22** (configured in `.github/workflows/deploy.yml`)

| Package | Version | Purpose |
| --- | --- | --- |
| `next` | `^16.5.0` | React framework (`output: "export"` static build) |
| `react` / `react-dom` | `^19.3.1` | UI runtime |
| `typescript` | `^7.0.2` | Type checking |
| `tailwindcss` / `@tailwindcss/postcss` | `^4.3.5` | Utility-first CSS styling |
| `postcss` | `^8.5.34` | CSS processing |
| `lucide-react` | `^1.87.0` | Icon set |
| `jspdf` | `^4.2.1` | Client-side ATS PDF CV generator |

## Installation & Local Development

1. **Clone the repository**

   ```bash
   git clone https://github.com/jakfarshodiq230/jakfarshodiq230.github.io.git
   cd jakfarshodiq230.github.io
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Sync GitHub activity data (optional)**

   ```bash
   npm run sync:github
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Build static site for production**

   ```bash
   npm run build
   ```

   Static output is exported to `./out`.

## GitHub API Integration (`scripts/fetch-github-activity.mjs`)

GitHub contribution data is stored in `src/data/github-activity.json` and rendered by `src/components/GitHubActivitySection.tsx`. Because GitHub Pages serves a static site (`output: "export"`), syncing is performed at build time via `npm run sync:github`:

- **GraphQL API Mode (Recommended — with `GH_STATS_TOKEN` or `GITHUB_TOKEN`)**:
  Queries `https://api.github.com/graphql` for the 53-week `contributionCalendar` and per-month `contributionsCollection` (`commitContributionsByRepository`, `repositoryContributions`, `pullRequestContributionsByRepository`, and `restrictedContributionsCount`) across all active months. With a token that has `repo` scope, private repository commits and newly created private repositories are listed accurately just like your logged-in GitHub profile.
- **Public Profile Fallback (without token)**:
  If no token is provided, the script falls back to GitHub's public profile contribution endpoints (`https://github.com/users/<username>/contributions`), where private repository activity is grouped anonymously as `X contributions in private repositories`.

### Environment Variables

| Variable | Default | Description |
| --- | --- | --- |
| `GITHUB_USERNAME` | `jakfarshodiq230` | Target GitHub username |
| `GH_STATS_TOKEN` | `""` | GitHub Personal Access Token for GraphQL API |
| `GITHUB_TOKEN` | `""` | Alternative token env var if `GH_STATS_TOKEN` is unset |

Run locally with a token:

```powershell
# PowerShell (Windows)
$env:GH_STATS_TOKEN="ghp_your_token_here"
npm run sync:github
```

```bash
# Bash (Linux / macOS)
GH_STATS_TOKEN="ghp_your_token_here" npm run sync:github
```

### GitHub Actions Secret & Auto-Sync Setup

1. Create a **Personal Access Token (Classic)** in GitHub (**Settings -> Developer settings -> Personal access tokens -> Tokens (classic)**) with scopes:
   - `repo` (to include private repository activity details)
   - `read:user`
2. Open your repository on GitHub -> **Settings -> Secrets and variables -> Actions -> New repository secret**.
3. Add a secret named **`GH_STATS_TOKEN`** with your token value.
4. Workflow `.github/workflows/deploy.yml` runs automatically on:
   - Every push to `main`
   - Schedule every **4 hours** (`0 */4 * * *`)
   - Manual trigger via **Actions -> Deploy Next.js CV to GitHub Pages -> Run workflow**

## Key Files

- `next.config.ts` — Static export configuration (`output: "export"`, `trailingSlash: true`, `images.unoptimized: true`)
- `scripts/fetch-github-activity.mjs` — GitHub GraphQL & public fallback sync script
- `src/data/github-activity.json` — Synced contribution heatmap & monthly activity data
- `src/components/GitHubActivitySection.tsx` — Contribution heatmap & expandable monthly activity UI
- `.github/workflows/deploy.yml` — Automated GitHub sync, static build, and GitHub Pages deployment

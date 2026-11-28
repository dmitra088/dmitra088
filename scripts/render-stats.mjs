#!/usr/bin/env node
// Renders the profile's two cards, GitHub stats and top languages, each in a light and a dark variant, into assets/.
// .github/workflows/stats.yml runs it daily. Plain Node 24, no dependencies.
//
//   GH_TOKEN         token for the GraphQL API (the workflow passes STATS_TOKEN when it's set, otherwise GITHUB_TOKEN)
//   GH_LOGIN         whose profile to render (default: the repository owner, then dmitra088)
//   INCLUDE_PRIVATE  "1" counts private repositories too; it needs a token that can read them
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const THEMES = {
  light: { bg: "#ffffff", border: "#d0d7de", title: "#0969da", text: "#1f2328", muted: "#59636e", track: "#eaeef2" },
  dark: { bg: "#0d1117", border: "#30363d", title: "#58a6ff", text: "#e6edf3", muted: "#9198a1", track: "#21262d" },
};
const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif";
const WIDTH = 400; // two cards side by side fit GitHub's profile README column
const HEIGHT = 170;
const OTHER_COLOR = "#8b949e";
const ROW_COLORS = ["#2da44e", "#0969da", "#8250df", "#bf8700"];

export const escapeXml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]);

const formatNumber = (n) => n.toLocaleString("en-US");

/** Adds up language sizes across repositories; returns the top `count` plus "Other" for the rest, with percentages. */
export function topLanguages(repos, count = 5) {
  const totals = new Map();
  for (const repo of repos) {
    for (const { size, node } of repo.languages?.edges ?? []) {
      const entry = totals.get(node.name) ?? { name: node.name, color: node.color ?? OTHER_COLOR, size: 0 };
      entry.size += size;
      totals.set(node.name, entry);
    }
  }
  const all = [...totals.values()].sort((a, b) => b.size - a.size);
  const sum = all.reduce((total, l) => total + l.size, 0);
  if (sum === 0) return [];
  const top = all.slice(0, count);
  const rest = all.slice(count).reduce((total, l) => total + l.size, 0);
  if (rest > 0) top.push({ name: "Other", color: OTHER_COLOR, size: rest });
  return top.map((l) => ({ ...l, percent: (l.size / sum) * 100 }));
}

function card(theme, title, body) {
  const t = THEMES[theme];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" role="img" aria-labelledby="title">
  <title id="title">${escapeXml(title)}</title>
  <rect x="0.5" y="0.5" width="${WIDTH - 1}" height="${HEIGHT - 1}" rx="10" fill="${t.bg}" stroke="${t.border}"/>
  <text x="24" y="38" fill="${t.title}" font-family="${FONT}" font-size="16" font-weight="600">${escapeXml(title)}</text>
${body}
</svg>
`;
}

const note = (t, text) =>
  `  <text x="24" y="96" fill="${t.muted}" font-family="${FONT}" font-size="14">${escapeXml(text)}</text>`;

/** The stats card. Rows whose value is 0 are left out, so a new profile never shows "0 stars". */
export function renderStatsCard(stats, theme) {
  const t = THEMES[theme];
  const rows = [
    ["Contributions in the last year", stats.contributions],
    ["Commits, all time", stats.commits],
    [stats.includePrivate ? "Repositories" : "Public repositories", stats.repositories],
    ["Stars earned", stats.stars],
    ["Pull requests in the last year", stats.pullRequests],
  ]
    .filter(([, value]) => value > 0)
    .slice(0, 4);
  const body = rows.length
    ? rows
        .map(([label, value], i) => {
          const y = 72 + i * 26;
          return [
            `  <circle cx="30" cy="${y - 5}" r="4" fill="${ROW_COLORS[i]}"/>`,
            `  <text x="44" y="${y}" fill="${t.text}" font-family="${FONT}" font-size="14">${escapeXml(label)}</text>`,
            `  <text x="${WIDTH - 24}" y="${y}" fill="${t.text}" font-family="${FONT}" font-size="14" font-weight="600" text-anchor="end">${formatNumber(value)}</text>`,
          ].join("\n");
        })
        .join("\n")
    : note(t, "No public activity yet");
  return card(theme, `${stats.name}'s GitHub stats`, body);
}

/** The top-languages card: one stacked bar and a two-column legend. */
export function renderLanguagesCard(stats, theme) {
  const t = THEMES[theme];
  const langs = stats.languages ?? [];
  if (!langs.length) return card(theme, "Top languages", note(t, "No language data yet"));
  const barX = 24;
  const barWidth = WIDTH - 48;
  let x = barX;
  const segments = langs.map((l, i) => {
    const w = i === langs.length - 1 ? barX + barWidth - x : (barWidth * l.percent) / 100;
    const rect = `    <rect x="${x.toFixed(2)}" y="54" width="${Math.max(w, 0).toFixed(2)}" height="10" fill="${escapeXml(l.color)}"/>`;
    x += w;
    return rect;
  });
  const legend = langs.map((l, i) => {
    const lx = i % 2 === 0 ? 24 : 208;
    const ly = 96 + Math.floor(i / 2) * 26;
    return [
      `  <circle cx="${lx + 5}" cy="${ly - 5}" r="5" fill="${escapeXml(l.color)}"/>`,
      `  <text x="${lx + 16}" y="${ly}" font-family="${FONT}" font-size="14"><tspan fill="${t.text}">${escapeXml(l.name)}</tspan><tspan fill="${t.muted}" dx="6">${l.percent.toFixed(1)}%</tspan></text>`,
    ].join("\n");
  });
  const body = [
    `  <clipPath id="bar"><rect x="${barX}" y="54" width="${barWidth}" height="10" rx="5"/></clipPath>`,
    `  <rect x="${barX}" y="54" width="${barWidth}" height="10" rx="5" fill="${t.track}"/>`,
    `  <g clip-path="url(#bar)">`,
    ...segments,
    `  </g>`,
    ...legend,
  ].join("\n");
  return card(theme, "Top languages", body);
}

async function graphql(token, query, variables) {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json", "User-Agent": "profile-stats-cards" },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) throw new Error(`The GitHub GraphQL API answered ${res.status}: ${await res.text()}`);
  const json = await res.json();
  if (json.errors?.length) throw new Error(json.errors.map((e) => e.message).join("; "));
  return json.data;
}

// The commit count comes from each repository's default-branch history, filtered to commits GitHub links to this
// user, so it doesn't depend on how the profile's contribution graph is configured.
const QUERY = `query ($login: String!, $userId: ID!, $from: DateTime!, $to: DateTime!, $after: String, $privacy: RepositoryPrivacy) {
  user(login: $login) {
    name
    contributionsCollection(from: $from, to: $to) {
      contributionCalendar { totalContributions }
      totalPullRequestContributions
    }
    repositories(first: 100, after: $after, ownerAffiliations: OWNER, isFork: false, privacy: $privacy) {
      pageInfo { hasNextPage endCursor }
      nodes {
        stargazerCount
        defaultBranchRef { target { ... on Commit { history(author: { id: $userId }) { totalCount } } } }
        languages(first: 10, orderBy: { field: SIZE, direction: DESC }) { edges { size node { name color } } }
      }
    }
  }
}`;

export async function fetchStats({ token, login, includePrivate }) {
  const to = new Date();
  const from = new Date(to);
  from.setUTCFullYear(to.getUTCFullYear() - 1);
  const who = await graphql(token, `query ($login: String!) { user(login: $login) { id } }`, { login });
  if (!who.user) throw new Error(`There's no GitHub user called ${login}`);
  const repos = [];
  let after = null;
  let user;
  do {
    const data = await graphql(token, QUERY, {
      login,
      userId: who.user.id,
      from: from.toISOString(),
      to: to.toISOString(),
      after,
      privacy: includePrivate ? null : "PUBLIC",
    });
    user = data.user;
    if (!user) throw new Error(`There's no GitHub user called ${login}`);
    repos.push(...user.repositories.nodes);
    after = user.repositories.pageInfo.hasNextPage ? user.repositories.pageInfo.endCursor : null;
  } while (after);
  const c = user.contributionsCollection;
  return {
    name: user.name || login,
    login,
    includePrivate,
    contributions: c.contributionCalendar.totalContributions,
    commits: repos.reduce((total, r) => total + (r.defaultBranchRef?.target?.history?.totalCount ?? 0), 0),
    pullRequests: c.totalPullRequestContributions,
    repositories: repos.length,
    stars: repos.reduce((total, r) => total + r.stargazerCount, 0),
    languages: topLanguages(repos),
  };
}

async function main() {
  const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
  if (!token) throw new Error("Set GH_TOKEN; the workflow passes STATS_TOKEN or GITHUB_TOKEN");
  const login = process.env.GH_LOGIN || process.env.GITHUB_REPOSITORY_OWNER || "dmitra088";
  const stats = await fetchStats({ token, login, includePrivate: process.env.INCLUDE_PRIVATE === "1" });
  const out = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "assets");
  await mkdir(out, { recursive: true });
  for (const theme of Object.keys(THEMES)) {
    await writeFile(path.join(out, `stats-${theme}.svg`), renderStatsCard(stats, theme));
    await writeFile(path.join(out, `languages-${theme}.svg`), renderLanguagesCard(stats, theme));
  }
  const top = stats.languages.map((l) => `${l.name} ${l.percent.toFixed(1)}%`).join(", ") || "none";
  console.log(
    `${login}: ${stats.contributions} contributions, ${stats.commits} commits, ${stats.repositories} repositories, ` +
      `${stats.stars} stars; languages: ${top}`
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error.message);
    process.exit(1);
  });
}

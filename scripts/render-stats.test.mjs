import assert from "node:assert/strict";
import { test } from "node:test";
import { escapeXml, renderLanguagesCard, renderStatsCard, topLanguages } from "./render-stats.mjs";

const repo = (languages) => ({
  stargazerCount: 0,
  languages: { edges: languages.map(([name, size]) => ({ size, node: { name, color: "#123456" } })) },
});

const stats = (overrides = {}) => ({
  name: "Ada Lovelace",
  login: "ada",
  includePrivate: false,
  contributions: 0,
  commits: 0,
  pullRequests: 0,
  repositories: 0,
  stars: 0,
  languages: [],
  ...overrides,
});

test("topLanguages adds sizes across repositories and folds the tail into Other", () => {
  const langs = topLanguages([
    repo([["TypeScript", 600], ["CSS", 100]]),
    repo([["TypeScript", 200], ["Shell", 50], ["HTML", 30], ["JavaScript", 10], ["Dockerfile", 10]]),
  ]);
  assert.deepEqual(
    langs.map((l) => l.name),
    ["TypeScript", "CSS", "Shell", "HTML", "JavaScript", "Other"]
  );
  assert.equal(langs[0].size, 800);
  assert.equal(Math.round(langs.reduce((total, l) => total + l.percent, 0)), 100);
});

test("topLanguages returns nothing when there's no code", () => {
  assert.deepEqual(topLanguages([repo([])]), []);
});

test("the stats card leaves out rows whose value is 0", () => {
  const svg = renderStatsCard(stats({ contributions: 1102, repositories: 12 }), "light");
  assert.match(svg, /Contributions in the last year/);
  assert.match(svg, />1,102</);
  assert.match(svg, /Public repositories/);
  assert.doesNotMatch(svg, /Stars earned/);
  assert.doesNotMatch(svg, /Commits in the last year/);
});

test("the stats card says so when there's nothing to show", () => {
  assert.match(renderStatsCard(stats(), "dark"), /No public activity yet/);
});

test("card text is XML-escaped", () => {
  assert.equal(escapeXml(`<a & "b">`), "&lt;a &amp; &quot;b&quot;&gt;");
  const svg = renderLanguagesCard(stats({ languages: [{ name: "C<&>", color: "#000000", size: 1, percent: 100 }] }), "dark");
  assert.match(svg, /C&lt;&amp;&gt;/);
});

test("both themes render complete SVG documents", () => {
  const full = stats({ contributions: 1, commits: 1, pullRequests: 1, repositories: 1, stars: 1 });
  full.languages = topLanguages([repo([["TypeScript", 3], ["CSS", 1]])]);
  for (const theme of ["light", "dark"]) {
    for (const svg of [renderStatsCard(full, theme), renderLanguagesCard(full, theme)]) {
      assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
      assert.match(svg, /<\/svg>\n$/);
      assert.equal((svg.match(/<text/g) ?? []).length, (svg.match(/<\/text>/g) ?? []).length);
    }
  }
});

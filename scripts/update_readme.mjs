import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const USERNAME = process.env.GITHUB_USERNAME || "burakygzgll";
const TOKEN = process.env.GITHUB_TOKEN || "";
const MAX_REPOS = Number(process.env.MAX_REPOS || 5);
const README_PATH = resolve(process.cwd(), "README.md");

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": `${USERNAME}-profile-updater`,
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

async function fetchRecentRepos() {
  const url = `https://api.github.com/users/${USERNAME}/repos?type=owner&sort=pushed&per_page=20`;
  const res = await fetch(url, { headers });

  if (!res.ok) {
    throw new Error(`GitHub API error (${res.status}): ${await res.text()}`);
  }

  const repos = await res.json();
  return repos
    .filter(
      (repo) =>
        !repo.fork &&
        !repo.archived &&
        !repo.private &&
        repo.name.toLowerCase() !== USERNAME.toLowerCase()
    )
    .slice(0, MAX_REPOS);
}

const FALLBACK_DESCRIPTIONS = {
  "fm-band-lna-superhet-adc-pc":
    "88–108 MHz superheterodyne RF front-end & 4-layer mixed-signal ADC PCB (Cadence AWR, LTspice, KiCad, ESP32-S3)",
  "5.8ghz-2x2-patch-array-hfss-pcb":
    "5.8 GHz 2×2 corporate-fed microstrip patch antenna array & 2-layer ENIG RF PCB (Ansys HFSS, PyAEDT, KiCad)",
  "e-komponent-mcp":
    "Open-source MCP server for electronic component search, BOM checks, and PDF datasheet reading",
};

function formatRepoLine(repo) {
  const rawDesc =
    repo.description?.trim() || FALLBACK_DESCRIPTIONS[repo.name] || "";
  const desc = rawDesc ? ` — ${rawDesc}` : "";
  const lang = repo.language ? ` (\`${repo.language}\`)` : "";
  const stars = repo.stargazers_count > 0 ? ` · ★ ${repo.stargazers_count}` : "";
  return `- **[${repo.name}](${repo.html_url})**${desc}${lang}${stars}`;
}

function replaceSection(content, startMarker, endMarker, replacement) {
  const startIdx = content.indexOf(startMarker);
  const endIdx = content.indexOf(endMarker);

  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    throw new Error(`Markers not found or misordered: ${startMarker} / ${endMarker}`);
  }

  const before = content.slice(0, startIdx + startMarker.length);
  const after = content.slice(endIdx);
  return `${before}${replacement}${after}`;
}

async function main() {
  const repos = await fetchRecentRepos();
  const readme = readFileSync(README_PATH, "utf8");

  const repoBlock =
    repos.length > 0
      ? `\n${repos.map(formatRepoLine).join("\n")}\n`
      : `\n- Explore all repositories at [github.com/${USERNAME}](https://github.com/${USERNAME}?tab=repositories)\n`;

  const updatedDate = new Date().toISOString().slice(0, 10);
  const footerNote = `Last synced automatically on ${updatedDate}.`;

  let next = replaceSection(
    readme,
    "<!-- RECENT-REPOS:START -->",
    "<!-- RECENT-REPOS:END -->",
    repoBlock
  );

  next = replaceSection(
    next,
    "<!-- LAST-UPDATED:START -->",
    "<!-- LAST-UPDATED:END -->",
    footerNote
  );

  if (next !== readme) {
    writeFileSync(README_PATH, next, "utf8");
    console.log(`Updated README.md with ${repos.length} repositories.`);
  } else {
    console.log("README.md is already up to date.");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

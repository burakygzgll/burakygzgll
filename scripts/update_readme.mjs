import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const USERNAME = process.env.GITHUB_USERNAME || "burakygzgll";
const TOKEN = process.env.GITHUB_TOKEN || "";
const MAX_REPOS = Number(process.env.MAX_REPOS || 5);
const ASSETS_DIR = resolve(process.cwd(), "assets");

const TARGETS = [
  {
    file: resolve(process.cwd(), "README.md"),
    emptyLine: `- Explore all repositories at [github.com/${USERNAME}](https://github.com/${USERNAME}?tab=repositories)`,
    footer: (date) => `Last synced automatically on ${date}.`,
  },
  {
    file: resolve(process.cwd(), "README.tr.md"),
    emptyLine: `- Tüm depoları inceleyin: [github.com/${USERNAME}](https://github.com/${USERNAME}?tab=repositories)`,
    footer: (date) => `Son otomatik senkronizasyon: ${date}.`,
  },
];

const STATS_CARDS = [
  {
    filename: "stats-dark.svg",
    url: `https://github-stats-extended.vercel.app/api?username=${USERNAME}&show_icons=true&hide_border=true&theme=dark_github`,
  },
  {
    filename: "stats-light.svg",
    url: `https://github-stats-extended.vercel.app/api?username=${USERNAME}&show_icons=true&hide_border=true&theme=light_github`,
  },
  {
    filename: "langs-dark.svg",
    url: `https://github-stats-extended.vercel.app/api/top-langs/?username=${USERNAME}&layout=compact&hide_border=true&theme=dark_github`,
  },
  {
    filename: "langs-light.svg",
    url: `https://github-stats-extended.vercel.app/api/top-langs/?username=${USERNAME}&layout=compact&hide_border=true&theme=light_github`,
  },
];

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
  "fm-superhet-receiver":
    "4-layer 88-108 MHz FM superheterodyne receiver & 24-bit I2S ADC PCB (Cadence AWR, LTspice, KiCad 9, ESP32-S3)",
  "5.8ghz-2x2-patch-array":
    "5.8 GHz ISM-band 2x2 corporate-fed microstrip patch antenna array in Ansys HFSS + 2-layer KiCad 9 RF PCB",
  "e-komponent-mcp":
    "Open-source MCP server for e-komponent.com — part search, landed TRY pricing, BOM costing & PDF datasheet parsing",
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

async function syncStatsSvgs() {
  mkdirSync(ASSETS_DIR, { recursive: true });
  for (const card of STATS_CARDS) {
    try {
      const res = await fetch(card.url, {
        headers: { "User-Agent": `${USERNAME}-profile-updater` },
      });
      if (!res.ok) {
        console.warn(`Skipped ${card.filename}: HTTP ${res.status}`);
        continue;
      }
      const svg = await res.text();
      if (!svg.includes("<svg")) {
        console.warn(`Skipped ${card.filename}: non-SVG response`);
        continue;
      }
      const outPath = resolve(ASSETS_DIR, card.filename);
      const prev = existsSync(outPath) ? readFileSync(outPath, "utf8") : "";
      if (svg !== prev) {
        writeFileSync(outPath, svg, "utf8");
        console.log(`Updated assets/${card.filename}`);
      }
    } catch (err) {
      console.warn(`Skipped ${card.filename}: ${err.message}`);
    }
  }
}

async function main() {
  const repos = await fetchRecentRepos();
  const updatedDate = new Date().toISOString().slice(0, 10);

  for (const target of TARGETS) {
    if (!existsSync(target.file)) continue;
    const current = readFileSync(target.file, "utf8");
    const repoBlock =
      repos.length > 0
        ? `\n${repos.map(formatRepoLine).join("\n")}\n`
        : `\n${target.emptyLine}\n`;

    let next = replaceSection(
      current,
      "<!-- RECENT-REPOS:START -->",
      "<!-- RECENT-REPOS:END -->",
      repoBlock
    );
    next = replaceSection(
      next,
      "<!-- LAST-UPDATED:START -->",
      "<!-- LAST-UPDATED:END -->",
      target.footer(updatedDate)
    );

    if (next !== current) {
      writeFileSync(target.file, next, "utf8");
      console.log(`Updated ${target.file} with ${repos.length} repositories.`);
    }
  }

  await syncStatsSvgs();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

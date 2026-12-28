#!/usr/bin/env node
/**
 * Vault Drip Manager for MiPeluca.top
 * Usage:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs release --count 10
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

const cmd = process.argv[2] || "status";
const todayIso = new Date().toISOString().slice(0, 10);
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

if (cmd === "status") {
  const active = plan.filter((p) => p.seoStatus === "indexed" || (p.seoStatus === "vault" && todayIso >= p.releaseAt));
  const inVault = plan.filter((p) => p.seoStatus === "vault" && todayIso < p.releaseAt);
  const byMonth = {};
  for (const it of inVault) {
    const ym = it.releaseAt.slice(0, 7);
    byMonth[ym] = (byMonth[ym] || 0) + 1;
  }
  const byClusterActive = {};
  for (const it of active) {
    byClusterActive[it.cluster] = (byClusterActive[it.cluster] || 0) + 1;
  }
  const completed = plan.filter((p) => p.status === "completed").length;

  console.log("=== VAULT STATUS (MiPeluca.top) ===");
  console.log(`Today: ${todayIso}`);
  console.log(`Total Planned: ${plan.length} | Authored/Completed: ${completed}`);
  console.log(`Active/Indexed: ${active.length} | In Vault: ${inVault.length}`);
  console.log("Active by Cluster:", byClusterActive);
  console.log("Scheduled Vault Releases by Month:", byMonth);
} else if (cmd === "release") {
  const countIdx = process.argv.indexOf("--count");
  const count = countIdx !== -1 ? Number.parseInt(process.argv[countIdx + 1], 10) : 10;
  if (!Number.isFinite(count) || count <= 0) {
    console.error("Invalid --count value");
    process.exit(1);
  }
  const candidates = plan
    .filter((p) => p.seoStatus === "vault" && p.releaseAt > todayIso)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt))
    .slice(0, count);

  for (const it of candidates) {
    it.seoStatus = "indexed";
    it.releaseAt = todayIso;
    const fp = path.join(ARTICLES_DIR, `${it.slug}.json`);
    if (fs.existsSync(fp)) {
      const art = JSON.parse(fs.readFileSync(fp, "utf8"));
      art.seoStatus = "indexed";
      art.releaseAt = todayIso;
      art.publishedAt = todayIso;
      art.updatedAt = todayIso;
      fs.writeFileSync(fp, JSON.stringify(art, null, 2) + "\n", "utf8");
    }
  }

  const compactPlan = "[\n" + plan.map((row) => JSON.stringify(row)).join(",\n") + "\n]\n";
  fs.writeFileSync(PLAN_PATH, compactPlan, "utf8");

  if (fs.existsSync(INDEX_PATH)) {
    const idx = JSON.parse(fs.readFileSync(INDEX_PATH, "utf8"));
    const relSet = new Set(candidates.map((c) => c.slug));
    for (const row of idx) {
      if (relSet.has(row.slug)) {
        row.seoStatus = "indexed";
        row.releaseAt = todayIso;
        row.publishedAt = todayIso;
        row.updatedAt = todayIso;
      }
    }
    fs.writeFileSync(INDEX_PATH, JSON.stringify(idx, null, 2) + "\n", "utf8");
  }

  console.log(`Released ${candidates.length} vault articles to active/indexed (${todayIso}).`);
} else {
  console.error("Unknown command. Use: status | release --count N");
  process.exit(1);
}

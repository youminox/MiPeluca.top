#!/usr/bin/env node
/**
 * Rebuilds data/article-index.json from src/content/articles/*.json and syncs status in data/seo-plan.json
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

function countWords(a) {
  const parts = [];
  if (a.title) parts.push(a.title);
  if (a.directAnswer) parts.push(a.directAnswer);
  if (a.comparisonTable) {
    parts.push(...(a.comparisonTable.headers || []));
    for (const r of a.comparisonTable.rows || []) parts.push(...r);
  }
  for (const p of a.products || []) {
    parts.push(p.name, p.bestFor, p.analysis, ...(p.keySpecs || []), ...(p.pros || []), ...(p.cons || []));
  }
  for (const s of a.sections || []) {
    parts.push(s.heading, ...(s.paragraphs || []), ...(s.bullets || []));
    if (s.callout) parts.push(s.callout.label, s.callout.text);
    if (s.table) {
      parts.push(...(s.table.headers || []));
      for (const r of s.table.rows || []) parts.push(...r);
    }
  }
  if (a.buyersGuide) parts.push(a.buyersGuide.heading, ...(a.buyersGuide.paragraphs || []));
  for (const f of a.faqs || []) parts.push(f.question, f.answer);
  const text = parts
    .filter(Boolean)
    .join(" ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text ? text.split(" ").length : 0;
}

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const planMap = new Map(plan.map((p) => [p.slug, p]));
const files = fs.existsSync(ARTICLES_DIR)
  ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).sort()
  : [];

const index = [];
let completed = 0;

for (const file of files) {
  const fp = path.join(ARTICLES_DIR, file);
  const art = JSON.parse(fs.readFileSync(fp, "utf8"));
  const p = planMap.get(art.slug);
  if (!p) continue;

  const wc = countWords(art);
  const readTime = `${Math.max(4, Math.ceil(wc / 210))} min de lectura`;
  const hasImg = Boolean(p.type === "transactional" && p.requiresImage);
  const imgPath = hasImg ? `/images/articles/${p.slug}.webp` : null;

  art.seoStatus = p.seoStatus;
  art.releaseAt = p.releaseAt;
  art.publishedAt = p.releaseAt;
  art.updatedAt = p.releaseAt;
  art.requiresImage = hasImg;
  art.image = imgPath;
  art.imageWidth = hasImg ? 840 : null;
  art.imageHeight = hasImg ? 560 : null;
  art.imageAlt = hasImg ? art.imageAlt || art.title : null;
  art.wordCount = wc;
  art.readTime = readTime;
  art.relatedSlugs =
    Array.isArray(art.relatedSlugs) && art.relatedSlugs.length > 0
      ? art.relatedSlugs.filter((s) => {
          const t = planMap.get(s);
          return t && t.releaseAt <= p.releaseAt;
        })
      : p.relatedClusterSlugs;

  fs.writeFileSync(fp, JSON.stringify(art, null, 2) + "\n", "utf8");

  const minReq = p.type === "transactional" ? 1100 : 850;
  p.wordCount = wc;
  if (wc >= minReq) {
    p.status = "completed";
    completed++;
  } else {
    p.status = "pending";
  }

  index.push({
    slug: art.slug,
    type: art.type,
    transactionalSubtype: art.type === "transactional" ? art.transactionalSubtype : null,
    cluster: art.cluster,
    title: art.title,
    metaDescription: art.metaDescription,
    primaryKeyword: art.primaryKeyword,
    wordCount: wc,
    requiresImage: hasImg,
    image: imgPath,
    imageWidth: hasImg ? 840 : null,
    imageHeight: hasImg ? 560 : null,
    imageAlt: hasImg ? art.imageAlt : null,
    readTime,
    seoStatus: p.seoStatus,
    releaseAt: p.releaseAt,
    publishedAt: p.releaseAt,
    updatedAt: p.releaseAt,
  });
}

const compactPlan = "[\n" + plan.map((row) => JSON.stringify(row)).join(",\n") + "\n]\n";
fs.writeFileSync(PLAN_PATH, compactPlan, "utf8");
fs.writeFileSync(INDEX_PATH, JSON.stringify(index, null, 2) + "\n", "utf8");

console.log(
  `Synced ${index.length} articles -> ${completed}/${plan.length} completed in data/seo-plan.json & data/article-index.json`
);

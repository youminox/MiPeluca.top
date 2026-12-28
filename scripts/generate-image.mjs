#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for MiPeluca.top
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `mipeluca-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 840x560 and logs distinct visual specs in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug <slug>
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/mipeluca-images";
const TOKEN = process.env.MIPELUCA_IMG_TOKEN || "mipeluca-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level beauty studio framing with crisp foreground depth of field",
  "50mm shallow depth-of-field macro close-up focusing on fine Swiss lace texture and hair strands",
  "three-quarter elevated editorial angle on a sunlit marble vanity table",
  "45-degree diagonal overhead flat-lay on warm travertine stone surface",
  "85mm tight editorial beauty portrait framing highlighting natural hairline movement and luster",
  "soft side-profile framing emphasizing layered hair waves on a canvas mannequin block",
  "horizontal editorial lifestyle view inside a modern Madrid boutique salon corner",
  "low-angle clean studio product view showing brushed tripod stand and hair care bottles",
  "wide daylight dressing-room composition capturing organized hairpieces and silk storage pouches",
  "angled macro workbench perspective highlighting neat hand-tied knots and soft bamboo fabric",
];

const LIGHTINGS = [
  "soft diffused morning window daylight grazing silky hair cuticles and warm plaster walls",
  "warm salon tungsten bounce balanced with crisp neutral north-facing skylight",
  "clean editorial softbox lighting emphasizing natural matte fiber finish without plastic glare",
  "golden late-afternoon sunbeams across pale oak vanity and linen drapes",
  "bright overcast Scandinavian daylight highlighting fine hair strand separation",
  "gentle boutique beauty mirror rim lighting with warm cream shadows",
  "refined studio key light with delicate specular highlights on brunette and honey-blonde waves",
];

const SETTINGS = [
  "minimalist oak vanity table in a sunlit modern Madrid apartment with ceramic tray",
  "refined boutique hair salon studio with warm limestone wall and brass mirror frame",
  "clean Scandinavian dressing corner with linen curtains and pale birch shelving",
  "contemporary editorial styling desk with travertine slab and soft beige backdrop",
  "calm private oncology-friendly hair care suite with warm sandstone plaster and dried botanicals",
  "modern men's grooming barbershop workbench with matte slate tray and subtle warm lamp",
  "bright cosmetic flat-lay tabletop on warm cream terrazzo with subtle botanical shadows",
  "luxury bedroom vanity nook with satin pouch, wooden brush, and soft morning glow",
  "professional wig-making atelier desk with cork canvas block head and stainless steel pins",
  "clean minimalist spa bathroom counter with warm travertine stone and soft natural linen",
];

const PALETTES = [
  "warm cream paper, rich espresso brunette, brushed brass, soft alabaster",
  "champagne honey blonde, sandstone beige, matte charcoal, subtle crimson ribbon accent",
  "soft taupe linen, chestnut balayage, warm ivory, muted terracotta",
  "pale birch wood, silver pearl grey, clean white, deep navy shadow",
  "warm travertine, caramel copper waves, satin black hardware, soft cream",
  "natural bamboo sage, warm biscuit beige, pearl ivory, subtle bronze",
  "obsidian slate, dark espresso hair texture, warm amber tungsten, soft parchment",
  "clean studio white, golden blonde tones, matte walnut wood, delicate rose clay",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImages() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

async function compressUnderLimit(inputBuf, outPath) {
  let quality = 80;
  let width = 840;
  let height = 560;
  let buf = await sharp(inputBuf)
    .resize(width, height, { fit: "cover", position: "center" })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (buf.length >= MAX_BYTES && quality > 38) {
    quality -= 6;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (buf.length >= MAX_BYTES) {
    width = 760;
    height = 506;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality: 52, effort: 6 })
      .toBuffer();
  }

  fs.writeFileSync(outPath, buf);
  return { bytes: buf.length, width, height, quality };
}

async function generateOne(item, indexOffset) {
  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size < MAX_BYTES) {
    console.log(`[SKIP] ${item.slug}.webp already exists (${(fs.statSync(outPath).size / 1024).toFixed(1)} KB)`);
    return true;
  }

  const existingCount = countExistingImages();
  if (existingCount >= MAX_TOTAL_IMAGES) {
    throw new Error(`HARD CAP REACHED: ${existingCount}/${MAX_TOTAL_IMAGES} images already exist. Refusing API call.`);
  }

  if (item.type !== "transactional" || !item.requiresImage) {
    throw new Error(`Refusing image generation for non-required item: ${item.slug}`);
  }

  const used = loadUsedPrompts();
  const angle = CAMERA_ANGLES[indexOffset % CAMERA_ANGLES.length];
  const lighting = LIGHTINGS[(indexOffset * 3 + 1) % LIGHTINGS.length];
  const setting = SETTINGS[(indexOffset * 2 + 2) % SETTINGS.length];
  const palette = PALETTES[(indexOffset * 5 + 1) % PALETTES.length];

  const prompt = [
    item.uniqueVisualBrief || `Photorealistic editorial hair studio photograph of ${item.primaryKeyword}`,
    `Setting: ${setting}`,
    `Lighting: ${lighting}`,
    `Camera angle: ${angle}`,
    `Color palette: ${palette}`,
    "Ultra-realistic commercial beauty & hairpiece editorial photography, zero readable text, zero letters, zero brand logos, zero watermarks.",
  ].join(". ");

  console.log(`[GEN ${existingCount + 1}/${MAX_TOTAL_IMAGES}] Generating ${item.slug}...`);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-mipeluca-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`API error for ${item.slug}: ${JSON.stringify(data).slice(0, 300)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const comp = await compressUnderLimit(rawBuf, outPath);
  if (comp.bytes >= MAX_BYTES) {
    throw new Error(`Compressed image ${item.slug}.webp still >= 100 KB (${comp.bytes} bytes)`);
  }

  const nextUsed = used.filter((u) => u.slug !== item.slug);
  nextUsed.push({
    slug: item.slug,
    cluster: item.cluster,
    subject: item.uniqueVisualBrief,
    setting,
    lighting,
    cameraAngle: angle,
    palette,
    bytes: comp.bytes,
    dimensions: `${comp.width}x${comp.height}`,
    model: "gpt-image-2.5-flare",
    quality: "low",
    createdAt: new Date().toISOString(),
  });
  saveUsedPrompts(nextUsed);

  console.log(
    `[OK] ${item.slug}.webp saved (${(comp.bytes / 1024).toFixed(1)} KB, ${comp.width}x${comp.height}, q=${comp.quality})`
  );
  return true;
}

async function main() {
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const required = plan.filter((p) => p.type === "transactional" && p.requiresImage);

  if (required.length > MAX_TOTAL_IMAGES) {
    throw new Error(`Plan requests ${required.length} images, exceeding hard limit ${MAX_TOTAL_IMAGES}`);
  }

  const slugFlag = process.argv.indexOf("--slug");
  const allFlag = process.argv.includes("--all-required");

  if (slugFlag !== -1) {
    const slug = process.argv[slugFlag + 1];
    const idx = required.findIndex((r) => r.slug === slug);
    if (idx === -1) throw new Error(`Slug ${slug} not found among required image items.`);
    await generateOne(required[idx], idx);
  } else if (allFlag) {
    for (let i = 0; i < required.length; i++) {
      await generateOne(required[i], i);
    }
    console.log(`\nALL REQUIRED IMAGES COMPLETE: ${countExistingImages()}/${MAX_TOTAL_IMAGES}`);
  } else {
    console.log("Usage: node scripts/generate-image.mjs --slug <slug> | --all-required");
  }
}

main().catch((err) => {
  console.error("IMAGE PIPELINE ERROR:", err.message);
  process.exit(1);
});

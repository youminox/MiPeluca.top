import { AMAZON_TAG_ES } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

export interface AmazonLiveProduct {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at?: string;
}

export interface AmazonVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleResult {
  live: boolean;
  items: Record<string, AmazonLiveProduct>;
  searches: Record<string, AmazonLiveProduct[]>;
  dimensions: string[];
  variations: AmazonVariation[];
  reason?: string;
}

export interface AmazonBundleRequest {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  partnerTag?: string;
}

const ASIN_RE = /^[A-Z0-9]{10}$/;
const MAX_ASINS_PER_CALL = 10;
const MAX_QUERIES_PER_CALL = 6;
const CLIENT_CACHE_TTL_MS = 10 * 60 * 1000;

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const itemCache = new Map<string, CacheEntry<AmazonLiveProduct | null>>();
const searchCache = new Map<string, CacheEntry<AmazonLiveProduct[]>>();
const variationsCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: AmazonVariation[] }>
>();
const inFlightRequests = new Map<string, Promise<AmazonBundleResult>>();

function getCached<T>(map: Map<string, CacheEntry<T>>, key: string): T | undefined {
  const entry = map.get(key);
  if (!entry) return undefined;
  if (entry.expiresAt <= Date.now()) {
    map.delete(key);
    return undefined;
  }
  return entry.value;
}

function setCached<T>(map: Map<string, CacheEntry<T>>, key: string, value: T): void {
  map.set(key, { value, expiresAt: Date.now() + CLIENT_CACHE_TTL_MS });
}

function normalizeQuery(q: string): string {
  return q.trim().replace(/\s+/g, " ");
}

function normalizeAsin(a: string): string {
  return a.trim().toUpperCase();
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
}

async function postBundleChunk(payload: {
  asins: string[];
  search_queries: string[];
  variation_asin?: string;
  partner_tag: string;
}): Promise<AmazonBundleResult> {
  const dedupeKey = JSON.stringify(payload);
  const existing = inFlightRequests.get(dedupeKey);
  if (existing) return existing;

  const promise = (async (): Promise<AmazonBundleResult> => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7500);
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "bundle",
          country: "ES",
          partner_tag: payload.partner_tag,
          asins: payload.asins,
          search_queries: payload.search_queries,
          ...(payload.variation_asin ? { variation_asin: payload.variation_asin } : {}),
        }),
        signal: controller.signal,
      });

      if (!res.ok) {
        return {
          live: false,
          items: {},
          searches: {},
          dimensions: [],
          variations: [],
          reason: `http_${res.status}`,
        };
      }

      const data = await res.json();
      const items = (data?.items && typeof data.items === "object"
        ? data.items
        : {}) as Record<string, AmazonLiveProduct>;
      const searches = (data?.searches && typeof data.searches === "object"
        ? data.searches
        : {}) as Record<string, AmazonLiveProduct[]>;
      const dimensions = Array.isArray(data?.dimensions)
        ? (data.dimensions as string[])
        : [];
      const variations = Array.isArray(data?.variations)
        ? (data.variations as AmazonVariation[])
        : [];

      for (const a of payload.asins) {
        setCached(itemCache, `${payload.partner_tag}:${a}`, items[a] || null);
      }
      for (const q of payload.search_queries) {
        setCached(searchCache, `${payload.partner_tag}:${q.toLowerCase()}`, searches[q] || []);
      }
      if (payload.variation_asin) {
        setCached(variationsCache, `${payload.partner_tag}:${payload.variation_asin}`, {
          dimensions,
          variations,
        });
      }

      return {
        live: Boolean(data?.live),
        items,
        searches,
        dimensions,
        variations,
        reason: typeof data?.reason === "string" ? data.reason : undefined,
      };
    } catch {
      return {
        live: false,
        items: {},
        searches: {},
        dimensions: [],
        variations: [],
        reason: "network_error",
      };
    } finally {
      clearTimeout(timer);
      inFlightRequests.delete(dedupeKey);
    }
  })();

  inFlightRequests.set(dedupeKey, promise);
  return promise;
}

export async function fetchAmazonBundle(
  req: AmazonBundleRequest
): Promise<AmazonBundleResult> {
  const partnerTag = (req.partnerTag || AMAZON_TAG_ES).trim().toLowerCase();

  const cleanAsins = Array.from(
    new Set((req.asins || []).map(normalizeAsin).filter((a) => ASIN_RE.test(a)))
  );
  const cleanQueries = Array.from(
    new Set((req.searchQueries || []).map(normalizeQuery).filter(Boolean))
  );
  const cleanVarAsin =
    req.variationAsin && ASIN_RE.test(normalizeAsin(req.variationAsin))
      ? normalizeAsin(req.variationAsin)
      : undefined;

  const mergedItems: Record<string, AmazonLiveProduct> = {};
  const mergedSearches: Record<string, AmazonLiveProduct[]> = {};
  let mergedDimensions: string[] = [];
  let mergedVariations: AmazonVariation[] = [];

  const missingAsins: string[] = [];
  for (const a of cleanAsins) {
    const cached = getCached(itemCache, `${partnerTag}:${a}`);
    if (cached !== undefined) {
      if (cached) mergedItems[a] = cached;
    } else {
      missingAsins.push(a);
    }
  }

  const missingQueries: string[] = [];
  for (const q of cleanQueries) {
    const cached = getCached(searchCache, `${partnerTag}:${q.toLowerCase()}`);
    if (cached !== undefined) {
      mergedSearches[q] = cached;
    } else {
      missingQueries.push(q);
    }
  }

  let missingVarAsin: string | undefined = cleanVarAsin;
  if (cleanVarAsin) {
    const cachedVar = getCached(variationsCache, `${partnerTag}:${cleanVarAsin}`);
    if (cachedVar !== undefined) {
      mergedDimensions = cachedVar.dimensions;
      mergedVariations = cachedVar.variations;
      missingVarAsin = undefined;
    }
  }

  if (
    missingAsins.length === 0 &&
    missingQueries.length === 0 &&
    !missingVarAsin
  ) {
    const hasAny =
      Object.keys(mergedItems).length > 0 ||
      Object.values(mergedSearches).some((arr) => arr.length > 0) ||
      mergedVariations.length > 0;
    return {
      live: hasAny,
      items: mergedItems,
      searches: mergedSearches,
      dimensions: mergedDimensions,
      variations: mergedVariations,
    };
  }

  const asinChunks = chunkArray(missingAsins, MAX_ASINS_PER_CALL);
  const queryChunks = chunkArray(missingQueries, MAX_QUERIES_PER_CALL);
  const totalChunks = Math.max(asinChunks.length, queryChunks.length, missingVarAsin ? 1 : 0);

  const calls: Promise<AmazonBundleResult>[] = [];
  for (let i = 0; i < totalChunks; i++) {
    calls.push(
      postBundleChunk({
        asins: asinChunks[i] || [],
        search_queries: queryChunks[i] || [],
        variation_asin: i === 0 ? missingVarAsin : undefined,
        partner_tag: partnerTag,
      })
    );
  }

  const responses = await Promise.all(calls);
  let firstReason: string | undefined;
  for (const res of responses) {
    Object.assign(mergedItems, res.items);
    Object.assign(mergedSearches, res.searches);
    if (res.variations.length > 0) {
      mergedVariations = res.variations;
      mergedDimensions = res.dimensions;
    }
    if (!firstReason && res.reason) firstReason = res.reason;
  }

  const hasAny =
    Object.keys(mergedItems).length > 0 ||
    Object.values(mergedSearches).some((arr) => arr.length > 0) ||
    mergedVariations.length > 0;

  return {
    live: hasAny,
    items: mergedItems,
    searches: mergedSearches,
    dimensions: mergedDimensions,
    variations: mergedVariations,
    reason: hasAny ? undefined : firstReason,
  };
}

export async function fetchAmazonVariations(
  asin: string,
  partnerTag = AMAZON_TAG_ES
): Promise<{ dimensions: string[]; variations: AmazonVariation[] }> {
  const clean = normalizeAsin(asin);
  if (!ASIN_RE.test(clean)) return { dimensions: [], variations: [] };
  const res = await fetchAmazonBundle({ variationAsin: clean, partnerTag });
  return { dimensions: res.dimensions, variations: res.variations };
}

export async function fetchAmazonAlternatives(
  query: string,
  partnerTag = AMAZON_TAG_ES
): Promise<AmazonLiveProduct[]> {
  const clean = normalizeQuery(query);
  if (!clean) return [];
  const res = await fetchAmazonBundle({ searchQueries: [clean], partnerTag });
  return (res.searches[clean] || []).filter((item) => item.in_stock && !item.is_out_of_stock);
}

export function pickBestSearchItem(
  items: AmazonLiveProduct[] | undefined
): AmazonLiveProduct | null {
  if (!Array.isArray(items) || items.length === 0) return null;
  const inStock = items.find((i) => i.in_stock && !i.is_out_of_stock);
  return inStock || items[0] || null;
}

export function formatAmazonTimestampES(iso?: string | null): string {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Madrid",
    }).format(d);
  } catch {
    return "";
  }
}

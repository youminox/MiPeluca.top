"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import {
  buildAmazonAffiliateUrl,
  detectUserAmazonRegion,
  REGION_EVENT,
  setUserAmazonRegion,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatAmazonTimestampES,
  pickBestSearchItem,
  type AmazonLiveProduct,
  type AmazonVariation,
} from "@/lib/amazon-creators-client";
import type { ArticleProduct, TransactionalSubtype } from "@/lib/types";

interface AmazonLiveComparisonBlockProps {
  products: ArticleProduct[];
  articleType: "informational" | "transactional";
  transactionalSubtype: TransactionalSubtype | null;
}

export default function AmazonLiveComparisonBlock({
  products,
  articleType,
  transactionalSubtype,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [itemsByKey, setItemsByKey] = useState<Record<string, AmazonLiveProduct | null>>({});
  const [altsByKey, setAltsByKey] = useState<Record<string, AmazonLiveProduct[]>>({});
  const [primaryVariations, setPrimaryVariations] = useState<AmazonVariation[]>([]);
  const [primaryDimensions, setPrimaryDimensions] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, []);

  const productKeys = useMemo(
    () => products.map((p, i) => `${p.asinES || p.queryES || p.name}-${i}`),
    [products]
  );

  useEffect(() => {
    if (region !== "ES" || products.length === 0) {
      setHydrated(true);
      return;
    }

    let cancelled = false;
    (async () => {
      const asins = products
        .map((p) => p.asinES)
        .filter((a): a is string => Boolean(a && a.trim()));
      const searchQueries = products
        .map((p) => p.queryES)
        .filter((q): q is string => Boolean(q && q.trim()));
      const firstAsin = asins[0];

      const res = await fetchAmazonBundle({
        asins,
        searchQueries,
        variationAsin: firstAsin,
      });

      if (cancelled) return;

      const nextItems: Record<string, AmazonLiveProduct | null> = {};
      const nextAlts: Record<string, AmazonLiveProduct[]> = {};

      products.forEach((p, idx) => {
        const key = productKeys[idx];
        const byAsin = p.asinES ? res.items[p.asinES.toUpperCase()] : undefined;
        const searchList = p.queryES ? res.searches[p.queryES.trim()] || [] : [];
        const resolved = byAsin || pickBestSearchItem(searchList) || null;
        nextItems[key] = resolved;
        nextAlts[key] = searchList.filter(
          (item) => item.in_stock && !item.is_out_of_stock && item.asin !== resolved?.asin
        );
      });

      setItemsByKey(nextItems);
      setAltsByKey(nextAlts);
      if (res.variations.length > 1) {
        setPrimaryVariations(res.variations);
        setPrimaryDimensions(res.dimensions);
      }
      setHydrated(true);
    })();

    return () => {
      cancelled = true;
    };
  }, [region, products, productKeys]);

  const heading =
    articleType === "transactional"
      ? transactionalSubtype === "single-product"
        ? "Ficha del modelo y alternativas reales en Amazon"
        : transactionalSubtype === "vs-comparison"
          ? "Modelos enfrentados en detalle"
          : "Análisis individual de los mejores productos en Amazon"
      : "Producto recomendado en Amazon para aplicar esta guía";

  const latestFetchedAt = useMemo(() => {
    if (region !== "ES") return "";
    for (const item of Object.values(itemsByKey)) {
      if (item?.price_display && item?.fetched_at) {
        return formatAmazonTimestampES(item.fetched_at);
      }
    }
    return "";
  }, [region, itemsByKey]);

  return (
    <section id="modelos-analizados" className="mt-12 scroll-mt-24 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-black tracking-tight text-[#100d0c] sm:text-3xl">
            {heading}
          </h2>
          <p className="text-xs font-semibold text-[#100d0c]/65">
            {region === "ES"
              ? "Disponibilidad y precios de Amazon.es consultados en tiempo real cuando hay stock."
              : "Enlaces directos actualizados a Amazon.com (USA / Latam)."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Region Switcher */}
          <div className="inline-flex items-center gap-1 rounded-full border border-[#100d0c]/15 bg-[#f5ede8] p-1 text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setUserAmazonRegion("ES")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                region === "ES"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/70 hover:text-[#100d0c]"
              }`}
            >
              🇪🇸 ES
            </button>
            <button
              type="button"
              onClick={() => setUserAmazonRegion("US")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                region === "US"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/70 hover:text-[#100d0c]"
              }`}
            >
              🌎 US·LATAM
            </button>
          </div>

          {/* Toggle Tarjetas / Tabla Comparativa */}
          {products.length >= 2 && (
            <div
              role="tablist"
              aria-label="Modo de visualización de productos"
              className="inline-flex items-center gap-1 rounded-full border border-[#100d0c]/15 bg-white p-1 text-xs font-bold shadow-xs"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "cards"}
                onClick={() => setViewMode("cards")}
                className={`rounded-full px-3 py-1 transition-colors ${
                  viewMode === "cards"
                    ? "bg-[#c8101a] text-white"
                    : "text-[#100d0c]/75 hover:text-[#100d0c]"
                }`}
              >
                Tarjetas
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "table"}
                onClick={() => setViewMode("table")}
                className={`rounded-full px-3 py-1 transition-colors ${
                  viewMode === "table"
                    ? "bg-[#c8101a] text-white"
                    : "text-[#100d0c]/75 hover:text-[#100d0c]"
                }`}
              >
                Tabla Comparativa
              </button>
            </div>
          )}
        </div>
      </div>

      {viewMode === "cards" ? (
        <div className="space-y-5">
          {products.map((prod, idx) => {
            const key = productKeys[idx];
            return (
              <AmazonProductCard
                key={key}
                product={prod}
                index={idx}
                region={region}
                liveItem={itemsByKey[key] ?? null}
                alternatives={altsByKey[key] ?? []}
                initialVariations={idx === 0 ? primaryVariations : undefined}
                initialDimensions={idx === 0 ? primaryDimensions : undefined}
                hydrated={hydrated}
              />
            );
          })}
        </div>
      ) : (
        <div className="overflow-hidden rounded-[1.75rem] border border-[#100d0c]/15 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#100d0c] text-[#ece0d8]">
                  <th className="px-4 py-3.5 font-mono text-xs uppercase tracking-wide">Modelo</th>
                  <th className="px-4 py-3.5 font-mono text-xs uppercase tracking-wide">
                    Ideal para
                  </th>
                  <th className="px-4 py-3.5 font-mono text-xs uppercase tracking-wide">
                    Especificaciones
                  </th>
                  <th className="px-4 py-3.5 font-mono text-xs uppercase tracking-wide">
                    {region === "ES" ? "Estado Amazon.es" : "Disponibilidad"}
                  </th>
                  <th className="px-4 py-3.5 text-right font-mono text-xs uppercase tracking-wide">
                    Oferta
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#100d0c]/10">
                {products.map((prod, idx) => {
                  const key = productKeys[idx];
                  const live = region === "ES" ? itemsByKey[key] : null;
                  const img = live?.image_medium_url || live?.image_large_url || null;
                  const showPrice = Boolean(region === "ES" && live && live.price_display);
                  const href =
                    region === "ES" && live?.detail_page_url
                      ? live.detail_page_url
                      : buildAmazonAffiliateUrl(
                          {
                            queryES: prod.queryES,
                            queryUS: prod.queryUS,
                            asinES: live?.asin || prod.asinES,
                            asinUS: prod.asinUS,
                          },
                          region
                        );

                  return (
                    <tr key={key} className="align-middle hover:bg-[#faf5f2]">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          {img && (
                            <a
                              href={href}
                              target="_blank"
                              rel="nofollow sponsored noopener noreferrer"
                              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#100d0c]/10 bg-white p-1.5"
                            >
                              <img
                                src={img}
                                alt={prod.name}
                                loading="lazy"
                                className="max-h-full max-w-full object-contain"
                              />
                            </a>
                          )}
                          <div>
                            {prod.badge && (
                              <span className="mb-1 inline-block rounded-full bg-[#c8101a]/10 px-2 py-0.5 text-[10px] font-bold text-[#c8101a]">
                                {prod.badge}
                              </span>
                            )}
                            <p className="font-black leading-snug text-[#100d0c]">{prod.name}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-xs font-semibold text-[#100d0c]/80">
                        {prod.bestFor}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex flex-wrap gap-1">
                          {(prod.keySpecs || []).slice(0, 3).map((s, sIdx) => (
                            <span
                              key={sIdx}
                              className="rounded-md bg-[#f5ede8] px-2 py-0.5 font-mono text-[11px] text-[#100d0c]/80"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        {showPrice && live ? (
                          <div className="space-y-1">
                            <div className="flex items-baseline gap-1.5">
                              <span className="font-mono text-base font-black text-[#100d0c]">
                                {live.price_display}
                              </span>
                              {live.list_price_display &&
                                live.list_price_display !== live.price_display && (
                                  <span className="font-mono text-xs text-[#100d0c]/50 line-through">
                                    {live.list_price_display}
                                  </span>
                                )}
                              {typeof live.savings_percentage === "number" &&
                                live.savings_percentage > 0 && (
                                  <span className="rounded-full bg-emerald-700 px-1.5 py-0.5 font-mono text-[10px] font-black text-white">
                                    -{live.savings_percentage}%
                                  </span>
                                )}
                            </div>
                            {live.is_out_of_stock ? (
                              <span className="inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                                Sin stock
                              </span>
                            ) : live.in_stock ? (
                              <span className="inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                                ✓ En stock
                              </span>
                            ) : null}
                          </div>
                        ) : region === "ES" && live?.is_out_of_stock ? (
                          <span className="inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                            Temporalmente sin stock
                          </span>
                        ) : (
                          <span className="text-xs font-semibold text-[#100d0c]/60">
                            Ver disponibilidad en Amazon
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <AmazonButton
                          queryES={prod.queryES}
                          queryUS={prod.queryUS}
                          asinES={live?.asin || prod.asinES}
                          asinUS={prod.asinUS}
                          liveUrl={live?.detail_page_url}
                          label="Ver oferta"
                          className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full bg-[#c8101a] px-4 py-1.5 text-xs font-black text-white transition-colors hover:bg-[#a90c15]"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {latestFetchedAt && (
            <div className="border-t border-[#100d0c]/10 bg-[#faf5f2] px-4 py-2.5 font-mono text-[10px] text-[#100d0c]/60">
              Precios y disponibilidad de Amazon.es consultados el {latestFetchedAt}. Sujetos a
              cambios en Amazon.
            </div>
          )}
        </div>
      )}
    </section>
  );
}

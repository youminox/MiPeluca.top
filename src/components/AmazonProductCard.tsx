"use client";

import { useEffect, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import {
  buildAmazonAffiliateUrl,
  detectUserAmazonRegion,
  REGION_EVENT,
  setUserAmazonRegion,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  fetchAmazonAlternatives,
  fetchAmazonBundle,
  fetchAmazonVariations,
  formatAmazonTimestampES,
  pickBestSearchItem,
  type AmazonLiveProduct,
  type AmazonVariation,
} from "@/lib/amazon-creators-client";
import type { ArticleProduct } from "@/lib/types";

export interface AmazonProductCardProps {
  product: ArticleProduct;
  index?: number;
  region?: AmazonRegion;
  liveItem?: AmazonLiveProduct | null;
  alternatives?: AmazonLiveProduct[];
  initialVariations?: AmazonVariation[];
  initialDimensions?: string[];
  /** Set true when parent component already fetched bundle data */
  hydrated?: boolean;
}

export default function AmazonProductCard({
  product,
  index,
  region: regionProp,
  liveItem: liveItemProp,
  alternatives: alternativesProp,
  initialVariations,
  initialDimensions,
  hydrated = false,
}: AmazonProductCardProps) {
  const [internalRegion, setInternalRegion] = useState<AmazonRegion>("ES");
  const [fetchedItem, setFetchedItem] = useState<AmazonLiveProduct | null>(null);
  const [fetchedAlts, setFetchedAlts] = useState<AmazonLiveProduct[]>([]);
  const [variations, setVariations] = useState<AmazonVariation[]>(initialVariations || []);
  const [dimensions, setDimensions] = useState<string[]>(initialDimensions || []);
  const [selectedVarAsin, setSelectedVarAsin] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  const region = regionProp ?? internalRegion;
  const liveItem = hydrated ? (liveItemProp ?? null) : fetchedItem;
  const baseAlts = hydrated ? (alternativesProp ?? []) : fetchedAlts;

  useEffect(() => {
    if (regionProp) return;
    setInternalRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setInternalRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, [regionProp]);

  useEffect(() => {
    if (initialVariations && initialVariations.length > 0) {
      setVariations(initialVariations);
    }
    if (initialDimensions && initialDimensions.length > 0) {
      setDimensions(initialDimensions);
    }
  }, [initialVariations, initialDimensions]);

  // Self-hydrate only when mounted standalone without parent batching
  useEffect(() => {
    if (hydrated || region !== "ES") return;
    let cancelled = false;
    (async () => {
      const res = await fetchAmazonBundle({
        asins: product.asinES ? [product.asinES] : [],
        searchQueries: product.queryES ? [product.queryES] : [],
        variationAsin: product.asinES,
      });
      if (cancelled) return;
      const resolved =
        (product.asinES && res.items[product.asinES.toUpperCase()]) ||
        pickBestSearchItem(res.searches[product.queryES]) ||
        null;
      setFetchedItem(resolved);
      if (res.variations.length > 1) {
        setVariations(res.variations);
        setDimensions(res.dimensions);
      }
      if (resolved?.is_out_of_stock && product.queryES) {
        const searchList = (res.searches[product.queryES] || []).filter(
          (i) => i.in_stock && !i.is_out_of_stock && i.asin !== resolved.asin
        );
        if (searchList.length > 0) {
          setFetchedAlts(searchList.slice(0, 3));
        } else {
          const alts = await fetchAmazonAlternatives(product.queryES);
          if (!cancelled) {
            setFetchedAlts(alts.filter((i) => i.asin !== resolved.asin).slice(0, 3));
          }
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [hydrated, region, product.asinES, product.queryES]);

  // Auto-load variations for resolved ASIN in ES mode if not already provided
  useEffect(() => {
    if (region !== "ES") return;
    if (variations.length > 1) return;
    const targetAsin = product.asinES || liveItem?.asin;
    if (!targetAsin) return;
    let cancelled = false;
    fetchAmazonVariations(targetAsin).then((vRes) => {
      if (cancelled) return;
      if (vRes.variations.length > 1) {
        setVariations(vRes.variations);
        setDimensions(vRes.dimensions);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [region, product.asinES, liveItem?.asin, variations.length]);

  // Auto-fetch in-stock alternatives if active item is out of stock in ES
  useEffect(() => {
    if (region !== "ES" || !liveItem?.is_out_of_stock || baseAlts.length > 0) return;
    if (!product.queryES) return;
    let cancelled = false;
    fetchAmazonAlternatives(product.queryES).then((alts) => {
      if (cancelled) return;
      setFetchedAlts(alts.filter((i) => i.asin !== liveItem.asin).slice(0, 3));
    });
    return () => {
      cancelled = true;
    };
  }, [region, liveItem?.is_out_of_stock, liveItem?.asin, baseAlts.length, product.queryES]);

  const activeVariation =
    region === "ES" && selectedVarAsin
      ? variations.find((v) => v.asin === selectedVarAsin) || null
      : null;

  const isES = region === "ES";
  const isLiveES = isES && Boolean(activeVariation || liveItem);

  const activeImage = isLiveES
    ? activeVariation?.image_url ||
      liveItem?.image_large_url ||
      liveItem?.image_medium_url ||
      null
    : null;

  const activePriceDisplay = isLiveES
    ? activeVariation
      ? activeVariation.price_display
      : liveItem?.price_display || null
    : null;

  const activeListPriceDisplay = isLiveES
    ? activeVariation
      ? activeVariation.list_price_display
      : liveItem?.list_price_display || null
    : null;

  const activeSavingsPct = isLiveES
    ? activeVariation
      ? activeVariation.savings_percentage
      : liveItem?.savings_percentage || null
    : null;

  const activeInStock = isLiveES
    ? activeVariation
      ? activeVariation.in_stock
      : Boolean(liveItem?.in_stock)
    : false;

  const activeOutOfStock = isLiveES
    ? activeVariation
      ? activeVariation.is_out_of_stock
      : Boolean(liveItem?.is_out_of_stock)
    : false;

  const activeDetailUrl = isLiveES
    ? activeVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;

  const fetchedAtLabel = isLiveES && activePriceDisplay
    ? formatAmazonTimestampES(liveItem?.fetched_at)
    : "";

  const displayAlternatives = (baseAlts.length > 0 ? baseAlts : fetchedAlts).filter(
    (a) => a.in_stock && !a.is_out_of_stock && a.asin !== (activeVariation?.asin || liveItem?.asin)
  );

  useEffect(() => {
    setImgError(false);
  }, [activeImage]);

  return (
    <article className="group relative overflow-hidden rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c8101a]/35 hover:shadow-lg sm:p-7">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        {/* HD Product Photo in White Frame (strictly from Amazon ES live data, clean fallback) */}
        {activeImage && !imgError && (
          <a
            href={
              activeDetailUrl ||
              buildAmazonAffiliateUrl(
                {
                  queryES: product.queryES,
                  queryUS: product.queryUS,
                  asinES: product.asinES,
                  asinUS: product.asinUS,
                },
                region
              )
            }
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="mx-auto flex h-44 w-44 shrink-0 items-center justify-center rounded-2xl border border-[#100d0c]/10 bg-white p-3 shadow-xs transition-transform duration-300 group-hover:scale-[1.02] sm:mx-0"
            aria-label={`Ver ${product.name} en Amazon`}
          >
            <img
              src={activeImage}
              alt={product.name}
              loading="lazy"
              onError={() => setImgError(true)}
              className="max-h-full max-w-full object-contain"
            />
          </a>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                {typeof index === "number" && (
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#100d0c] font-mono text-xs font-bold text-[#ece0d8]">
                    #{index + 1}
                  </span>
                )}
                {product.badge && (
                  <span className="inline-flex rounded-full bg-[#c8101a]/10 px-3 py-1 text-xs font-bold text-[#c8101a]">
                    {product.badge}
                  </span>
                )}
                {isLiveES && activeInStock && activePriceDisplay && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                    ✓ En stock
                  </span>
                )}
              </div>

              <h3 className="text-xl font-black tracking-tight text-[#100d0c] sm:text-2xl">
                {product.name}
              </h3>

              <p className="text-sm font-semibold text-[#0a2a9c]">
                Ideal para:{" "}
                <span className="font-semibold text-[#100d0c]/80">{product.bestFor}</span>
              </p>
            </div>

            <div className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#100d0c]/12 bg-[#ece0d8]/70 p-1 text-[11px] font-bold">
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
          </div>

          {/* STRICT HYBRID MODE: Live EUR Price block ONLY when region === ES && live && price_display */}
          {isLiveES && activePriceDisplay && (
            <div className="mt-3.5 flex flex-wrap items-baseline gap-2.5 rounded-2xl border border-emerald-900/12 bg-[#faf5f2] px-4 py-2.5">
              <span className="font-mono text-2xl font-black tracking-tight text-[#100d0c]">
                {activePriceDisplay}
              </span>
              {activeListPriceDisplay && activeListPriceDisplay !== activePriceDisplay && (
                <span className="font-mono text-sm text-[#100d0c]/50 line-through">
                  {activeListPriceDisplay}
                </span>
              )}
              {typeof activeSavingsPct === "number" && activeSavingsPct > 0 && (
                <span className="inline-flex rounded-full bg-emerald-700 px-2.5 py-0.5 font-mono text-xs font-black text-white">
                  -{activeSavingsPct}%
                </span>
              )}
              <span className="ml-auto font-mono text-[11px] font-semibold text-[#100d0c]/60">
                Amazon.es en vivo
              </span>
            </div>
          )}

          {/* Out of Stock Amber Alert + Auto In-Stock Alternatives */}
          {isLiveES && activeOutOfStock && (
            <div className="mt-3.5 rounded-2xl border border-amber-500/40 bg-amber-50 p-4">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wide text-amber-900">
                <span>⚠ Temporalmente sin stock en Amazon.es</span>
              </div>
              {displayAlternatives.length > 0 ? (
                <div className="mt-3 space-y-2">
                  <p className="text-xs font-semibold text-amber-950/80">
                    Alternativas similares disponibles ahora mismo en stock:
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {displayAlternatives.slice(0, 2).map((alt) => (
                      <a
                        key={alt.asin}
                        href={
                          alt.detail_page_url ||
                          buildAmazonAffiliateUrl({ queryES: product.queryES, asinES: alt.asin }, "ES")
                        }
                        target="_blank"
                        rel="nofollow sponsored noopener noreferrer"
                        className="flex items-center gap-2.5 rounded-xl border border-amber-900/15 bg-white p-2.5 transition-colors hover:border-[#c8101a]"
                      >
                        {(alt.image_medium_url || alt.image_large_url) && (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#100d0c]/10 bg-white p-1">
                            <img
                              src={alt.image_medium_url || alt.image_large_url || ""}
                              alt={alt.title || product.name}
                              loading="lazy"
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-xs font-bold text-[#100d0c]">
                            {alt.title || "Alternativa en stock"}
                          </p>
                          <div className="mt-0.5 flex items-center gap-1.5">
                            {alt.price_display && (
                              <span className="font-mono text-xs font-black text-[#c8101a]">
                                {alt.price_display}
                              </span>
                            )}
                            <span className="text-[10px] font-bold text-emerald-700">
                              ✓ En stock
                            </span>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="mt-1 text-xs text-amber-950/80">
                  Puedes revisar disponibilidad actualizada u opciones similares directamente en Amazon.
                </p>
              )}
            </div>
          )}

          {/* Interactive GetVariations Selector (only when ES & variations.length > 1) */}
          {isES && variations.length > 1 && (
            <div className="mt-4 rounded-2xl border border-[#100d0c]/10 bg-[#faf5f2] p-3.5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
                Variantes disponibles en Amazon.es
                {dimensions.length > 0 ? ` (${dimensions.join(" / ")})` : ""}:
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {variations.slice(0, 8).map((v) => {
                  const isSelected =
                    selectedVarAsin === v.asin ||
                    (!selectedVarAsin && liveItem?.asin === v.asin);
                  return (
                    <button
                      key={v.asin}
                      type="button"
                      onClick={() => setSelectedVarAsin(v.asin)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition-colors ${
                        isSelected
                          ? "border-[#c8101a] bg-[#c8101a] text-white"
                          : "border-[#100d0c]/15 bg-white text-[#100d0c] hover:border-[#c8101a]"
                      }`}
                    >
                      <span className="max-w-[160px] truncate">{v.label}</span>
                      {v.price_display && (
                        <span
                          className={`font-mono text-[11px] ${
                            isSelected ? "text-white/90" : "text-[#100d0c]/65"
                          }`}
                        >
                          {v.price_display}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {product.keySpecs && product.keySpecs.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {product.keySpecs.map((spec, idx) => (
                <span
                  key={idx}
                  className="rounded-lg border border-[#100d0c]/10 bg-[#faf5f2] px-2.5 py-1 font-mono text-xs text-[#100d0c]/85"
                >
                  {spec}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <p className="mt-4 text-[15px] leading-relaxed text-[#100d0c]/85">{product.analysis}</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-900/10 bg-emerald-50/60 p-4">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-900">
            Puntos fuertes
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]/85">
            {(product.pros || []).map((pro, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-0.5 font-black text-emerald-700">+</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-[#c8101a]/15 bg-[#c8101a]/[0.04] p-4">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#c8101a]">
            A tener en cuenta
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]/85">
            {(product.cons || []).map((con, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-0.5 font-black text-[#c8101a]">−</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#100d0c]/10 pt-4">
        <div className="space-y-0.5">
          <span className="block text-xs font-semibold text-[#100d0c]/60">
            Enlace verificado de afiliado Amazon · Sin coste extra para ti
          </span>
          {fetchedAtLabel && (
            <span className="block font-mono text-[10px] text-[#100d0c]/50">
              Precio y disponibilidad consultados el {fetchedAtLabel} (sujeto a cambios en Amazon.es).
            </span>
          )}
        </div>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={activeVariation?.asin || liveItem?.asin || product.asinES}
          asinUS={product.asinUS}
          liveUrl={activeDetailUrl}
          livePriceDisplay={activePriceDisplay}
          isLiveES={isLiveES}
          label="Ver oferta en Amazon"
        />
      </div>
    </article>
  );
}

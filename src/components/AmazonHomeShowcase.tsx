"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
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
} from "@/lib/amazon-creators-client";

interface ShowcaseItem {
  id: string;
  badge: string;
  category: string;
  name: string;
  subtitle: string;
  articleSlug: string;
  fallbackImage: string;
  queryES: string;
  queryUS: string;
}

const STAR_PRODUCTS: ShowcaseItem[] = [
  {
    id: "unice-glueless",
    badge: "Top Peluca Natural",
    category: "Cabello Humano Remy · Glueless",
    name: "UNice Bye-Bye Knots 7x5 HD Lace",
    subtitle: "Encaje precortado sin pegamento, nudos invisibles y movimiento 100% natural.",
    articleSlug: "unice-bye-bye-knots-7x5-hd-lace-analisis",
    fallbackImage: "/images/articles/unice-bye-bye-knots-7x5-hd-lace-analisis.webp",
    queryES: "UNice peluca cabello humano HD lace glueless",
    queryUS: "UNice Bye Bye Knots 7x5 glueless HD lace human hair wig",
  },
  {
    id: "outre-melted",
    badge: "Top Sintética HD",
    category: "Fibra Termorresistente Mate",
    name: "Outre Melted Hairline HD Lace Front",
    subtitle: "Línea frontal pre-entresacada sin brillo plástico lista para uso diario.",
    articleSlug: "outre-melted-hairline-hd-lace-analisis",
    fallbackImage: "/images/articles/outre-melted-hairline-hd-lace-analisis.webp",
    queryES: "Outre Melted Hairline peluca sintetica HD lace",
    queryUS: "Outre Melted Hairline HD lace front synthetic wig",
  },
  {
    id: "goo-goo-clip",
    badge: "Top Extensiones Remy",
    category: "Clip-In Seamless PU Invisible",
    name: "GOO GOO Extensiones Clip Seamless Remy",
    subtitle: "Bandas ultraplanas de silicona que no abultan en cabello fino ni tiran de la raíz.",
    articleSlug: "goo-goo-extensiones-clip-seamless-pu-analisis",
    fallbackImage: "/images/articles/goo-goo-extensiones-clip-seamless-pu-analisis.webp",
    queryES: "GOO GOO extensiones pelo natural clip remy",
    queryUS: "GOO GOO seamless clip in human hair extensions 7pcs",
  },
  {
    id: "ghost-bond",
    badge: "Top Fijación Capilar",
    category: "Adhesivo Base Agua · Resistente",
    name: "Ghost Bond Platinum Adhesivo Capilar",
    subtitle: "Sujeción extrema resistente a sudor y humedad para pelucas Lace Front y prótesis.",
    articleSlug: "ghost-bond-platinum-pegamento-capilar-analisis",
    fallbackImage: "/images/articles/ghost-bond-platinum-pegamento-capilar-analisis.webp",
    queryES: "Ghost Bond Platinum pegamento pelucas protesis capilar",
    queryUS: "Ghost Bond Platinum wig glue hair system adhesive",
  },
];

export default function AmazonHomeShowcase() {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [liveMap, setLiveMap] = useState<Record<string, AmazonLiveProduct | null>>({});
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});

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

  useEffect(() => {
    if (region !== "ES") return;
    let cancelled = false;
    fetchAmazonBundle({
      searchQueries: STAR_PRODUCTS.map((p) => p.queryES),
    }).then((res) => {
      if (cancelled) return;
      const next: Record<string, AmazonLiveProduct | null> = {};
      for (const prod of STAR_PRODUCTS) {
        next[prod.id] = pickBestSearchItem(res.searches[prod.queryES]);
      }
      setLiveMap(next);
    });
    return () => {
      cancelled = true;
    };
  }, [region]);

  const anyTimestamp =
    region === "ES"
      ? Object.values(liveMap).find((v) => v?.price_display && v?.fetched_at)?.fetched_at
      : undefined;
  const formattedTime = formatAmazonTimestampES(anyTimestamp);

  return (
    <section
      id="vitrina-amazon"
      className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/12 bg-[#f6eee9] py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
              Selección Estrella en Amazon · Stock y Ofertas
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Modelos top verificados.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
              Los 4 imprescindibles más recomendados de nuestro catálogo: peluca natural glueless,
              fibra sintética HD, extensiones Seamless Remy y fijación profesional resistente al
              calor.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 rounded-full border border-[#100d0c]/15 bg-white p-1 text-xs font-bold shadow-xs">
            <button
              type="button"
              onClick={() => setUserAmazonRegion("ES")}
              className={`rounded-full px-3 py-1.5 transition-colors ${
                region === "ES"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/70 hover:text-[#100d0c]"
              }`}
            >
              🇪🇸 Amazon España
            </button>
            <button
              type="button"
              onClick={() => setUserAmazonRegion("US")}
              className={`rounded-full px-3 py-1.5 transition-colors ${
                region === "US"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/70 hover:text-[#100d0c]"
              }`}
            >
              🌎 USA / Latam
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STAR_PRODUCTS.map((item) => {
            const live = region === "ES" ? liveMap[item.id] : null;
            const liveImg = live?.image_large_url || live?.image_medium_url || null;
            const useLiveImg = Boolean(liveImg && !failedImgs[item.id]);
            const showPrice = Boolean(region === "ES" && live && live.price_display);
            const href =
              region === "ES" && live?.detail_page_url
                ? live.detail_page_url
                : buildAmazonAffiliateUrl(
                    { queryES: item.queryES, queryUS: item.queryUS, asinES: live?.asin },
                    region
                  );

            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/50 hover:shadow-xl"
              >
                <div>
                  <a
                    href={href}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#100d0c]/8 bg-white p-3"
                  >
                    {useLiveImg ? (
                      <img
                        src={liveImg!}
                        alt={item.name}
                        loading="lazy"
                        onError={() =>
                          setFailedImgs((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <img
                        src={item.fallbackImage}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    )}
                  </a>

                  <div className="mt-4 flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex rounded-full bg-[#c8101a]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                      {item.badge}
                    </span>
                    {showPrice && live?.in_stock && (
                      <span className="inline-flex rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                        ✓ En stock
                      </span>
                    )}
                    {region === "ES" && live?.is_out_of_stock && (
                      <span className="inline-flex rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                        Sin stock
                      </span>
                    )}
                  </div>

                  <p className="mt-2 font-mono text-[11px] font-semibold text-[#100d0c]/55">
                    {item.category}
                  </p>
                  <h3 className="mt-1 text-lg font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#100d0c]/75">
                    {item.subtitle}
                  </p>

                  {/* STRICT HYBRID MODE: Live EUR price ONLY when ES && live && price_display */}
                  {showPrice && live && (
                    <div className="mt-3 flex flex-wrap items-baseline gap-2">
                      <span className="font-mono text-xl font-black text-[#100d0c]">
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
                          <span className="rounded-full bg-emerald-700 px-2 py-0.5 font-mono text-[10px] font-black text-white">
                            -{live.savings_percentage}%
                          </span>
                        )}
                    </div>
                  )}
                </div>

                <div className="mt-5 space-y-2.5 border-t border-[#100d0c]/10 pt-4">
                  <AmazonButton
                    queryES={item.queryES}
                    queryUS={item.queryUS}
                    asinES={live?.asin}
                    liveUrl={live?.detail_page_url}
                    label="Ver en Amazon"
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black text-white transition-colors hover:bg-[#a90c15]"
                  />
                  <Link
                    href={`/${item.articleSlug}/`}
                    className="block text-center text-xs font-bold text-[#0a2a9c] hover:text-[#c8101a] hover:underline"
                  >
                    Leer análisis completo →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {formattedTime && (
          <p className="mt-6 font-mono text-[11px] text-[#100d0c]/55">
            Precios y disponibilidad de Amazon.es consultados el {formattedTime}. Sujetos a
            cambios en Amazon. Como Afiliado de Amazon, MiPeluca.top obtiene ingresos por compras
            adscritas.
          </p>
        )}
      </div>
    </section>
  );
}

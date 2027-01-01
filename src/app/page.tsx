import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";
import RavelWigScrollFilm from "@/components/home/RavelWigScrollFilm";
import RavelWigSolutionsSection from "@/components/home/RavelWigSolutionsSection";
import WigRecommender from "@/components/WigRecommender";
import AmazonHomeShowcase from "@/components/AmazonHomeShowcase";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Guía y Recomendador de Pelucas, Extensiones y Prótesis en Español`,
  description:
    "Encuentra la peluca, extensión, topper o prótesis capilar ideal según tus medidas de cabeza, forma del rostro y presupuesto. Comparativas honestas de UNice, Luvme, Outre, GOO GOO, UniWigs y Ghost Bond en Amazon.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Pelucas, Extensiones y Prótesis Capilares en Español`,
    description:
      "Recomendador interactivo por medidas craneales y forma de rostro, más análisis reales de pelucas naturales, sintéticas, extensiones y adhesivos en Amazon ES y US.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Cómo saber mi talla exacta de peluca antes de comprar en Amazon?",
    a: "Mide con cinta métrica flexible la circunferencia desde la línea frontal del cabello, pasando por detrás de las orejas hasta la nuca. Entre 51 y 53,5 cm corresponde a talla Petite; de 54 a 57 cm es talla Average/Estándar (el 90% de los modelos en Amazon); y a partir de 57,5 cm conviene buscar gorro Large o base glueless elástica.",
  },
  {
    q: "¿Qué conviene más para uso diario: cabello natural Remy o fibra sintética termorresistente?",
    a: "El cabello humano 100% Remy ofrece el movimiento más natural, permite teñir y usar calor frecuente y dura 12 a 24 meses con buen cuidado, aunque requiere peinado tras cada lavado. Las fibras sintéticas HD modernas (como Outre Melted Hairline o Haircube) resultan muy asequibles, mantienen el peinado tras lavarse en agua fría y son ideales si buscas rapidez.",
  },
  {
    q: "¿Qué es una peluca Glueless Wear & Go y por qué es tendencia?",
    a: "Son pelucas de encaje HD (habitualmente 7x5, 7x6 o 13x4) que vienen con el tul precortado, los nudos pre-decolorados y una banda elástica interior regulable que las fija con firmeza sin necesidad de pegamento líquido ni cinta, protegiendo tus baby hairs y ahorrando 30 minutos cada mañana.",
  },
  {
    q: "¿Los pegamentos capilares como Ghost Bond o Walker Tape sirven tanto para hombre como para mujer?",
    a: "Sí. Los adhesivos acrílicos base agua como Ghost Bond Platinum o Bold Hold Extreme Creme y las cintas Walker Tape Ultra Hold o No-Shine se utilizan tanto en prótesis capilares masculinas Skin/Lace como en pelucas femeninas Lace Front. Siempre recomendamos hacer una prueba de alergia de 24–48 horas detrás de la oreja y retirar con disolvente C-22.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: LEGAL_OWNER.shortName,
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Ravel-Style Pinned Scroll-Scrubbed Hair Film (700svh) + Fixed Crimson Spool Rail */}
      <RavelWigScrollFilm />

      {/* 2. Ravel-Style 2-Row Editorial Solutions + Self-Drawing Red Hair Thread */}
      <RavelWigSolutionsSection />

      {/* 3. Interactive Hair & Wig Recommender (Head Size, Face Shape, Color, Length, Material & Budget) */}
      <WigRecommender publishedSlugs={publishedSlugs} />

      {/* 3b. Live Amazon ES Showcase (Strict Hybrid Mode: 4 Star Products from MiPeluca.top Catalog) */}
      <AmazonHomeShowcase />

      {/* 4. Mandatory Visual Gallery: EXCLUSIVELY the 20 Day-1 Transactional Articles with Real WebP Photos */}
      {featuredWithPhotos.length > 0 && (
        <section
          id="analisis-visuales"
          className="relative z-10 scroll-mt-24 bg-[#ece0d8] py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Rankings y Modelos Estrella · Galería Visual
                </span>
                <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
                  Comparativas con foto real.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
                  Nuestros 20 análisis comerciales principales: rankings por categoría y pruebas
                  profundas de pelucas naturales, sintéticas, extensiones Remy, toppers, prótesis
                  masculinas, turbantes oncológicos y adhesivos líderes en Amazon.
                </p>
              </div>
              <Link href="/guias/" className="more">
                Ver catálogo completo ({published.length} activas)
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  data-reveal=""
                  className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-[#100d0c]/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/55 hover:shadow-xl"
                >
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#e0d4ce]">
                    <img
                      src={item.image!}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="inline-flex rounded-full bg-[#c8101a]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                        {item.transactionalSubtype
                          ? SUBTYPE_LABELS[item.transactionalSubtype]
                          : "Comparativa"}
                      </span>
                      <h3 className="mt-2.5 text-base font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-4 text-xs font-black text-[#0a2a9c] group-hover:text-[#c8101a]">
                      Leer análisis →
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. 8 Thematic Hair Silos / Categories */}
      <section
        id="categorias"
        className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/12 bg-white py-16 sm:py-24"
      >
        <div className="wrap">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
              Arquitectura de Silos · 8 Categorías Especializadas
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Explora por solución capilar.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
              Cada silo agrupa rankings pilares, reseñas de modelos reales de Amazon, comparativas
              cara a cara y guías técnicas de colocación, lavado y conservación.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((cluster) => (
              <Link
                key={cluster.id}
                href={`/categoria/${cluster.id}/`}
                data-reveal=""
                className="group flex flex-col justify-between rounded-[1.5rem] border border-[#100d0c]/12 bg-[#f6eee9] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a] hover:bg-white hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{cluster.icon}</span>
                    <span className="rounded-full bg-[#100d0c] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#ece0d8]">
                      {countByCluster.get(cluster.id) || 0} guías
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-black leading-tight text-[#100d0c] group-hover:text-[#c8101a]">
                    {cluster.shortName}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#100d0c]/75">
                    {cluster.description}
                  </p>
                </div>
                <p className="mt-4 text-xs font-black text-[#0a2a9c] group-hover:text-[#c8101a]">
                  Explorar categoría →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Material Comparison Table & E-E-A-T */}
      <section className="relative z-10 border-t border-[#100d0c]/12 bg-[#f6eee9] py-16 sm:py-24">
        <div className="wrap">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-[#0a2a9c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
              Guía Técnica Rápida · Materiales y Bases
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Natural vs. Sintética vs. Skin.
            </h2>
          </div>

          <div className="mt-8 overflow-x-auto rounded-[1.75rem] border border-[#100d0c]/12 bg-white shadow-sm">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#100d0c] text-[#ece0d8]">
                  <th className="px-5 py-4 font-mono text-xs uppercase">Tipo de Solución</th>
                  <th className="px-5 py-4 font-mono text-xs uppercase">Realismo</th>
                  <th className="px-5 py-4 font-mono text-xs uppercase">Calor / Tinte</th>
                  <th className="px-5 py-4 font-mono text-xs uppercase">Vida Útil</th>
                  <th className="px-5 py-4 font-mono text-xs uppercase">Sujeción Habitual</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#100d0c]/10">
                <tr className="hover:bg-[#faf5f2]">
                  <td className="px-5 py-4 font-black">Peluca Cabello Natural Remy (HD Lace)</td>
                  <td className="px-5 py-4">Máximo (tacto y movimiento propio)</td>
                  <td className="px-5 py-4">Sí, plancha, rizador y tinte</td>
                  <td className="px-5 py-4">12 – 24 meses</td>
                  <td className="px-5 py-4">Glueless elástica o melting spray</td>
                </tr>
                <tr className="hover:bg-[#faf5f2]">
                  <td className="px-5 py-4 font-black">Fibra Sintética Termorresistente HD</td>
                  <td className="px-5 py-4">Alto (acabado mate moderno)</td>
                  <td className="px-5 py-4">Calor suave ≤150°C · No teñible</td>
                  <td className="px-5 py-4">4 – 8 meses</td>
                  <td className="px-5 py-4">Peinetas internas + Wig Grip</td>
                </tr>
                <tr className="hover:bg-[#faf5f2]">
                  <td className="px-5 py-4 font-black">Topper Base de Seda / Monofilamento</td>
                  <td className="px-5 py-4">Indetectable en raya y coronilla</td>
                  <td className="px-5 py-4">Sí en 100% pelo humano Remy</td>
                  <td className="px-5 py-4">10 – 18 meses</td>
                  <td className="px-5 py-4">Clips con silicona antideslizante</td>
                </tr>
                <tr className="hover:bg-[#faf5f2]">
                  <td className="px-5 py-4 font-black">Prótesis Masculina Skin PU / Lace</td>
                  <td className="px-5 py-4">Frontal invisible (V-Loop / Bleached)</td>
                  <td className="px-5 py-4">Estilizado diario natural</td>
                  <td className="px-5 py-4">3 – 6 meses (0.03–0.08mm)</td>
                  <td className="px-5 py-4">Adhesivo Ghost Bond / Walker Tape</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. Featured Informational Guides */}
      {featuredInfos.length > 0 && (
        <section className="relative z-10 border-t border-[#100d0c]/12 bg-white py-16 sm:py-24">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#7a4a00] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Guías de Tendencia · Paso a Paso
                </span>
                <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
                  Colocación, lavado y cuidado.
                </h2>
              </div>
              <Link href="/guias/" className="more">
                Explorar todas las guías
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((info) => (
                <Link
                  key={info.slug}
                  href={`/${info.slug}/`}
                  data-reveal=""
                  className="group flex flex-col justify-between rounded-[1.5rem] border border-[#100d0c]/12 bg-[#faf5f2] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c8101a] hover:bg-white hover:shadow-md"
                >
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase text-[#0a2a9c]">
                      Guía Práctica · {info.readTime}
                    </span>
                    <h3 className="mt-2.5 text-lg font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                      {info.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#100d0c]/75">
                      {info.metaDescription}
                    </p>
                  </div>
                  <p className="mt-4 text-xs font-black text-[#100d0c] group-hover:text-[#c8101a]">
                    Leer guía completa →
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Home FAQs */}
      <section className="relative z-10 border-t border-[#100d0c]/12 bg-[#ece0d8] py-16 sm:py-24">
        <div className="wrap max-w-4xl">
          <h2 className="ravel-h text-4xl sm:text-6xl">Preguntas frecuentes.</h2>
          <div className="mt-8 space-y-3">
            {HOME_FAQS.map((f, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="group rounded-2xl border border-[#100d0c]/12 bg-white p-5 sm:p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-black text-[#100d0c] sm:text-lg">
                  <span>{f.q}</span>
                  <span className="text-2xl text-[#c8101a] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#100d0c]/80 sm:text-base">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

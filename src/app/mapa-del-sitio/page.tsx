import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Mapa del Sitio`,
  description: `Índice HTML completo de todas las categorías, herramientas y guías activas de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/mapa-del-sitio/` },
};

export default function MapaDelSitioPage() {
  const published = getPublishedArticleIndex();

  return (
    <section className="pb-20 pt-28 sm:pt-32">
      <div className="wrap space-y-10">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-11">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-xs font-bold uppercase text-white">
            Índice HTML Rastreado
          </span>
          <h1 className="mt-4 text-4xl font-black tracking-[-0.045em] text-white sm:text-5xl">
            Mapa del Sitio · {SITE_DOMAIN}
          </h1>
          <p className="mt-3 text-sm text-[#ece0d8]/75">
            Acceso directo a la portada, recomendador interactivo, páginas institucionales, las 8
            categorías capilares y las {published.length} guías actualmente activas.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6">
            <h2 className="text-xl font-black text-[#100d0c]">Páginas principales y legales</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                ["/", "Inicio — MiPeluca.top"],
                ["/recomendador/", "Recomendador Interactivo de Pelucas y Extensiones"],
                ["/guias/", "Todas las Guías y Comparativas"],
                ["/carlos-eden-lingan-borja/", "CARLOS EDEN LINGAN BORJA — Propietario"],
                ["/sobre-nosotros/", "Sobre Nosotros y Metodología Editorial"],
                ["/aviso-afiliados-amazon/", "Aviso de Afiliados de Amazon"],
                ["/politica-de-privacidad/", "Política de Privacidad"],
                ["/terminos-y-condiciones/", "Términos y Condiciones"],
                ["/aviso-legal/", "Aviso Legal y Contacto"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="font-bold text-[#0a2a9c] hover:text-[#c8101a] hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6">
            <h2 className="text-xl font-black text-[#100d0c]">Categorías / Silos Temáticos</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/categoria/${c.id}/`}
                    className="font-bold text-[#0a2a9c] hover:text-[#c8101a] hover:underline"
                  >
                    {c.icon} {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          {CLUSTERS.map((c) => {
            const items = published.filter((a) => a.cluster === c.id);
            if (items.length === 0) return null;
            return (
              <div
                key={c.id}
                className="rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#100d0c]/10 pb-3">
                  <h2 className="text-xl font-black text-[#100d0c]">
                    {c.icon} {c.name}
                  </h2>
                  <span className="font-mono text-xs font-bold text-[#c8101a]">
                    {items.length} activas
                  </span>
                </div>
                <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                  {items.map((a) => (
                    <li key={a.slug}>
                      <Link
                        href={`/${a.slug}/`}
                        className="text-[#100d0c]/85 hover:text-[#c8101a] hover:underline"
                      >
                        {a.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

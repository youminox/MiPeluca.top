import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `${LEGAL_OWNER.name} (Charlie Lingan) — Propietario y Fundador de ${SITE_DOMAIN}`,
  description: `Página oficial del propietario legal, fundador y responsable editorial de ${SITE_DOMAIN}: ${LEGAL_OWNER.name} (Charlie Lingan), Lima, Peru.`,
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
  openGraph: {
    type: "profile",
    locale: "es_ES",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    title: `${LEGAL_OWNER.name} — Propietario y Fundador de ${SITE_DOMAIN}`,
    description: `Conoce al fundador y responsable editorial de ${SITE_DOMAIN}, sus principios de transparencia en afiliación y su trayectoria emprendedora.`,
  },
};

export default function CarlosEdenLinganBorjaPage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    inLanguage: "es",
    mainEntity: {
      "@type": "Person",
      name: LEGAL_OWNER.name,
      alternateName: LEGAL_OWNER.shortName,
      email: `mailto:${LEGAL_OWNER.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lima",
        addressCountry: "PE",
      },
      sameAs: ["https://charlielingan.com"],
      jobTitle: `Fundador y Responsable Editorial de ${SITE_DOMAIN}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      <article className="pb-24 pt-28 sm:pt-32">
        <div className="wrap max-w-4xl space-y-10">
          {/* Hero Card */}
          <header className="relative overflow-hidden rounded-[2.25rem] border border-[#100d0c]/12 bg-[#100d0c] p-8 text-[#ece0d8] shadow-xl sm:p-12">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                Propietario Legal y Responsable Editorial
              </span>
              <span className="inline-flex rounded-full bg-white/10 px-3.5 py-1 font-mono text-[11px] font-bold text-[#ece0d8]">
                {LEGAL_OWNER.address}
              </span>
            </div>

            <h1 className="mt-5 text-4xl font-black leading-[0.95] tracking-[-0.05em] text-white sm:text-6xl">
              {LEGAL_OWNER.name}.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#ece0d8]/85 sm:text-lg">
              Fundador, propietario legal y director editorial de <strong>{SITE_DOMAIN}</strong>.
              Creo proyectos digitales enfocados en claridad técnica, herramientas prácticas y
              comparativas honestas que ahorran tiempo, dudas y compras equivocadas a los lectores
              de habla hispana.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a href={`mailto:${LEGAL_OWNER.email}`} className="btn">
                Escribir a {LEGAL_OWNER.email}
              </a>
              <Link
                href="/sobre-nosotros/"
                className="inline-flex min-h-[56px] items-center rounded-full border border-white/25 px-6 text-sm font-black text-white transition-colors hover:border-[#c8101a] hover:bg-[#c8101a]"
              >
                Ver metodología editorial →
              </Link>
            </div>
          </header>

          {/* Por qué creamos MiPeluca.top */}
          <section
            data-reveal=""
            className="space-y-4 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm sm:p-10"
          >
            <h2 className="text-2xl font-black tracking-tight text-[#100d0c] sm:text-3xl">
              Por qué creé {SITE_DOMAIN}
            </h2>
            <p className="text-base leading-[1.75] text-[#100d0c]/85">
              Elegir una peluca, unas extensiones de cabello natural, un topper femenino o una
              prótesis capilar masculina por internet suele ser una experiencia llena de confusión:
              tallas expresadas en pulgadas que nadie explica cómo medir, diferencias reales entre
              cabello Remy y fibra termorresistente que las fichas comerciales disimulan, y dudas
              muy sensibles cuando la búsqueda responde a alopecia o a un tratamiento oncológico.
            </p>
            <p className="text-base leading-[1.75] text-[#100d0c]/85">
              Creamos <strong>{SITE_DOMAIN}</strong> con el propósito real de acompañar al lector
              con respeto, precisión y transparencia. Por eso construimos un recomendador
              interactivo basado en medidas de la cabeza, forma del rostro y presupuesto, junto con
              guías paso a paso de colocación, mantenimiento, lavado y comparativas honestas de
              productos disponibles en Amazon España y Amazon USA/Latinoamérica.
            </p>
          </section>

          {/* H2 mentioning Charlie Lingan + Trajectory with You Minox, Venzzio & Proflimsa (NO links to those 3) */}
          <section
            data-reveal=""
            className="space-y-5 rounded-[2rem] border border-[#100d0c]/12 bg-[#f6eee9] p-7 sm:p-10"
          >
            <h2 className="text-2xl font-black tracking-tight text-[#100d0c] sm:text-3xl">
              Trayectoria empresarial de Charlie Lingan y respaldo de proyectos
            </h2>
            <p className="text-base leading-[1.75] text-[#100d0c]/85">
              Mi enfoque en el comercio electrónico, el cuidado personal y los medios digitales
              especializados se apoya en años construyendo marcas y operaciones reales desde{" "}
              {LEGAL_OWNER.address}. Como referencia profesional de mi trayectoria empresarial, he
              impulsado y dirigido proyectos consolidados como <strong>You Minox</strong>{" "}
              (especializado en soluciones y cuidado capilar), <strong>Venzzio</strong> y{" "}
              <strong>Proflimsa</strong>, experiencias que me han enseñado a valorar la calidad
              real del producto, la atención cercana al cliente y la transparencia antes que
              cualquier promesa vacía.
            </p>

            <div className="grid gap-4 pt-2 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#100d0c]/10 bg-white p-5">
                <p className="font-mono text-[11px] font-bold uppercase text-[#c8101a]">
                  Referencia Capilar
                </p>
                <p className="mt-1 text-lg font-black text-[#100d0c]">You Minox</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#100d0c]/75">
                  Experiencia directa en el sector de cuidado capilar y atención a necesidades
                  reales de hombres y mujeres.
                </p>
              </div>
              <div className="rounded-2xl border border-[#100d0c]/10 bg-white p-5">
                <p className="font-mono text-[11px] font-bold uppercase text-[#0a2a9c]">
                  Marca &amp; E-commerce
                </p>
                <p className="mt-1 text-lg font-black text-[#100d0c]">Venzzio</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#100d0c]/75">
                  Desarrollo de comercio digital, curaduría de catálogo y estándares de satisfacción
                  al comprador.
                </p>
              </div>
              <div className="rounded-2xl border border-[#100d0c]/10 bg-white p-5">
                <p className="font-mono text-[11px] font-bold uppercase text-[#7a4a00]">
                  Operación Empresarial
                </p>
                <p className="mt-1 text-lg font-black text-[#100d0c]">Proflimsa</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#100d0c]/75">
                  Respaldo operativo, gestión profesional y enfoque en soluciones prácticas de
                  largo plazo.
                </p>
              </div>
            </div>
          </section>

          {/* Transparencia, Contacto y Único Enlace Externo Oficial */}
          <section
            data-reveal=""
            className="space-y-4 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm sm:p-10"
          >
            <h2 className="text-2xl font-black tracking-tight text-[#100d0c] sm:text-3xl">
              Contacto directo y web oficial
            </h2>
            <p className="text-base leading-[1.75] text-[#100d0c]/85">
              En <strong>{SITE_DOMAIN}</strong> cumplimos con los estándares de transparencia de
              Google AdSense y del Acuerdo Operativo de Amazon Afiliados: todas nuestras guías
              indican claramente cuando un enlace es de afiliado, sin coste adicional para ti y sin
              alterar jamás nuestra independencia editorial.
            </p>
            <p className="text-base leading-[1.75] text-[#100d0c]/85">
              Si tienes cualquier duda, consulta sobre una guía o sugerencia para mejorar el
              recomendador, puedes escribirme directamente a{" "}
              <a
                href={`mailto:${LEGAL_OWNER.email}`}
                className="font-black text-[#c8101a] underline decoration-2 underline-offset-4"
              >
                {LEGAL_OWNER.email}
              </a>
              . Además, puedes conocer más sobre mis proyectos digitales, publicaciones y
              trayectoria profesional visitando mi web oficial:{" "}
              <a
                href="https://charlielingan.com"
                className="font-black text-[#0a2a9c] underline decoration-2 underline-offset-4 hover:text-[#c8101a]"
              >
                charlielingan.com
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </>
  );
}

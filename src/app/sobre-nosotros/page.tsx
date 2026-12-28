import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial`,
  description: `Cómo investigamos, medimos y comparamos pelucas de cabello natural, sintéticas, extensiones, toppers, prótesis masculinas y adhesivos en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <article className="pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2.25rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-12">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-xs font-bold uppercase text-white">
            Metodología Editorial E-E-A-T
          </span>
          <h1 className="mt-4 text-4xl font-black tracking-[-0.05em] text-white sm:text-6xl">
            Cómo investigamos y evaluamos cada solución capilar.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#ece0d8]/80">
            {SITE_DOMAIN} nace para acabar con las compras a ciegas en el mundo de las pelucas,
            extensiones y prótesis capilares online, aportando medidas claras, criterios técnicos
            verificables y comparativas sin exageraciones comerciales.
          </p>
        </header>

        <section className="grid gap-5 md:grid-cols-3">
          {[
            {
              title: "1. Verificación de Fibra y Base",
              body: "Diferenciamos rigurosamente cabello 100% humano Remy, cabello procesado, mezclas (blends) y fibra sintética termorresistente, así como el tipo real de gorro: HD Lace, Swiss Lace, monofilamento, base de seda o Skin PU.",
            },
            {
              title: "2. Ergonomía, Tallas y Densidad",
              body: "Contrastamos circunferencias reales (Petite, Average y Large), gramajes efectivos en extensiones (50g a 220g), densidad realista por edad y comodidad para cuero cabelludo sensible u oncológico.",
            },
            {
              title: "3. Química Segura y Mantenimiento",
              body: "Revisamos ingredientes de adhesivos, cintas, disolventes y champús para señalar compatibilidades reales, tiempos de curado de 24h y prácticas que evitan alopecia por tracción o irritación.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm"
            >
              <h2 className="text-xl font-black text-[#100d0c]">{card.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#100d0c]/80">{card.body}</p>
            </div>
          ))}
        </section>

        <section className="rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-7 sm:p-9 space-y-4">
          <h2 className="text-2xl font-black text-[#100d0c]">
            Responsabilidad editorial de {SITE_NAME}
          </h2>
          <p className="text-base leading-relaxed text-[#100d0c]/85">
            Este proyecto editorial es fundado y dirigido por{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-black text-[#c8101a] underline"
            >
              {LEGAL_OWNER.name}
            </Link>{" "}
            ({LEGAL_OWNER.address}). Todo nuestro catálogo de guías se apoya en productos reales
            disponibles en Amazon España y Amazon USA/Latinoamérica, manteniéndonos independientes
            de cualquier fabricante para señalar tanto aciertos como limitaciones de cada artículo.
          </p>
          <div className="pt-2 flex flex-wrap gap-4">
            <Link href="/recomendador/" className="btn">
              Probar Recomendador
            </Link>
            <Link href="/carlos-eden-lingan-borja/" className="more">
              Ver página oficial del propietario
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}

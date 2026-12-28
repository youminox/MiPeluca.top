import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon`,
  description: `Declaración de transparencia y participación de ${SITE_DOMAIN} en el Programa de Afiliados de Amazon España y Amazon.com.`,
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosPage() {
  return (
    <article className="pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-3xl space-y-6">
        <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-xs font-bold uppercase text-white">
          Divulgación de Afiliados
        </span>
        <h1 className="ravel-h text-4xl sm:text-6xl">Aviso de Afiliados de Amazon.</h1>

        <section className="space-y-4 rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 text-base leading-relaxed text-[#100d0c]/85 sm:p-8">
          <p className="rounded-xl bg-[#f6eee9] p-4 font-bold text-[#100d0c]">
            En calidad de Afiliado de Amazon, {SITE_DOMAIN} (propiedad de {LEGAL_OWNER.name})
            obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables.
          </p>

          <h2 className="pt-2 text-2xl font-black text-[#100d0c]">
            ¿Cómo funcionan nuestros enlaces?
          </h2>
          <p>
            Participamos en el Programa de Afiliados de Amazon EU (<strong>amazon.es</strong>,
            identificador <code>charlielingan-21</code>) y en el Programa de Afiliados de Amazon
            Services LLC (<strong>amazon.com</strong>, identificador <code>charlielingan-20</code>),
            programas de publicidad para afiliados diseñados para ofrecer a sitios editoriales un
            modo de obtener comisiones por publicidad mediante enlaces hacia Amazon.
          </p>

          <h2 className="pt-2 text-2xl font-black text-[#100d0c]">
            Cero sobrecoste e independencia editorial
          </h2>
          <p>
            Comprar a través de nuestros enlaces nunca encarece el precio final para ti. Nuestras
            comparativas, rankings y recomendaciones del selector interactivo se redactan con
            criterios técnicos objetivos (calidad de fibra o cabello Remy, tipo de encaje,
            comodidad del gorro, seguridad de adhesivos y reseñas reales), señalando siempre tanto
            los puntos fuertes como las limitaciones de cada modelo.
          </p>

          <p>
            Para cualquier consulta relacionada con nuestra política de transparencia puedes
            escribir a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}

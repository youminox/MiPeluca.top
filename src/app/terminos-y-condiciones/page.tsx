import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Términos y Condiciones`,
  description: `Términos y condiciones de uso de ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosCondicionesPage() {
  return (
    <article className="pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-3xl space-y-6">
        <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-xs font-bold uppercase text-[#ece0d8]">
          Uso del Sitio
        </span>
        <h1 className="ravel-h text-4xl sm:text-6xl">Términos y Condiciones.</h1>

        <section className="space-y-4 rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 text-base leading-relaxed text-[#100d0c]/85 sm:p-8">
          <h2 className="text-2xl font-black text-[#100d0c]">1. Aceptación y titularidad</h2>
          <p>
            El acceso y uso de <strong>{SITE_DOMAIN}</strong> implica la aceptación de estos
            términos. El sitio es operado por <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.address}
            , contacto:{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
            ).
          </p>

          <h2 className="pt-2 text-2xl font-black text-[#100d0c]">
            2. Naturaleza informativa y no médica
          </h2>
          <p>
            Todo el contenido de {SITE_DOMAIN} —incluyendo el Recomendador Interactivo Capilar,
            tablas de medidas, comparativas de pelucas oncológicas, toppers, extensiones, prótesis
            capilares y adhesivos— tiene carácter estrictamente informativo y orientativo. Ninguna
            guía sustituye el diagnóstico o recomendación de un dermatólogo, tricólogo u oncólogo.
            Ante piel irritada, alergias o tratamientos médicos, consulta siempre con tu
            especialista antes de aplicar adhesivos o productos cosméticos.
          </p>

          <h2 className="pt-2 text-2xl font-black text-[#100d0c]">
            3. Precios y disponibilidad en tiendas externas
          </h2>
          <p>
            Los rangos de precios orientativos y especificaciones reflejan el mercado de Amazon en
            el momento de redacción, pero pueden variar según existencias, promociones o el vendedor
            externo. La transacción de compra, envío, garantía y devoluciones se rigen
            exclusivamente por las condiciones de Amazon.
          </p>

          <h2 className="pt-2 text-2xl font-black text-[#100d0c]">4. Propiedad intelectual</h2>
          <p>
            Los textos, tablas editoriales, código del recomendador y recursos visuales originales
            de {SITE_DOMAIN} pertenecen a {LEGAL_OWNER.name}. Las marcas citadas pertenecen a sus
            respectivos titulares y se mencionan con fines descriptivos y comparativos.
          </p>
        </section>
      </div>
    </article>
  );
}

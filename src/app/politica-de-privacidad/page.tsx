import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Política de Privacidad`,
  description: `Política de privacidad y tratamiento de datos de ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PoliticaPrivacidadPage() {
  return (
    <article className="pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-3xl space-y-6">
        <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-xs font-bold uppercase text-[#ece0d8]">
          Transparencia Legal · Privacidad
        </span>
        <h1 className="ravel-h text-4xl sm:text-6xl">Política de Privacidad.</h1>
        <p className="text-sm text-[#100d0c]/65">Última actualización: diciembre de 2026</p>

        <section className="space-y-4 rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 text-base leading-relaxed text-[#100d0c]/85 sm:p-8">
          <h2 className="text-2xl font-black text-[#100d0c]">1. Responsable del tratamiento</h2>
          <p>
            El presente sitio web, <strong>{SITE_DOMAIN}</strong> ({SITE_URL}), es propiedad de{" "}
            <strong>{LEGAL_OWNER.name}</strong>, domiciliado en {LEGAL_OWNER.address}, con correo
            electrónico de contacto{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>

          <h2 className="pt-2 text-2xl font-black text-[#100d0c]">2. Datos que recopilamos</h2>
          <p>
            {SITE_DOMAIN} no requiere registro de cuenta para consultar guías ni utilizar el
            Recomendador Interactivo Capilar. Las preferencias de región de Amazon (España o
            USA/Latinoamérica) se almacenan únicamente de forma local en tu navegador
            (<code>localStorage</code>). Si utilizas voluntariamente el chat de asesoría capilar en
            línea, guardamos los mensajes enviados y un identificador anónimo de sesión con el
            único propósito de ofrecerte respuestas precisas y mejorar el servicio.
          </p>

          <h2 className="pt-2 text-2xl font-black text-[#100d0c]">
            3. Publicidad de Google AdSense y enlaces de Amazon
          </h2>
          <p>
            Utilizamos Google AdSense para financiar el mantenimiento gratuito del proyecto y
            enlaces de afiliado hacia Amazon España y Amazon.com. Google y terceros proveedores
            pueden emplear cookies para mostrar anuncios acordes a las visitas previas del usuario.
            Puedes gestionar o desactivar la publicidad personalizada en la configuración de
            anuncios de Google en cualquier momento.
          </p>

          <h2 className="pt-2 text-2xl font-black text-[#100d0c]">4. Derechos del usuario</h2>
          <p>
            Puedes ejercer tus derechos de acceso, rectificación, supresión u oposición respecto a
            cualquier comunicación enviada escribiendo directamente a{" "}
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

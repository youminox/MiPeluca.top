import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto`,
  description: `Datos identificativos legales y canal directo de contacto de ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <article className="pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-3xl space-y-6">
        <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-xs font-bold uppercase text-[#ece0d8]">
          Identificación Legal
        </span>
        <h1 className="ravel-h text-4xl sm:text-6xl">Aviso Legal y Contacto.</h1>

        <section className="space-y-4 rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 text-base leading-relaxed text-[#100d0c]/85 sm:p-8">
          <h2 className="text-2xl font-black text-[#100d0c]">Datos del titular</h2>
          <ul className="space-y-2 rounded-2xl bg-[#f6eee9] p-5 text-sm">
            <li>
              <strong>Titular y Propietario:</strong> {LEGAL_OWNER.name}
            </li>
            <li>
              <strong>Dominio:</strong> {SITE_DOMAIN} ({SITE_URL})
            </li>
            <li>
              <strong>Domicilio:</strong> {LEGAL_OWNER.address}
            </li>
            <li>
              <strong>Correo electrónico de contacto:</strong>{" "}
              <a
                href={`mailto:${LEGAL_OWNER.email}`}
                className="font-bold text-[#c8101a] underline"
              >
                {LEGAL_OWNER.email}
              </a>
            </li>
            <li>
              <strong>Perfil oficial del propietario:</strong>{" "}
              <Link
                href="/carlos-eden-lingan-borja/"
                className="font-bold text-[#0a2a9c] underline"
              >
                Conoce a {LEGAL_OWNER.name}
              </Link>
            </li>
          </ul>

          <h2 className="pt-2 text-2xl font-black text-[#100d0c]">Contacto editorial y correcciones</h2>
          <p>
            Si detectas algún dato técnico desactualizado, deseas sugerir una comparativa de una
            marca concreta o tienes dudas sobre tallas, encajes o productos analizados en{" "}
            {SITE_DOMAIN}, escríbenos directamente a{" "}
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

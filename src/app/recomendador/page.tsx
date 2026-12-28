import type { Metadata } from "next";
import WigRecommender from "@/components/WigRecommender";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Recomendador Interactivo de Pelucas y Extensiones por Medidas y Rostro`,
  description:
    "Calcula tu talla de gorro (Petite, Estándar o Large), corte ideal según forma de rostro, densidad y mejores modelos de pelucas, toppers, prótesis o extensiones en Amazon.",
  alternates: { canonical: `${SITE_URL}/recomendador/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/recomendador/`,
    title: `Recomendador Capilar Interactivo | ${SITE_DOMAIN}`,
    description:
      "Elige tu peluca, topper, prótesis masculina o extensiones con precisión milimétrica según medidas de cabeza, visagismo, material y presupuesto.",
  },
};

export default function RecomendadorPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);
  return (
    <div className="pt-14">
      <WigRecommender publishedSlugs={publishedSlugs} />
    </div>
  );
}

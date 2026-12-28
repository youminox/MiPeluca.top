import type { Metadata } from "next";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Todas las Guías y Comparativas de Pelucas y Extensiones`,
  description: `Explora el catálogo completo activo de ${SITE_DOMAIN}: comparativas reales de pelucas naturales, sintéticas, extensiones, toppers, prótesis masculinas y guías de cuidado.`,
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default function GuiasPage() {
  const articles = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      title="Guías y Comparativas Capilares"
      badge="Catálogo Activo · Amazon ES y US"
      description="Todas las reseñas de productos reales, rankings por categoría, comparativas cara a cara y tutoriales de colocación, medidas y lavado actualmente publicados."
      articles={articles}
      currentPage={1}
      basePath="/guias"
    />
  );
}

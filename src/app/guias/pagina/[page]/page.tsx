import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const p = Number.parseInt(page, 10);
  if (!Number.isFinite(p) || p < 1) return {};
  return {
    title: `Guías y Comparativas Capilares — Página ${p}`,
    description: `Archivo paginado de análisis de pelucas, extensiones, toppers y prótesis capilares (Página ${p}).`,
    alternates: { canonical: `${SITE_URL}/guias/pagina/${p}/` },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const p = Number.parseInt(page, 10);
  if (!Number.isFinite(p) || p < 1) notFound();

  const articles = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      title="Guías y Comparativas Capilares"
      badge="Catálogo Activo · Amazon ES y US"
      description="Archivo completo de análisis de modelos reales, rankings y guías prácticas de colocación y mantenimiento."
      articles={articles}
      currentPage={p}
      basePath="/guias"
    />
  );
}

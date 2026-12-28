import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { getClusterById, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster: id, page } = await params;
  const meta = getClusterById(id);
  const p = Number.parseInt(page, 10);
  if (!meta || !Number.isFinite(p) || p < 1) return {};
  return {
    title: `${meta.seoTitle} — Página ${p}`,
    description: meta.seoDescription,
    alternates: { canonical: `${SITE_URL}/categoria/${meta.id}/pagina/${p}/` },
    robots: { index: true, follow: true },
  };
}

export default async function ClusterPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster: id, page } = await params;
  const meta = getClusterById(id);
  const p = Number.parseInt(page, 10);
  if (!meta || !Number.isFinite(p) || p < 1) notFound();
  const articles = getPublishedArticlesByCluster(meta.id);

  return (
    <ClusterHubView
      title={meta.name}
      badge={`${meta.icon} ${meta.badge}`}
      description={meta.description}
      articles={articles}
      currentPage={p}
      basePath={`/categoria/${meta.id}`}
    />
  );
}

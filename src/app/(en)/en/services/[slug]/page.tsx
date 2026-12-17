import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage from "@/components/service-page";
import { services } from "@/lib/data";
import { serviceMeta } from "@/lib/meta";
import { t } from "@/lib/types";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return serviceMeta("en", slug, t(service.title, "en"), t(service.short, "en"));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!services.some((s) => s.slug === slug)) notFound();
  return <ServicePage lang="en" slug={slug} />;
}

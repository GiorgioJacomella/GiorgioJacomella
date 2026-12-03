import { notFound } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";
import { ogImage, ogSize } from "@/lib/og";
import { projects, site } from "@/lib/site";

export const alt = site.name;
export const size = ogSize;
export const contentType = "image/png";
export const dynamic = "force-static";

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map(({ slug }) => ({ lang, slug })));
}

export default async function Image({ params }: { params: Promise<{ lang: Locale; slug: string }> }) {
  const { lang, slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return ogImage({ title: project.title[lang], text: project.summary[lang], image: project.image });
}

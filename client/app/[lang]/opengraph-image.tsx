import { locales } from "@/i18n/config";
import de from "@/i18n/de.json";
import en from "@/i18n/en.json";
import { ogImage, ogSize } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = site.name;
export const size = ogSize;
export const contentType = "image/png";
// Static export only writes route handlers that opt in.
export const dynamic = "force-static";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Home, and the fallback for pages without their own preview.
// root-params isn't available in metadata image handlers, so read the param directly.
export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return ogImage({ title: site.name, text: (lang === "de" ? de : en).meta.description });
}

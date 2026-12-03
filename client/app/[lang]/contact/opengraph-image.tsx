import { locales } from "@/i18n/config";
import de from "@/i18n/de.json";
import en from "@/i18n/en.json";
import { ogImage, ogSize } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = site.name;
export const size = ogSize;
export const contentType = "image/png";
export const dynamic = "force-static";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = (lang === "de" ? de : en).contact;
  return ogImage({ title: dict.title, text: dict.description });
}

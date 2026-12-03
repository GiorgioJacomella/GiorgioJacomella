import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import NotFound from "../not-found";

// Exported as /en/404.html and /de/404.html, which Cloudflare serves with status 404 for unknown URLs.
// Rendered as a normal page: calling notFound() here exports HTML that stays blank until JavaScript runs.
export function generateStaticParams() {
  return [{ rest: ["404"] }];
}

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.notFound.title, robots: { index: false } };
}

export default function CatchAll() {
  return <NotFound />;
}

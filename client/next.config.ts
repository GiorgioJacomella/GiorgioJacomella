import { readFileSync } from "node:fs";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...(process.env.NODE_ENV === "development"
    ? {
        // next dev has no Cloudflare in front of it, so it applies public/_redirects itself and needs its own 404 for URLs without a language.
        // No output: "export" here: it makes dev answer unknown URLs with an error instead of the 404 page.
        redirects: async () =>
          [...readFileSync("public/_redirects", "utf8").matchAll(/^(\/\S*)\s+(\S+)/gm)].map(([, source, destination]) => ({
            source: source.replace("*", ":rest*"),
            destination,
            permanent: false,
          })),
        rewrites: async () => [{ source: "/:path((?!en(?:/|$)|de(?:/|$)|_next/).+)", destination: "/en/404" }],
      }
    : {
        // Plain HTML in out/, served by Cloudflare static assets (wrangler.jsonc). The build fails if a page
        // can't be static. No cacheComponents: it forbids the force-static config export needs on robots/sitemap.
        output: "export",
      }),
  // No image optimizer on static hosting: files in public/ are served as they are.
  images: { unoptimized: true },
  experimental: {
    agentUpgrade: "security",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

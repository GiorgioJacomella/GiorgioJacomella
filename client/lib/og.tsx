import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { site } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };

// Social preview card, rendered at build time. `image` is a path under public/, darkened like the project page header.
export async function ogImage({ title, text, image }: { title: string; text: string; image?: string }) {
  // Always PNG: Satori renders WebP blank.
  const png = image && (await sharp(join(process.cwd(), "public", image)).resize(ogSize).png().toBuffer());
  const background = png && `data:image/png;base64,${png.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: background ? "#0f172a" : "white" }}>
        {/* Satori renders plain <img> only. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {background && <img src={background} alt="" {...ogSize} style={{ position: "absolute", top: 0, left: 0, objectFit: "cover" }} />}
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 96px",
            borderBottom: "24px solid #1d4ed8",
            background: background ? "rgba(2, 6, 23, 0.88)" : "white",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", fontSize: 32, color: background ? "#e2e8f0" : "#64748b" }}>
            <svg width="72" height="72" viewBox="0 0 48 48" style={{ marginRight: 24 }}>
              <circle cx="16" cy="16" r="16" fill="#1d4ed8" />
              <circle cx="40" cy="40" r="8" fill="#1d4ed8" />
            </svg>
            {title === site.name ? "" : site.name}
          </div>
          <div style={{ marginTop: 40, fontSize: 64, lineHeight: 1.1, color: background ? "white" : "#334155" }}>{title}</div>
          <div style={{ marginTop: 24, fontSize: 34, lineHeight: 1.4, color: background ? "#e2e8f0" : "#64748b" }}>{text}</div>
        </div>
      </div>
    ),
    ogSize,
  );
}

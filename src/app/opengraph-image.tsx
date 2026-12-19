import { ImageResponse } from "next/og";
import { loadOgFonts, OG_SIZE } from "@/lib/og-fonts";
import { siteConfig } from "@/lib/site";

export const runtime = "nodejs";
export const alt = siteConfig.description;
export const size = OG_SIZE;
export const contentType = "image/png";

/**
 * Обложка для главной страницы.
 *
 * Файл с таким именем Next.js подхватывает автоматически и подставляет
 * в метатеги og:image — вручную прописывать путь не нужно.
 */
export default async function OpengraphImage() {
  const fonts = await loadOgFonts();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0c1314",
          color: "#edf0e7",
          padding: 72,
          fontFamily: "Inter",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            fontSize: 26,
            color: "#86a4ff",
          }}
        >
          <span>{siteConfig.name}</span>
          <span>{siteConfig.role}</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 92,
            fontWeight: 700,
            lineHeight: 1.02,
            letterSpacing: "-2px",
          }}
        >
          <span>From first sketch</span>
          <span>to shipped.</span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            fontSize: 24,
            color: "#9baba4",
          }}
        >
          <span>{siteConfig.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
          <span>Interface, server, data, delivery</span>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}

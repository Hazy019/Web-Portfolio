/**
 * Next.js App Router built-in OG image generator.
 * Served automatically at: /opengraph-image.png
 * Size: 1200×630px (standard Open Graph / Twitter card dimensions)
 *
 * This replaces the need for a static og-image.png in /public.
 * Next.js will also auto-inject the og:image and twitter:image meta tags
 * pointing to this route when using the Next.js Metadata API.
 *
 * Reference: https://nextjs.org/docs/app/api-reference/file-conventions/opengraph-image
 */
import { ImageResponse } from "next/og";
import { SITE_HOST } from "@/lib/site";

export const runtime = "edge";

export const alt =
  "Kyrell Santillan (Hazy019) — Software Engineer & Systems Architect · Portfolio";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          background: "#07090e",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          position: "relative",
          fontFamily: "sans-serif",
          overflow: "hidden",
        }}
      >
        {/* Grid overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(140,255,46,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(140,255,46,0.04) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            display: "flex",
          }}
        />

        {/* Accent glow */}
        <div
          style={{
            position: "absolute",
            top: "-120px",
            right: "-80px",
            width: "500px",
            height: "500px",
            background:
              "radial-gradient(circle, rgba(140,255,46,0.12) 0%, transparent 70%)",
            display: "flex",
          }}
        />

        {/* Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "64px 80px",
            gap: "0px",
            position: "relative",
            zIndex: 10,
          }}
        >
          {/* Tag */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "28px",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#8cff2e",
                display: "flex",
              }}
            />
            <span
              style={{
                color: "#8cff2e",
                fontSize: "14px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                fontWeight: 600,
              }}
            >
              HAZY · Portfolio
            </span>
          </div>

          {/* Name */}
          <div
            style={{
              fontSize: "72px",
              fontWeight: 800,
              color: "#ffffff",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              display: "flex",
            }}
          >
            Kyrell Santillan
          </div>

          {/* Title */}
          <div
            style={{
              fontSize: "28px",
              fontWeight: 400,
              color: "#8cff2e",
              marginTop: "16px",
              letterSpacing: "0.01em",
              display: "flex",
            }}
          >
            Software Engineer &amp; Systems Architect
          </div>

          {/* Location + URL row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "32px",
              marginTop: "32px",
            }}
          >
            <span style={{ color: "#64748b", fontSize: "16px", display: "flex" }}>
              📍 Bacolod City, Philippines
            </span>
            <span
              style={{
                width: "4px",
                height: "4px",
                borderRadius: "50%",
                background: "#334155",
                display: "flex",
              }}
            />
            <span
              style={{
                color: "#475569",
                fontSize: "16px",
                fontFamily: "monospace",
                display: "flex",
              }}
            >
              {SITE_HOST}
            </span>
          </div>

          {/* Tech stack pills */}
          <div
            style={{
              display: "flex",
              gap: "10px",
              marginTop: "40px",
              flexWrap: "wrap",
            }}
          >
            {[
              "Next.js",
              "TypeScript",
              "Python",
              "FastAPI",
              "AWS Lambda",
              "PostgreSQL",
            ].map((tech) => (
              <div
                key={tech}
                style={{
                  padding: "6px 16px",
                  border: "1px solid rgba(140,255,46,0.2)",
                  borderRadius: "100px",
                  color: "#94a3b8",
                  fontSize: "13px",
                  letterSpacing: "0.05em",
                  background: "rgba(140,255,46,0.04)",
                  display: "flex",
                }}
              >
                {tech}
              </div>
            ))}
          </div>
        </div>

        {/* Coordinate corner labels */}
        <div
          style={{
            position: "absolute",
            bottom: "24px",
            right: "32px",
            color: "#1e293b",
            fontSize: "11px",
            fontFamily: "monospace",
            letterSpacing: "0.1em",
            display: "flex",
          }}
        >
          [1200 × 630]
        </div>
      </div>
    ),
    { ...size }
  );
}

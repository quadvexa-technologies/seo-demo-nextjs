import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0c2a22",
          color: "#ffffff",
          padding: 80,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 38, fontWeight: 700 }}>
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 16,
              background: "#c8f051",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#0c2a22",
              fontSize: 32,
              fontWeight: 800,
            }}
          >
            FP
          </div>
          <span>FlowPilot Workspace</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 600, letterSpacing: -1.5, lineHeight: 1.08, maxWidth: 1020 }}>
            Structured SaaS Workflows, Bilingual EN &amp; HI
          </div>
          <div style={{ fontSize: 28, marginTop: 28, color: "#c8f051" }}>
            Fictional B2B SaaS Demonstration · Quadvexa Next.js SEO, GEO &amp; AEO Proof
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}

import { NextResponse } from "next/server";
import { isProtectedDemoMode } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json(
    {
      ok: true,
      brand: "FlowPilot Workspace (Quadvexa Technical Demo)",
      nextVersion: "16.5.1",
      demoMode: isProtectedDemoMode() ? "protected" : "indexability-audit",
      timestampUtc: new Date().toISOString(),
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store, max-age=0",
        "X-Robots-Tag": "noindex, nofollow",
      },
    }
  );
}

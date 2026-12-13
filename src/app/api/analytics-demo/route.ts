import { NextRequest, NextResponse } from "next/server";
import { getAnalyticsDemoSnapshot, recordAnalyticsDemoEvent, resetVolatileDemoStores } from "@/lib/demoStore";

export const dynamic = "force-dynamic";

const PII_KEYS = ["email", "token", "phone", "password", "auth", "name"];

export function GET() {
  return NextResponse.json(
    { ok: true, snapshot: getAnalyticsDemoSnapshot() },
    { status: 200, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } }
  );
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } }
    );
  }

  if (body.action === "reset") {
    resetVolatileDemoStores();
    return NextResponse.json(
      { ok: true, reset: true },
      { status: 200, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } }
    );
  }

  const event = body.event;
  if (event !== "page_view" && event !== "generate_lead") {
    return NextResponse.json(
      { ok: false, error: "Unsupported analytics event type." },
      { status: 400, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } }
    );
  }

  const pathStr = typeof body.path === "string" ? body.path : "";
  for (const key of PII_KEYS) {
    if (key in body || new RegExp(`[?&]${key}=`, "i").test(pathStr)) {
      return NextResponse.json(
        { ok: false, error: `Rejected PII key (${key}) in analytics payload.` },
        { status: 400, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } }
      );
    }
  }

  const snapshot = recordAnalyticsDemoEvent(event);
  return NextResponse.json(
    { ok: true, snapshot },
    { status: 200, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } }
  );
}

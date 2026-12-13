import { NextRequest, NextResponse } from "next/server";
import { listDemoEnquirySummaries, recordDemoEnquiry } from "@/lib/demoStore";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function GET() {
  const records = listDemoEnquirySummaries();
  return NextResponse.json(
    { ok: true, count: records.length, records },
    { status: 200, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } }
  );
}

export async function POST(req: NextRequest) {
  const simulateError = req.headers.get("x-demo-simulate-error");
  if (simulateError === "502") {
    return NextResponse.json(
      {
        ok: false,
        code: "SIMULATED_GATEWAY_ERROR",
        error: "Controlled demo fault injection (HTTP 502): enquiry not stored and zero lead analytics emitted.",
      },
      { status: 502, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const teamSize = typeof body.teamSize === "string" ? body.teamSize.trim() : "";
  const workflowNeed = typeof body.workflowNeed === "string" ? body.workflowNeed.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const consentAccepted = body.consentAccepted === true;
  const idempotencyKey =
    typeof body.idempotencyKey === "string" && body.idempotencyKey.trim().length >= 8
      ? body.idempotencyKey.trim().slice(0, 80)
      : `auto-${Date.now()}`;
  const locale = body.locale === "hi" ? "hi" : "en";

  if (name.length < 2 || !EMAIL_RE.test(email) || message.length < 10 || !consentAccepted) {
    return NextResponse.json(
      {
        ok: false,
        error: "Validation failed: valid name, work email, 10+ char details, and explicit consent are required.",
      },
      { status: 400, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } }
    );
  }

  // Note: email & name are intentionally discarded after server validation — zero PII persisted.
  const result = recordDemoEnquiry({
    idempotencyKey,
    locale,
    teamSize: teamSize || "10-50",
    workflowNeed: workflowNeed || "onboarding-gates",
    messageLength: message.length,
  });

  return NextResponse.json(
    {
      ok: true,
      mode: "local-demo-stub",
      duplicatePrevented: result.duplicatePrevented,
      referenceId: result.record.referenceId,
      receivedAtUtc: result.record.receivedAtUtc,
    },
    { status: 200, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } }
  );
}

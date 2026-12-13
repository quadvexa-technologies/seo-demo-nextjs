import { NextRequest, NextResponse } from "next/server";
import { isProtectedDemoMode, LOCALIZED_ROUTES } from "@/lib/siteConfig";

const LEGACY_PERMANENT_REDIRECTS: Record<string, string> = {
  "/blog": "/en/resources/",
  "/blog/": "/en/resources/",
  "/blog/runway-in-plain-english": "/en/resources/recurring-work/",
  "/blog/runway-in-plain-english/": "/en/resources/recurring-work/",
  "/blog/why-spreadsheet-forecasts-break": "/en/resources/task-vs-workflow/",
  "/blog/why-spreadsheet-forecasts-break/": "/en/resources/task-vs-workflow/",
  "/pricing-old": "/en/pricing/",
  "/pricing-old/": "/en/pricing/",
};

const CANONICAL_NO_SLASH = new Set<string>();
for (const r of LOCALIZED_ROUTES) {
  CANONICAL_NO_SLASH.add(r.enPath.replace(/\/$/, ""));
  if (r.hiPath) CANONICAL_NO_SLASH.add(r.hiPath.replace(/\/$/, ""));
}

function applyCommonHeaders(response: NextResponse, pathname: string) {
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  if (isProtectedDemoMode() || pathname.startsWith("/api/")) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
}

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const legacyTarget = LEGACY_PERMANENT_REDIRECTS[pathname];
  if (legacyTarget) {
    const dest = new URL(legacyTarget, request.nextUrl.origin);
    const res = NextResponse.redirect(dest, 301);
    applyCommonHeaders(res, pathname);
    return res;
  }

  if (pathname !== "/" && !pathname.endsWith("/") && CANONICAL_NO_SLASH.has(pathname)) {
    const dest = new URL(`${pathname}/${request.nextUrl.search}`, request.nextUrl.origin);
    const res = NextResponse.redirect(dest, 301);
    applyCommonHeaders(res, pathname);
    return res;
  }

  const response = NextResponse.next();
  applyCommonHeaders(response, pathname);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};

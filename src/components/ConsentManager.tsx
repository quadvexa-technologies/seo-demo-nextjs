"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export type ConsentValue = "unset" | "granted" | "denied";

const STORAGE_KEY = "fp_consent_v1";
const COOKIE_NAME = "fp_demo_analytics";
const PII_QUERY_KEYS = ["email", "token", "phone", "auth", "password", "name"];

export function scrubPiiQueryParams(): void {
  if (typeof window === "undefined") return;
  try {
    const url = new URL(window.location.href);
    let dirty = false;
    for (const key of PII_QUERY_KEYS) {
      if (url.searchParams.has(key)) {
        url.searchParams.delete(key);
        dirty = true;
      }
    }
    if (dirty) {
      const searchStr = url.searchParams.toString();
      const nextUrl = `${url.pathname}${searchStr ? `?${searchStr}` : ""}${url.hash}`;
      window.history.replaceState(null, "", nextUrl);
    }
  } catch {
    // Non-fatal in malformed environment
  }
}

export function readConsentState(): ConsentValue {
  if (typeof window === "undefined") return "unset";
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return "unset";
    const parsed = JSON.parse(raw) as { status?: ConsentValue };
    return parsed.status === "granted" || parsed.status === "denied" ? parsed.status : "unset";
  } catch {
    return "unset";
  }
}

function writeConsentCookie(granted: boolean): void {
  if (typeof document === "undefined") return;
  if (granted) {
    document.cookie = `${COOKIE_NAME}=1; Path=/; Max-Age=2592000; SameSite=Lax`;
  } else {
    document.cookie = `${COOKIE_NAME}=; Path=/; Max-Age=0; SameSite=Lax`;
  }
}

export function setConsentPreference(status: "granted" | "denied"): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ status, updatedAt: new Date().toISOString() })
  );
  writeConsentCookie(status === "granted");
  window.dispatchEvent(new CustomEvent("fp-consent-changed", { detail: status }));
}

export async function emitAnalyticsEventIfGranted(
  event: "page_view" | "generate_lead",
  locale: "en" | "hi"
): Promise<boolean> {
  if (typeof window === "undefined") return false;
  if (readConsentState() !== "granted") return false;
  scrubPiiQueryParams();
  try {
    const cleanPath = window.location.pathname;
    const res = await fetch("/api/analytics-demo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event, path: cleanPath, locale }),
      keepalive: true,
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function ConsentBanner({
  locale,
  copy,
  privacyHref,
}: {
  locale: "en" | "hi";
  copy: { title: string; body: string; accept: string; decline: string; manageLink: string };
  privacyHref: string;
}) {
  const pathname = usePathname();
  const [status, setStatus] = useState<ConsentValue>("unset");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    scrubPiiQueryParams();
    const initial = readConsentState();
    setStatus(initial);
    setHydrated(true);

    if (initial === "granted") {
      writeConsentCookie(true);
      void emitAnalyticsEventIfGranted("page_view", locale);
    }

    const handleChange = () => setStatus(readConsentState());
    window.addEventListener("fp-consent-changed", handleChange);
    return () => window.removeEventListener("fp-consent-changed", handleChange);
  }, [pathname, locale]);

  if (!hydrated || status !== "unset") {
    return null;
  }

  return (
    <aside
      aria-label={copy.title}
      data-testid="consent-banner"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/98 shadow-[0_-4px_20px_rgba(12,42,34,0.08)]"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="min-w-0">
          <p className="text-xs sm:text-sm font-semibold text-ink">{copy.title}</p>
          <p className="text-xs text-slate">{copy.body}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            data-testid="consent-accept"
            onClick={() => {
              setConsentPreference("granted");
              setStatus("granted");
              void emitAnalyticsEventIfGranted("page_view", locale);
            }}
            className="rounded-full bg-forest px-4 py-2 text-xs font-semibold text-white hover:bg-forest-2 cursor-pointer transition"
          >
            {copy.accept}
          </button>
          <button
            type="button"
            data-testid="consent-decline"
            onClick={() => {
              setConsentPreference("denied");
              setStatus("denied");
            }}
            className="rounded-full border border-line bg-mint px-4 py-2 text-xs font-semibold text-ink hover:bg-[#dce9da] cursor-pointer transition"
          >
            {copy.decline}
          </button>
          <Link
            href={privacyHref}
            className="ml-1 text-xs font-medium text-[#24570d] underline underline-offset-4 hover:text-forest"
          >
            {copy.manageLink}
          </Link>
        </div>
      </div>
    </aside>
  );
}

export function ConsentSettingsPanel({
  locale,
  copy,
}: {
  locale: "en" | "hi";
  copy: {
    consentPanelTitle: string;
    consentPanelDesc: string;
    statusGranted: string;
    statusDenied: string;
    statusUnset: string;
    acceptButton: string;
    withdrawButton: string;
  };
}) {
  const [status, setStatus] = useState<ConsentValue>("unset");

  useEffect(() => {
    setStatus(readConsentState());
    const sync = () => setStatus(readConsentState());
    window.addEventListener("fp-consent-changed", sync);
    return () => window.removeEventListener("fp-consent-changed", sync);
  }, []);

  const statusText =
    status === "granted"
      ? copy.statusGranted
      : status === "denied"
        ? copy.statusDenied
        : copy.statusUnset;

  return (
    <section
      aria-labelledby="consent-settings-heading"
      className="mt-10 rounded-2xl border border-line bg-mint p-6 sm:p-8"
      data-testid="consent-settings-panel"
    >
      <h2 id="consent-settings-heading" className="font-display text-xl font-semibold text-ink">
        {copy.consentPanelTitle}
      </h2>
      <p className="mt-2 text-sm text-slate">{copy.consentPanelDesc}</p>
      <p
        data-testid="consent-status-text"
        className="mt-4 inline-block rounded-lg border border-line bg-white px-3 py-1.5 text-sm font-semibold text-ink"
      >
        {statusText}
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          data-testid="privacy-grant-btn"
          onClick={() => {
            setConsentPreference("granted");
            setStatus("granted");
            void emitAnalyticsEventIfGranted("page_view", locale);
          }}
          className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white hover:bg-forest-2 cursor-pointer transition"
        >
          {copy.acceptButton}
        </button>
        <button
          type="button"
          data-testid="privacy-withdraw-btn"
          onClick={() => {
            setConsentPreference("denied");
            setStatus("denied");
          }}
          className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:bg-cream cursor-pointer transition"
        >
          {copy.withdrawButton}
        </button>
      </div>
    </section>
  );
}

import type { Metadata } from "next";

export const SUPPORTED_LOCALES = ["en", "hi"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export function isSupportedLocale(value: string): value is Locale {
  return value === "en" || value === "hi";
}

/**
 * Safe fail-closed default: protected mode stays enabled unless explicitly overridden
 * with DEMO_MODE="indexability-audit" during controlled local SEO verification.
 */
export function isProtectedDemoMode(): boolean {
  return process.env.DEMO_MODE !== "indexability-audit";
}

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || "http://127.0.0.1:3104";
  return raw.replace(/\\/g, "/").replace(/\/+$/, "");
}

/**
 * Guarantees strictly normalized POSIX path slashes with leading and trailing slashes.
 * Zero Windows backslashes can leak into canonicals, hreflang, or sitemap entries.
 */
export function normalizeRoutePath(routePath: string): string {
  const posix = routePath.replace(/\\/g, "/").trim();
  if (!posix || posix === "/") return "/";
  const cleaned = posix.replace(/^\/+/, "").replace(/\/+$/, "");
  return `/${cleaned}/`;
}

export function canonicalUrl(routePath: string): string {
  const base = getSiteUrl();
  const normalized = normalizeRoutePath(routePath);
  return normalized === "/" ? `${base}/` : `${base}${normalized}`;
}

export interface RouteEntry {
  key: string;
  enPath: string;
  hiPath: string | null;
  lastmodEn: string;
  lastmodHi?: string;
  changefreq: "weekly" | "monthly";
  priority: number;
  rendering: "SSG" | "SSR";
}

export const FEATURE_SLUGS = [
  "workflow-automation",
  "approval-gates",
  "sla-tracking",
  "audit-trails",
] as const;
export type FeatureSlug = (typeof FEATURE_SLUGS)[number];

export const ARTICLE_SLUGS = [
  "project-management",
  "task-vs-workflow",
  "recurring-work",
] as const;
export type ArticleSlug = (typeof ARTICLE_SLUGS)[number];

export const LOCALIZED_ROUTES: RouteEntry[] = [
  {
    key: "home",
    enPath: "/en/",
    hiPath: "/hi/",
    lastmodEn: "2026-12-10",
    lastmodHi: "2026-12-10",
    changefreq: "weekly",
    priority: 0.9,
    rendering: "SSG",
  },
  {
    key: "features",
    enPath: "/en/features/",
    hiPath: "/hi/features/",
    lastmodEn: "2026-12-08",
    lastmodHi: "2026-12-08",
    changefreq: "monthly",
    priority: 0.8,
    rendering: "SSG",
  },
  {
    key: "feature-workflow-automation",
    enPath: "/en/features/workflow-automation/",
    hiPath: "/hi/features/workflow-automation/",
    lastmodEn: "2026-11-18",
    lastmodHi: "2026-11-19",
    changefreq: "monthly",
    priority: 0.7,
    rendering: "SSG",
  },
  {
    key: "feature-approval-gates",
    enPath: "/en/features/approval-gates/",
    hiPath: "/hi/features/approval-gates/",
    lastmodEn: "2026-11-22",
    lastmodHi: "2026-11-23",
    changefreq: "monthly",
    priority: 0.7,
    rendering: "SSG",
  },
  {
    key: "feature-sla-tracking",
    enPath: "/en/features/sla-tracking/",
    hiPath: "/hi/features/sla-tracking/",
    lastmodEn: "2026-11-26",
    lastmodHi: "2026-11-27",
    changefreq: "monthly",
    priority: 0.7,
    rendering: "SSG",
  },
  {
    key: "feature-audit-trails",
    enPath: "/en/features/audit-trails/",
    hiPath: "/hi/features/audit-trails/",
    lastmodEn: "2026-11-30",
    lastmodHi: "2026-12-01",
    changefreq: "monthly",
    priority: 0.7,
    rendering: "SSG",
  },
  {
    key: "pricing",
    enPath: "/en/pricing/",
    hiPath: "/hi/pricing/",
    lastmodEn: "2026-12-03",
    lastmodHi: "2026-12-03",
    changefreq: "monthly",
    priority: 0.8,
    rendering: "SSG",
  },
  {
    key: "templates",
    enPath: "/en/templates/",
    hiPath: "/hi/templates/",
    lastmodEn: "2026-12-11",
    lastmodHi: "2026-12-11",
    changefreq: "weekly",
    priority: 0.8,
    rendering: "SSR",
  },
  {
    key: "resources",
    enPath: "/en/resources/",
    hiPath: "/hi/resources/",
    lastmodEn: "2026-12-05",
    lastmodHi: "2026-12-05",
    changefreq: "weekly",
    priority: 0.8,
    rendering: "SSG",
  },
  {
    key: "article-project-management",
    enPath: "/en/resources/project-management/",
    hiPath: "/hi/resources/project-management/",
    lastmodEn: "2026-10-14",
    lastmodHi: "2026-10-15",
    changefreq: "monthly",
    priority: 0.7,
    rendering: "SSG",
  },
  {
    key: "article-task-vs-workflow",
    enPath: "/en/resources/task-vs-workflow/",
    hiPath: "/hi/resources/task-vs-workflow/",
    lastmodEn: "2026-10-28",
    lastmodHi: "2026-10-29",
    changefreq: "monthly",
    priority: 0.7,
    rendering: "SSG",
  },
  {
    key: "article-recurring-work",
    enPath: "/en/resources/recurring-work/",
    hiPath: "/hi/resources/recurring-work/",
    lastmodEn: "2026-11-09",
    lastmodHi: "2026-11-10",
    changefreq: "monthly",
    priority: 0.7,
    rendering: "SSG",
  },
  {
    key: "article-audit-changelog",
    enPath: "/en/resources/audit-changelog/",
    hiPath: null, // Intentionally English-only untranslated technical spec
    lastmodEn: "2026-12-09",
    changefreq: "monthly",
    priority: 0.6,
    rendering: "SSG",
  },
  {
    key: "about",
    enPath: "/en/about/",
    hiPath: "/hi/about/",
    lastmodEn: "2026-12-02",
    lastmodHi: "2026-12-02",
    changefreq: "monthly",
    priority: 0.7,
    rendering: "SSG",
  },
  {
    key: "contact",
    enPath: "/en/contact/",
    hiPath: "/hi/contact/",
    lastmodEn: "2026-12-04",
    lastmodHi: "2026-12-04",
    changefreq: "monthly",
    priority: 0.7,
    rendering: "SSG",
  },
  {
    key: "privacy",
    enPath: "/en/privacy/",
    hiPath: "/hi/privacy/",
    lastmodEn: "2026-11-04",
    lastmodHi: "2026-11-05",
    changefreq: "monthly",
    priority: 0.5,
    rendering: "SSG",
  },
  {
    key: "terms",
    enPath: "/en/terms/",
    hiPath: "/hi/terms/",
    lastmodEn: "2026-11-01",
    lastmodHi: "2026-11-02",
    changefreq: "monthly",
    priority: 0.5,
    rendering: "SSG",
  },
];

export function buildAlternates(
  currentPath: string,
  enPath: string,
  hiPath: string | null,
  xDefaultPath?: string
): Metadata["alternates"] {
  const languages: Record<string, string> = {
    en: canonicalUrl(enPath),
    "x-default": canonicalUrl(xDefaultPath || enPath),
  };
  if (hiPath) {
    languages.hi = canonicalUrl(hiPath);
  }
  return {
    canonical: canonicalUrl(currentPath),
    languages,
  };
}

export function buildLocalizedMeta({
  locale,
  title,
  description,
  enPath,
  hiPath,
}: {
  locale: Locale;
  title: string;
  description: string;
  enPath: string;
  hiPath: string | null;
}): Metadata {
  const currentPath = locale === "hi" && hiPath ? hiPath : enPath;
  const prot = isProtectedDemoMode();
  return {
    title,
    description,
    alternates: buildAlternates(currentPath, enPath, hiPath),
    robots: prot ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonicalUrl(currentPath),
      siteName: "FlowPilot Workspace (Quadvexa Demo)",
      locale: locale === "hi" ? "hi_IN" : "en_US",
      type: "website",
      images: [{ url: canonicalUrl("/og.png/").replace(/\/$/, ""), width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [canonicalUrl("/og.png/").replace(/\/$/, "")],
    },
  };
}

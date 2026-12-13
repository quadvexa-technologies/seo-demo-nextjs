import type { MetadataRoute } from "next";
import { canonicalUrl, LOCALIZED_ROUTES } from "@/lib/siteConfig";
import { readLiveWorkspaceCatalog } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  let templateUpdated = "2026-12-11";
  try {
    const snap = readLiveWorkspaceCatalog();
    templateUpdated = snap.updatedAt.slice(0, 10);
  } catch {
    templateUpdated = "2026-12-11";
  }

  const entries: MetadataRoute.Sitemap = [
    {
      url: canonicalUrl("/"),
      lastModified: "2026-12-11",
      changeFrequency: "weekly",
      priority: 1.0,
      alternates: {
        languages: {
          en: canonicalUrl("/en/"),
          hi: canonicalUrl("/hi/"),
          "x-default": canonicalUrl("/"),
        },
      },
    },
  ];

  for (const r of LOCALIZED_ROUTES) {
    const enLastMod = r.key === "templates" ? templateUpdated : r.lastmodEn;
    const languages: Record<string, string> = {
      en: canonicalUrl(r.enPath),
      "x-default": canonicalUrl(r.enPath),
    };
    if (r.hiPath) {
      languages.hi = canonicalUrl(r.hiPath);
    }

    entries.push({
      url: canonicalUrl(r.enPath),
      lastModified: enLastMod,
      changeFrequency: r.changefreq,
      priority: r.priority,
      alternates: { languages },
    });

    if (r.hiPath) {
      entries.push({
        url: canonicalUrl(r.hiPath),
        lastModified: r.key === "templates" ? templateUpdated : r.lastmodHi || r.lastmodEn,
        changeFrequency: r.changefreq,
        priority: r.priority,
        alternates: { languages },
      });
    }
  }

  return entries;
}

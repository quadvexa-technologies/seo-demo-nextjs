import type { MetadataRoute } from "next";
import { getSiteUrl, isProtectedDemoMode } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  const base = getSiteUrl();

  if (isProtectedDemoMode()) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
      sitemap: `${base}/sitemap.xml`,
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/_next/static/"],
        disallow: ["/api/"],
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "Claude-SearchBot",
          "Claude-User",
          "Applebot",
        ],
        allow: ["/", "/_next/static/"],
        disallow: ["/api/"],
      },
      {
        userAgent: ["GPTBot", "Google-Extended", "CCBot", "Bytespider", "anthropic-ai"],
        disallow: "/",
      },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}

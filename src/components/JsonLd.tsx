import { canonicalUrl, getSiteUrl } from "@/lib/siteConfig";

interface JsonLdProps {
  id: string;
  data: Record<string, unknown>;
}

export function JsonLd({ id, data }: JsonLdProps) {
  const safeJson = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  );
}

export function buildBaseOrgAndWebsiteNodes(locale: "en" | "hi") {
  const base = getSiteUrl();
  const orgId = `${base}/#organization`;
  const siteId = `${base}/#website`;
  return {
    orgId,
    siteId,
    nodes: [
      {
        "@type": "Organization",
        "@id": orgId,
        name: "FlowPilot Workspace (Quadvexa Technical Demo)",
        alternateName: "FlowPilot",
        description:
          locale === "hi"
            ? "Quadvexa द्वारा द्विभाषी Next.js SEO, GEO और AEO प्रमाणन हेतु निर्मित काल्पनिक B2B SaaS डेमो।"
            : "Fictional B2B SaaS workflow demonstration built by Quadvexa for Next.js SSR, SSG, multilingual SEO, GEO, and AEO engineering.",
        url: canonicalUrl("/"),
        logo: canonicalUrl("/og.png/").replace(/\/$/, ""),
      },
      {
        "@type": "WebSite",
        "@id": siteId,
        url: canonicalUrl(locale === "hi" ? "/hi/" : "/en/"),
        name: "FlowPilot Workspace",
        inLanguage: locale === "hi" ? "hi-IN" : "en-US",
        publisher: { "@id": orgId },
      },
    ],
  };
}

export function buildBreadcrumbNode(
  pageUrl: string,
  items: { name: string; path: string }[]
) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteChrome } from "@/components/SiteChrome";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Icon } from "@/components/Icon";
import { JsonLd, buildBaseOrgAndWebsiteNodes, buildBreadcrumbNode } from "@/components/JsonLd";
import { getDictionary } from "@/content/dictionaries";
import { buildLocalizedMeta, canonicalUrl, FEATURE_SLUGS, type FeatureSlug, isSupportedLocale } from "@/lib/siteConfig";

export function generateStaticParams() {
  return FEATURE_SLUGS.map((slug) => ({ slug }));
}

function isFeatureSlug(s: string): s is FeatureSlug {
  return (FEATURE_SLUGS as readonly string[]).includes(s);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isSupportedLocale(locale) || !isFeatureSlug(slug)) return {};
  const detail = getDictionary(locale).featureDetails[slug];
  return buildLocalizedMeta({
    locale,
    title: detail.metaTitle,
    description: detail.metaDescription,
    enPath: `/en/features/${slug}/`,
    hiPath: `/hi/features/${slug}/`,
  });
}

export default async function FeatureDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isSupportedLocale(locale) || !isFeatureSlug(slug)) notFound();
  const dict = getDictionary(locale);
  const detail = dict.featureDetails[slug];
  const prefix = `/${locale}`;
  const currentPath = `${prefix}/features/${slug}/`;
  const pageUrl = canonicalUrl(currentPath);
  const { siteId, nodes } = buildBaseOrgAndWebsiteNodes(locale);

  return (
    <SiteChrome
      dict={dict}
      enHref={`/en/features/${slug}/`}
      hiHref={`/hi/features/${slug}/`}
    >
      <JsonLd
        id={`jsonld-feature-${locale}-${slug}`}
        data={{
          "@context": "https://schema.org",
          "@graph": [
            ...nodes,
            {
              "@type": "WebPage",
              "@id": `${pageUrl}#webpage`,
              url: pageUrl,
              name: detail.metaTitle,
              description: detail.metaDescription,
              inLanguage: dict.langTag,
              isPartOf: { "@id": siteId },
              breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
            },
            buildBreadcrumbNode(pageUrl, [
              { name: dict.breadcrumbsHome, path: `${prefix}/` },
              { name: dict.nav[0].label, path: `${prefix}/features/` },
              { name: detail.eyebrow, path: currentPath },
            ]),
            {
              "@type": "FAQPage",
              mainEntity: detail.faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }}
      />

      <article className="mx-auto max-w-4xl px-4 sm:px-6 py-14 sm:py-16">
        <Breadcrumbs
          items={[
            { label: dict.breadcrumbsHome, href: `${prefix}/` },
            { label: dict.nav[0].label, href: `${prefix}/features/` },
            { label: detail.eyebrow },
          ]}
        />

        <div className="inline-flex size-11 items-center justify-center rounded-xl bg-mint text-forest">
          <Icon name={detail.icon} className="size-6" />
        </div>
        <p className="mt-4 text-xs font-bold uppercase tracking-widest text-[#24570d]">{detail.eyebrow}</p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
          {detail.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate">{detail.subtitle}</p>

        {/* AEO Direct Summary Box */}
        <section aria-labelledby="direct-summary-heading" className="mt-8 rounded-2xl border border-line bg-mint p-6">
          <h2 id="direct-summary-heading" className="font-display text-base font-bold text-forest">
            {detail.directAnswerTitle}
          </h2>
          <p className="mt-2 text-sm sm:text-base leading-relaxed text-ink">{detail.directAnswer}</p>
        </section>

        {/* Key Capabilities */}
        <section className="mt-10 grid gap-5 sm:grid-cols-3">
          {detail.capabilities.map((cap) => (
            <div key={cap.heading} className="rounded-2xl border border-line bg-white p-5">
              <h2 className="font-display text-base font-semibold text-ink">{cap.heading}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate">{cap.detail}</p>
            </div>
          ))}
        </section>

        {/* Steps */}
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold text-ink">
            {locale === "hi" ? "कार्य चरण" : "Execution stages"}
          </h2>
          <ol className="mt-4 space-y-3">
            {detail.workflowSteps.map((ws) => (
              <li key={ws.step} className="rounded-xl border border-line bg-white p-4">
                <p className="font-semibold text-ink">{ws.step}</p>
                <p className="mt-1 text-sm text-slate">{ws.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Comparison Table */}
        <section className="mt-12 overflow-x-auto">
          <h2 className="font-display text-2xl font-semibold text-ink">
            {locale === "hi" ? "तुलनात्मक विवरण" : "Manual tracking vs deterministic workflow"}
          </h2>
          <table className="mt-4 w-full border-collapse rounded-2xl border border-line bg-white text-left text-sm">
            <thead className="bg-mint text-ink">
              <tr>
                <th className="p-3.5 font-semibold border-b border-line">{locale === "hi" ? "पहलू" : "Aspect"}</th>
                <th className="p-3.5 font-semibold border-b border-line">{locale === "hi" ? "मैन्युअल प्रक्रिया" : "Legacy Manual Flow"}</th>
                <th className="p-3.5 font-semibold border-b border-line">FlowPilot</th>
              </tr>
            </thead>
            <tbody>
              {detail.comparisonRows.map((row) => (
                <tr key={row.aspect} className="border-b border-line last:border-b-0">
                  <td className="p-3.5 font-medium text-ink">{row.aspect}</td>
                  <td className="p-3.5 text-slate">{row.legacyTool}</td>
                  <td className="p-3.5 font-medium text-[#24570d]">{row.flowPilot}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* FAQ */}
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold text-ink">
            {locale === "hi" ? "अक्सर पूछे जाने वाले प्रश्न" : "Related questions"}
          </h2>
          <div className="mt-4 space-y-3">
            {detail.faq.map((f) => (
              <details key={f.q} className="rounded-2xl border border-line bg-white p-4">
                <summary className="cursor-pointer font-semibold text-ink">{f.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-slate">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link href={`${prefix}/templates/`} className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white hover:bg-forest-2 transition">
            {dict.ctaExploreSsr}
          </Link>
          <Link href={`${prefix}/contact/`} className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:bg-mint transition">
            {dict.ctaStartDemo}
          </Link>
        </div>
      </article>
    </SiteChrome>
  );
}

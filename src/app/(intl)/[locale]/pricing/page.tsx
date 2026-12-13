import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteChrome } from "@/components/SiteChrome";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PricingSection } from "@/components/PricingSection";
import { JsonLd, buildBaseOrgAndWebsiteNodes, buildBreadcrumbNode } from "@/components/JsonLd";
import { getDictionary } from "@/content/dictionaries";
import { buildLocalizedMeta, canonicalUrl, isSupportedLocale } from "@/lib/siteConfig";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) return {};
  const dict = getDictionary(locale);
  return buildLocalizedMeta({
    locale,
    title: dict.pricingPage.metaTitle,
    description: dict.pricingPage.metaDescription,
    enPath: "/en/pricing/",
    hiPath: "/hi/pricing/",
  });
}

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const prefix = `/${locale}`;
  const currentPath = `${prefix}/pricing/`;
  const pageUrl = canonicalUrl(currentPath);
  const { siteId, nodes } = buildBaseOrgAndWebsiteNodes(locale);

  return (
    <SiteChrome dict={dict} enHref="/en/pricing/" hiHref="/hi/pricing/">
      <JsonLd
        id={`jsonld-pricing-${locale}`}
        data={{
          "@context": "https://schema.org",
          "@graph": [
            ...nodes,
            {
              "@type": "WebPage",
              "@id": `${pageUrl}#webpage`,
              url: pageUrl,
              name: dict.pricingPage.metaTitle,
              description: dict.pricingPage.metaDescription,
              inLanguage: dict.langTag,
              isPartOf: { "@id": siteId },
              breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
            },
            buildBreadcrumbNode(pageUrl, [
              { name: dict.breadcrumbsHome, path: `${prefix}/` },
              { name: dict.nav[1].label, path: currentPath },
            ]),
          ],
        }}
      />

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-16">
        <Breadcrumbs
          items={[
            { label: dict.breadcrumbsHome, href: `${prefix}/` },
            { label: dict.nav[1].label },
          ]}
        />
        <p className="text-xs font-bold uppercase tracking-widest text-[#24570d]">{dict.pricingPage.eyebrow}</p>
        <h1 className="mt-2 max-w-3xl font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
          {dict.pricingPage.title}
        </h1>
        <p className="mt-3 max-w-2xl text-base text-slate">{dict.pricingPage.subtitle}</p>

        <div className="mt-6 rounded-2xl border border-[#24570d]/30 bg-mint p-4 text-sm font-medium text-ink">
          {dict.pricingPage.disclaimerBanner}
        </div>

        <div className="mt-10">
          <PricingSection
            headingLevel="h2"
            monthlyLabel={dict.pricingPage.monthlyLabel}
            yearlyLabel={dict.pricingPage.yearlyLabel}
            yearlyBadge={dict.pricingPage.yearlyBadge}
            perMonthLabel={dict.pricingPage.perMonthLabel}
            perYearLabel={dict.pricingPage.perYearLabel}
            freeLabel={dict.pricingPage.freeLabel}
            footnote={dict.pricingPage.footnote}
            tiers={dict.pricingPage.tiers}
          />
        </div>
      </section>
    </SiteChrome>
  );
}

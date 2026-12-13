import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteChrome } from "@/components/SiteChrome";
import { Icon } from "@/components/Icon";
import { PricingSection } from "@/components/PricingSection";
import {
  JsonLd,
  buildBaseOrgAndWebsiteNodes,
  buildBreadcrumbNode,
} from "@/components/JsonLd";
import { getDictionary } from "@/content/dictionaries";
import {
  buildLocalizedMeta,
  canonicalUrl,
  FEATURE_SLUGS,
  isSupportedLocale,
} from "@/lib/siteConfig";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) return {};
  const dict = getDictionary(locale);
  return buildLocalizedMeta({
    locale,
    title: dict.home.metaTitle,
    description: dict.home.metaDescription,
    enPath: "/en/",
    hiPath: "/hi/",
  });
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const prefix = `/${locale}`;
  const currentPath = `${prefix}/`;
  const pageUrl = canonicalUrl(currentPath);
  const { orgId, siteId, nodes } = buildBaseOrgAndWebsiteNodes(locale);

  return (
    <SiteChrome dict={dict} enHref="/en/" hiHref="/hi/">
      <JsonLd
        id={`jsonld-home-${locale}`}
        data={{
          "@context": "https://schema.org",
          "@graph": [
            ...nodes,
            {
              "@type": "WebPage",
              "@id": `${pageUrl}#webpage`,
              url: pageUrl,
              name: dict.home.metaTitle,
              description: dict.home.metaDescription,
              inLanguage: dict.langTag,
              isPartOf: { "@id": siteId },
              breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
            },
            {
              "@type": "SoftwareApplication",
              "@id": `${pageUrl}#software`,
              name: "FlowPilot Workspace (Technical Demo)",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              inLanguage: ["en", "hi"],
              provider: { "@id": orgId },
              description: dict.home.heroSubtitle,
            },
            buildBreadcrumbNode(pageUrl, [{ name: dict.breadcrumbsHome, path: currentPath }]),
            {
              "@type": "FAQPage",
              mainEntity: dict.home.faqs.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            },
          ],
        }}
      />

      {/* Hero Band */}
      <section className="on-dark bg-forest text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-14 pb-16 sm:pt-16 sm:pb-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="inline-block rounded-full bg-[#1d5243] px-3 py-1 text-xs font-semibold text-lime">
                {dict.home.eyebrow}
              </p>
              <h1 className="mt-4 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
                {dict.home.heroTitle}
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#d7ebe0]">
                {dict.home.heroSubtitle}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={`${prefix}/templates/`}
                  className="inline-flex items-center justify-center rounded-full bg-lime px-6 py-3 text-sm font-semibold text-forest hover:bg-lime-2 transition"
                >
                  {dict.home.heroPrimaryCta}
                </Link>
                <Link
                  href={`${prefix}/contact/`}
                  className="inline-flex items-center justify-center rounded-full border border-white/30 bg-forest-2 px-6 py-3 text-sm font-semibold text-white hover:bg-forest-3 transition"
                >
                  {dict.home.heroSecondaryCta}
                </Link>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#bdd9cc]">
                {dict.home.heroDisclaimer}
              </p>
            </div>

            <div className="lg:col-span-6">
              <img
                src="/images/flowpilot-hero.svg"
                width={840}
                height={520}
                alt={dict.home.heroDiagramAlt}
                fetchPriority="high"
                className="w-full h-auto rounded-2xl border border-[#2a6252] shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Honest Demo Proof Scope Band (zero fabricated logos) */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
          <p className="text-xs font-bold uppercase tracking-widest text-[#24570d]">
            {dict.home.transparencyEyebrow}
          </p>
          <h2 className="mt-1 font-display text-xl font-semibold text-ink">
            {dict.home.transparencyHeading}
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {dict.home.transparencyItems.map((item) => (
              <div key={item.label} className="rounded-2xl border border-line bg-cream p-5">
                <p className="text-sm font-semibold text-ink">{item.label}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Overview Grid */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#24570d]">
            {dict.home.featuresEyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
            {dict.home.featuresHeading}
          </h2>
          <p className="mt-3 text-base text-slate">{dict.home.featuresSubtitle}</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {FEATURE_SLUGS.map((slug) => {
            const feat = dict.featureDetails[slug];
            return (
              <article key={slug} className="rounded-2xl border border-line bg-white p-6 flex flex-col justify-between">
                <div>
                  <div className="inline-flex size-10 items-center justify-center rounded-xl bg-mint text-forest">
                    <Icon name={feat.icon} className="size-5" />
                  </div>
                  <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#24570d]">
                    {feat.eyebrow}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-ink">{feat.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{feat.directAnswer}</p>
                </div>
                <Link
                  href={`${prefix}/features/${slug}/`}
                  className="mt-5 inline-flex items-center text-sm font-semibold text-[#24570d] underline-offset-4 hover:underline"
                >
                  {dict.featuresPage.learnMore} →
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3-Step Execution Flow + Architecture Diagram */}
      <section className="bg-mint border-y border-line">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
          <p className="text-xs font-bold uppercase tracking-widest text-[#24570d]">
            {dict.home.stepsEyebrow}
          </p>
          <h2 className="mt-2 max-w-2xl font-display text-3xl font-semibold tracking-tight text-ink">
            {dict.home.stepsHeading}
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {dict.home.steps.map((s) => (
              <div key={s.num} className="rounded-2xl border border-line bg-white p-6">
                <p className="font-mono text-sm font-bold text-[#24570d]">{s.num}</p>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{s.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#24570d]">
                {dict.home.archEyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
                {dict.home.archHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate">{dict.home.archSubtitle}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={`${prefix}/resources/`}
                  className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white hover:bg-forest-2 transition"
                >
                  {dict.nav[3].label}
                </Link>
                <Link
                  href={`${prefix}/about/`}
                  className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:bg-cream transition"
                >
                  {dict.nav[4].label}
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7">
              <img
                src="/images/flowpilot-architecture.svg"
                width={840}
                height={420}
                alt={dict.home.archDiagramAlt}
                className="w-full h-auto rounded-2xl border border-[#2a6252]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Illustrative Tier Preview */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
        <p className="text-xs font-bold uppercase tracking-widest text-[#24570d]">
          {dict.home.pricingEyebrow}
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
          {dict.home.pricingHeading}
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-slate">{dict.home.pricingSubtitle}</p>

        <div className="mt-8">
          <PricingSection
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

      {/* FAQ + Bottom CTA */}
      <section className="border-t border-line bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 py-16 sm:py-20">
          <p className="text-xs font-bold uppercase tracking-widest text-[#24570d]">
            {dict.home.faqEyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
            {dict.home.faqHeading}
          </h2>

          <div className="mt-8 space-y-4">
            {dict.home.faqs.map((faq) => (
              <details
                key={faq.q}
                className="rounded-2xl border border-line bg-cream px-5 py-4"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-base font-semibold text-ink">
                  <span>{faq.q}</span>
                  <span aria-hidden="true" className="faq-icon text-xl font-normal text-forest transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate">{faq.a}</p>
              </details>
            ))}
          </div>

          <div className="on-dark mt-14 rounded-3xl bg-forest p-8 sm:p-10 text-white">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold">{dict.home.bottomCtaTitle}</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#cde2d7]">
              {dict.home.bottomCtaBody}
            </p>
            <div className="mt-6">
              <Link
                href={`${prefix}/contact/`}
                className="inline-flex items-center justify-center rounded-full bg-lime px-6 py-3 text-sm font-semibold text-forest hover:bg-lime-2 transition"
              >
                {dict.home.bottomCtaButton}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}

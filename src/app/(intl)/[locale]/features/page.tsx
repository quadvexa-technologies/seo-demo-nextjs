import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteChrome } from "@/components/SiteChrome";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Icon } from "@/components/Icon";
import { JsonLd, buildBaseOrgAndWebsiteNodes, buildBreadcrumbNode } from "@/components/JsonLd";
import { getDictionary } from "@/content/dictionaries";
import { buildLocalizedMeta, canonicalUrl, FEATURE_SLUGS, isSupportedLocale } from "@/lib/siteConfig";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) return {};
  const dict = getDictionary(locale);
  return buildLocalizedMeta({
    locale,
    title: dict.featuresPage.metaTitle,
    description: dict.featuresPage.metaDescription,
    enPath: "/en/features/",
    hiPath: "/hi/features/",
  });
}

export default async function FeaturesHubPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const prefix = `/${locale}`;
  const currentPath = `${prefix}/features/`;
  const pageUrl = canonicalUrl(currentPath);
  const { siteId, nodes } = buildBaseOrgAndWebsiteNodes(locale);

  return (
    <SiteChrome dict={dict} enHref="/en/features/" hiHref="/hi/features/">
      <JsonLd
        id={`jsonld-features-${locale}`}
        data={{
          "@context": "https://schema.org",
          "@graph": [
            ...nodes,
            {
              "@type": "CollectionPage",
              "@id": `${pageUrl}#collection`,
              url: pageUrl,
              name: dict.featuresPage.title,
              description: dict.featuresPage.metaDescription,
              inLanguage: dict.langTag,
              isPartOf: { "@id": siteId },
              breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
            },
            buildBreadcrumbNode(pageUrl, [
              { name: dict.breadcrumbsHome, path: `${prefix}/` },
              { name: dict.nav[0].label, path: currentPath },
            ]),
          ],
        }}
      />

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-16">
        <Breadcrumbs
          items={[
            { label: dict.breadcrumbsHome, href: `${prefix}/` },
            { label: dict.nav[0].label },
          ]}
        />
        <p className="text-xs font-bold uppercase tracking-widest text-[#24570d]">{dict.featuresPage.eyebrow}</p>
        <h1 className="mt-2 max-w-3xl font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
          {dict.featuresPage.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate">{dict.featuresPage.subtitle}</p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {FEATURE_SLUGS.map((slug) => {
            const detail = dict.featureDetails[slug];
            return (
              <article key={slug} className="rounded-2xl border border-line bg-white p-7 flex flex-col justify-between">
                <div>
                  <div className="inline-flex size-10 items-center justify-center rounded-xl bg-mint text-forest">
                    <Icon name={detail.icon} className="size-5" />
                  </div>
                  <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#24570d]">{detail.eyebrow}</p>
                  <h2 className="mt-1 font-display text-xl font-semibold text-ink">{detail.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{detail.directAnswer}</p>
                </div>
                <Link
                  href={`${prefix}/features/${slug}/`}
                  className="mt-6 inline-flex items-center text-sm font-semibold text-[#24570d] underline-offset-4 hover:underline"
                >
                  {dict.featuresPage.learnMore} →
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </SiteChrome>
  );
}

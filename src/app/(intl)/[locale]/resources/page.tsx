import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteChrome } from "@/components/SiteChrome";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, buildBaseOrgAndWebsiteNodes, buildBreadcrumbNode } from "@/components/JsonLd";
import { getDictionary, EN_ONLY_AUDIT_CHANGELOG } from "@/content/dictionaries";
import { ARTICLE_SLUGS, buildLocalizedMeta, canonicalUrl, isSupportedLocale } from "@/lib/siteConfig";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) return {};
  const dict = getDictionary(locale);
  return buildLocalizedMeta({
    locale,
    title: dict.resourcesPage.metaTitle,
    description: dict.resourcesPage.metaDescription,
    enPath: "/en/resources/",
    hiPath: "/hi/resources/",
  });
}

export default async function ResourcesHubPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const prefix = `/${locale}`;
  const currentPath = `${prefix}/resources/`;
  const pageUrl = canonicalUrl(currentPath);
  const { siteId, nodes } = buildBaseOrgAndWebsiteNodes(locale);

  return (
    <SiteChrome dict={dict} enHref="/en/resources/" hiHref="/hi/resources/">
      <JsonLd
        id={`jsonld-resources-${locale}`}
        data={{
          "@context": "https://schema.org",
          "@graph": [
            ...nodes,
            {
              "@type": "CollectionPage",
              "@id": `${pageUrl}#collection`,
              url: pageUrl,
              name: dict.resourcesPage.metaTitle,
              description: dict.resourcesPage.metaDescription,
              inLanguage: dict.langTag,
              isPartOf: { "@id": siteId },
              breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
            },
            buildBreadcrumbNode(pageUrl, [
              { name: dict.breadcrumbsHome, path: `${prefix}/` },
              { name: dict.nav[3].label, path: currentPath },
            ]),
          ],
        }}
      />

      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-14 sm:py-16">
        <Breadcrumbs
          items={[
            { label: dict.breadcrumbsHome, href: `${prefix}/` },
            { label: dict.nav[3].label },
          ]}
        />
        <p className="text-xs font-bold uppercase tracking-widest text-[#24570d]">{dict.resourcesPage.eyebrow}</p>
        <h1 className="mt-2 max-w-3xl font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
          {dict.resourcesPage.title}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate">{dict.resourcesPage.subtitle}</p>

        <div className="mt-10 space-y-6">
          {ARTICLE_SLUGS.map((slug) => {
            const art = dict.articles[slug];
            return (
              <article key={slug} className="rounded-2xl border border-line bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate">
                  <span className="font-bold uppercase tracking-wider text-[#24570d]">{art.eyebrow}</span>
                  <span>·</span>
                  <span>{art.readingTime}</span>
                  <span>·</span>
                  <span>{art.updatedAt}</span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-semibold text-ink">{art.title}</h2>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate">{art.directAnswer}</p>
                <Link
                  href={`${prefix}/resources/${slug}/`}
                  className="mt-4 inline-flex items-center text-sm font-semibold text-[#24570d] underline-offset-4 hover:underline"
                >
                  {dict.resourcesPage.readArticleLabel} →
                </Link>
              </article>
            );
          })}

          {/* English-only untranslated spec card: links directly to /en/resources/audit-changelog/ (never broken /hi/ copy) */}
          <article className="rounded-2xl border border-[#24570d]/35 bg-mint p-6 sm:p-8">
            <span className="inline-block rounded-full bg-forest px-3 py-1 text-xs font-semibold text-lime">
              {dict.resourcesPage.englishOnlyBadge}
            </span>
            <h2 className="mt-3 font-display text-2xl font-semibold text-ink">
              {dict.resourcesPage.englishOnlyCardTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate">
              {dict.resourcesPage.englishOnlyCardDesc}
            </p>
            <Link
              href="/en/resources/audit-changelog/"
              hrefLang="en"
              lang="en"
              className="mt-4 inline-flex items-center text-sm font-semibold text-[#24570d] underline-offset-4 hover:underline"
            >
              {dict.resourcesPage.englishOnlyCardCta} ({EN_ONLY_AUDIT_CHANGELOG.updatedAt}) →
            </Link>
          </article>
        </div>
      </section>
    </SiteChrome>
  );
}

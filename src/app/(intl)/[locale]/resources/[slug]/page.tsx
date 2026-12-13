import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteChrome } from "@/components/SiteChrome";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, buildBaseOrgAndWebsiteNodes, buildBreadcrumbNode } from "@/components/JsonLd";
import { EN_ONLY_AUDIT_CHANGELOG, getDictionary } from "@/content/dictionaries";
import {
  ARTICLE_SLUGS,
  type ArticleSlug,
  buildLocalizedMeta,
  canonicalUrl,
  isSupportedLocale,
} from "@/lib/siteConfig";

export function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  const base = ARTICLE_SLUGS.map((slug) => ({ slug }));
  if (params.locale === "en") {
    base.push({ slug: "audit-changelog" as ArticleSlug });
  }
  return base;
}

function isTranslatedArticleSlug(slug: string): slug is ArticleSlug {
  return (ARTICLE_SLUGS as readonly string[]).includes(slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isSupportedLocale(locale)) return {};

  if (slug === "audit-changelog") {
    if (locale !== "en") return {};
    return buildLocalizedMeta({
      locale: "en",
      title: EN_ONLY_AUDIT_CHANGELOG.metaTitle,
      description: EN_ONLY_AUDIT_CHANGELOG.metaDescription,
      enPath: "/en/resources/audit-changelog/",
      hiPath: null, // Intentionally omit hreflang="hi" to prevent broken-alternate warning
    });
  }

  if (!isTranslatedArticleSlug(slug)) return {};
  const art = getDictionary(locale).articles[slug];
  return buildLocalizedMeta({
    locale,
    title: art.metaTitle,
    description: art.metaDescription,
    enPath: `/en/resources/${slug}/`,
    hiPath: `/hi/resources/${slug}/`,
  });
}

export default async function ResourceArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isSupportedLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const prefix = `/${locale}`;

  if (slug === "audit-changelog") {
    if (locale !== "en") {
      // Intentional 404 boundary when an untranslated route is requested under /hi/
      notFound();
    }
    const spec = EN_ONLY_AUDIT_CHANGELOG;
    const currentPath = "/en/resources/audit-changelog/";
    const pageUrl = canonicalUrl(currentPath);
    const { orgId, siteId, nodes } = buildBaseOrgAndWebsiteNodes("en");

    return (
      <SiteChrome dict={dict} enHref={currentPath} hiHref={null}>
        <JsonLd
          id="jsonld-audit-changelog"
          data={{
            "@context": "https://schema.org",
            "@graph": [
              ...nodes,
              {
                "@type": "Article",
                "@id": `${pageUrl}#article`,
                url: pageUrl,
                headline: spec.title,
                description: spec.metaDescription,
                datePublished: "2026-12-09",
                dateModified: spec.updatedAt,
                inLanguage: "en-US",
                author: { "@type": "Organization", name: spec.authorName },
                publisher: { "@id": orgId },
                isPartOf: { "@id": siteId },
              },
              buildBreadcrumbNode(pageUrl, [
                { name: dict.breadcrumbsHome, path: "/en/" },
                { name: dict.nav[3].label, path: "/en/resources/" },
                { name: "Audit Changelog", path: currentPath },
              ]),
            ],
          }}
        />

        <article className="mx-auto max-w-4xl px-4 sm:px-6 py-14 sm:py-16">
          <Breadcrumbs
            items={[
              { label: dict.breadcrumbsHome, href: "/en/" },
              { label: dict.nav[3].label, href: "/en/resources/" },
              { label: "Audit Changelog (EN Only)" },
            ]}
          />

          <span className="inline-block rounded-full bg-forest px-3 py-1 text-xs font-semibold text-lime">
            {spec.eyebrow}
          </span>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
            {spec.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate">{spec.subtitle}</p>
          <p className="mt-2 text-xs text-slate">
            {spec.authorName} · {spec.updatedAt}
          </p>

          <section className="mt-8 rounded-2xl border border-line bg-mint p-6">
            <h2 className="font-display text-base font-bold text-forest">{spec.directAnswerTitle}</h2>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-ink">{spec.directAnswer}</p>
            <p className="mt-3 text-xs text-slate">
              Hindi readers: browse translated guides under{" "}
              <Link href="/hi/resources/" className="font-semibold text-[#24570d] underline">
                /hi/resources/
              </Link>
              .
            </p>
          </section>

          <div className="mt-10 space-y-8">
            {spec.entries.map((entry) => (
              <section key={entry.version} className="rounded-2xl border border-line bg-white p-6">
                <h2 className="font-display text-xl font-semibold text-ink">{entry.version}</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate">
                  {entry.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </article>
      </SiteChrome>
    );
  }

  if (!isTranslatedArticleSlug(slug)) {
    notFound();
  }

  const art = dict.articles[slug];
  const currentPath = `${prefix}/resources/${slug}/`;
  const pageUrl = canonicalUrl(currentPath);
  const { orgId, siteId, nodes } = buildBaseOrgAndWebsiteNodes(locale);

  return (
    <SiteChrome dict={dict} enHref={`/en/resources/${slug}/`} hiHref={`/hi/resources/${slug}/`}>
      <JsonLd
        id={`jsonld-article-${locale}-${slug}`}
        data={{
          "@context": "https://schema.org",
          "@graph": [
            ...nodes,
            {
              "@type": "Article",
              "@id": `${pageUrl}#article`,
              url: pageUrl,
              headline: art.title,
              description: art.metaDescription,
              datePublished: art.publishedAt,
              dateModified: art.updatedAt,
              inLanguage: dict.langTag,
              author: { "@type": "Organization", name: art.authorName },
              publisher: { "@id": orgId },
              isPartOf: { "@id": siteId },
              breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
            },
            buildBreadcrumbNode(pageUrl, [
              { name: dict.breadcrumbsHome, path: `${prefix}/` },
              { name: dict.nav[3].label, path: `${prefix}/resources/` },
              { name: art.eyebrow, path: currentPath },
            ]),
            {
              "@type": "FAQPage",
              mainEntity: art.faq.map((f) => ({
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
            { label: dict.nav[3].label, href: `${prefix}/resources/` },
            { label: art.eyebrow },
          ]}
        />

        <p className="text-xs font-bold uppercase tracking-widest text-[#24570d]">{art.eyebrow}</p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
          {art.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate">{art.subtitle}</p>
        <p className="mt-3 text-xs text-slate">
          {art.authorName} ({art.authorRole}) · {art.readingTime} · {art.updatedAt}
        </p>

        <section className="mt-8 rounded-2xl border border-line bg-mint p-6">
          <h2 className="font-display text-base font-bold text-forest">{art.directAnswerTitle}</h2>
          <p className="mt-2 text-sm sm:text-base leading-relaxed text-ink">{art.directAnswer}</p>
        </section>

        <div className="prose mt-10 max-w-none">
          {art.sections.map((sec) => (
            <section key={sec.heading}>
              <h2>{sec.heading}</h2>
              {sec.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {sec.bullets && (
                <ul>
                  {sec.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <section className="mt-12 overflow-x-auto">
          <h2 className="font-display text-2xl font-semibold text-ink">{art.comparisonTitle}</h2>
          <table className="mt-4 w-full border-collapse rounded-2xl border border-line bg-white text-left text-sm">
            <thead className="bg-mint text-ink">
              <tr>
                {art.comparisonHeaders.map((h) => (
                  <th key={h} className="p-3.5 font-semibold border-b border-line">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {art.comparisonRows.map((row) => (
                <tr key={row[0]} className="border-b border-line last:border-b-0">
                  <td className="p-3.5 font-medium text-ink">{row[0]}</td>
                  <td className="p-3.5 text-slate">{row[1]}</td>
                  <td className="p-3.5 font-medium text-[#24570d]">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold text-ink">
            {locale === "hi" ? "संबंधित प्रश्न" : "Questions covered in this guide"}
          </h2>
          <div className="mt-4 space-y-3">
            {art.faq.map((f) => (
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
          <Link href={`${prefix}/resources/`} className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:bg-mint transition">
            ← {dict.nav[3].label}
          </Link>
        </div>
      </article>
    </SiteChrome>
  );
}

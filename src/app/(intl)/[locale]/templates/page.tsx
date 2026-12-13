import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { SiteChrome } from "@/components/SiteChrome";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, buildBaseOrgAndWebsiteNodes, buildBreadcrumbNode } from "@/components/JsonLd";
import { getDictionary } from "@/content/dictionaries";
import { readLiveWorkspaceCatalog } from "@/lib/catalog";
import { buildLocalizedMeta, canonicalUrl, isSupportedLocale } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) return {};
  const dict = getDictionary(locale);
  // Note: canonical strictly excludes query strings (?category=...) so filtered views never fragment indexing.
  return buildLocalizedMeta({
    locale,
    title: dict.templatesPage.metaTitle,
    description: dict.templatesPage.metaDescription,
    enPath: "/en/templates/",
    hiPath: "/hi/templates/",
  });
}

export default async function LiveSsrTemplatesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string }>;
}) {
  await connection();
  const { locale } = await params;
  if (!isSupportedLocale(locale)) notFound();
  const resolvedSearch = await searchParams;
  const activeCategory =
    typeof resolvedSearch.category === "string" &&
    ["onboarding", "governance", "operations", "engineering"].includes(resolvedSearch.category)
      ? resolvedSearch.category
      : "all";

  const dict = getDictionary(locale);
  const catalog = readLiveWorkspaceCatalog();
  const visibleTemplates =
    activeCategory === "all"
      ? catalog.templates
      : catalog.templates.filter((t) => t.category === activeCategory);

  const prefix = `/${locale}`;
  const currentPath = `${prefix}/templates/`;
  const pageUrl = canonicalUrl(currentPath);
  const { siteId, nodes } = buildBaseOrgAndWebsiteNodes(locale);

  return (
    <SiteChrome dict={dict} enHref="/en/templates/" hiHref="/hi/templates/">
      <JsonLd
        id={`jsonld-templates-${locale}`}
        data={{
          "@context": "https://schema.org",
          "@graph": [
            ...nodes,
            {
              "@type": "CollectionPage",
              "@id": `${pageUrl}#collection`,
              url: pageUrl,
              name: dict.templatesPage.metaTitle,
              description: dict.templatesPage.metaDescription,
              inLanguage: dict.langTag,
              dateModified: catalog.updatedAt,
              isPartOf: { "@id": siteId },
              breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
            },
            buildBreadcrumbNode(pageUrl, [
              { name: dict.breadcrumbsHome, path: `${prefix}/` },
              { name: dict.nav[2].label, path: currentPath },
            ]),
          ],
        }}
      />

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-16">
        <Breadcrumbs
          items={[
            { label: dict.breadcrumbsHome, href: `${prefix}/` },
            { label: dict.nav[2].label },
          ]}
        />

        <div className="flex flex-wrap items-center gap-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#24570d]">{dict.templatesPage.eyebrow}</p>
          <span
            data-testid="ssr-mode-badge"
            className="rounded-full bg-forest px-3 py-1 text-xs font-semibold text-lime"
          >
            {dict.templatesPage.ssrBadge}
          </span>
        </div>

        <h1 className="mt-3 max-w-3xl font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
          {dict.templatesPage.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate">{dict.templatesPage.subtitle}</p>
        <p className="mt-2 max-w-3xl text-sm font-medium text-[#24570d]">{dict.templatesPage.ssrExplanation}</p>

        {/* Server telemetry metadata card proving live request-time execution */}
        <dl className="mt-8 grid gap-4 rounded-2xl border border-line bg-white p-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate">
              {dict.templatesPage.renderedAtLabel}
            </dt>
            <dd data-testid="ssr-rendered-at" className="mt-1 font-mono text-xs sm:text-sm font-semibold text-ink">
              {catalog.serverReadAtUtc}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate">
              {dict.templatesPage.catalogVersionLabel}
            </dt>
            <dd data-testid="ssr-catalog-version" className="mt-1 font-mono text-sm font-semibold text-ink">
              {catalog.catalogVersion}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate">
              {dict.templatesPage.catalogUpdatedLabel}
            </dt>
            <dd className="mt-1 font-mono text-xs sm:text-sm font-semibold text-ink">{catalog.updatedAt}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate">
              {dict.templatesPage.totalTemplatesLabel}
            </dt>
            <dd data-testid="ssr-template-count" className="mt-1 font-mono text-sm font-semibold text-[#24570d]">
              {visibleTemplates.length}
            </dd>
          </div>
        </dl>

        {/* Server-driven category filter links (works cleanly even with JS off) */}
        <nav aria-label="Template categories" className="mt-8 flex flex-wrap gap-2">
          {dict.templatesPage.categories.map((cat) => {
            const href = cat.key === "all" ? currentPath : `${currentPath}?category=${cat.key}`;
            const isSelected = activeCategory === cat.key;
            return (
              <Link
                key={cat.key}
                href={href}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  isSelected
                    ? "bg-forest text-white"
                    : "border border-line bg-white text-ink hover:bg-mint"
                }`}
              >
                {cat.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-testid="ssr-template-grid">
          {visibleTemplates.map((item) => {
            const copy = item[locale];
            return (
              <article
                key={item.id}
                data-template-id={item.id}
                className="rounded-2xl border border-line bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-mint px-2.5 py-0.5 text-xs font-semibold text-[#24570d]">
                      {copy.categoryLabel}
                    </span>
                    <span className="font-mono text-xs text-slate">
                      {item.slaHours} {dict.templatesPage.hoursUnit} · {item.steps} {dict.templatesPage.stepsUnit}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-lg font-semibold text-ink">{copy.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{copy.summary}</p>
                </div>

                <div className="mt-5 border-t border-line pt-3 flex items-center justify-between text-xs text-slate">
                  <span>
                    {dict.templatesPage.ownerLabel}: <strong className="text-ink">{copy.ownerRole}</strong>
                  </span>
                  <span>
                    {dict.templatesPage.updatedLabel}: {item.updatedAt}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </SiteChrome>
  );
}

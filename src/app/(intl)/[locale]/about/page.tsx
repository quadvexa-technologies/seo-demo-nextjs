import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteChrome } from "@/components/SiteChrome";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, buildBaseOrgAndWebsiteNodes, buildBreadcrumbNode } from "@/components/JsonLd";
import { getDictionary } from "@/content/dictionaries";
import { buildLocalizedMeta, canonicalUrl, isSupportedLocale } from "@/lib/siteConfig";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) return {};
  const dict = getDictionary(locale);
  return buildLocalizedMeta({
    locale,
    title: dict.aboutPage.metaTitle,
    description: dict.aboutPage.metaDescription,
    enPath: "/en/about/",
    hiPath: "/hi/about/",
  });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const prefix = `/${locale}`;
  const currentPath = `${prefix}/about/`;
  const pageUrl = canonicalUrl(currentPath);
  const { orgId, siteId, nodes } = buildBaseOrgAndWebsiteNodes(locale);

  return (
    <SiteChrome dict={dict} enHref="/en/about/" hiHref="/hi/about/">
      <JsonLd
        id={`jsonld-about-${locale}`}
        data={{
          "@context": "https://schema.org",
          "@graph": [
            ...nodes,
            {
              "@type": "AboutPage",
              "@id": `${pageUrl}#aboutpage`,
              url: pageUrl,
              name: dict.aboutPage.metaTitle,
              description: dict.aboutPage.metaDescription,
              inLanguage: dict.langTag,
              mainEntity: { "@id": orgId },
              isPartOf: { "@id": siteId },
              breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
            },
            buildBreadcrumbNode(pageUrl, [
              { name: dict.breadcrumbsHome, path: `${prefix}/` },
              { name: dict.nav[4].label, path: currentPath },
            ]),
          ],
        }}
      />

      <article className="mx-auto max-w-4xl px-4 sm:px-6 py-14 sm:py-16">
        <Breadcrumbs
          items={[
            { label: dict.breadcrumbsHome, href: `${prefix}/` },
            { label: dict.nav[4].label },
          ]}
        />
        <p className="text-xs font-bold uppercase tracking-widest text-[#24570d]">{dict.aboutPage.eyebrow}</p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
          {dict.aboutPage.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate">{dict.aboutPage.subtitle}</p>

        <div className="mt-8">
          <img
            src="/images/flowpilot-architecture.svg"
            width={840}
            height={420}
            alt={dict.home.archDiagramAlt}
            className="w-full h-auto rounded-2xl border border-[#2a6252]"
          />
        </div>

        <div className="prose mt-10 max-w-none">
          {dict.aboutPage.sections.map((sec) => (
            <section key={sec.heading}>
              <h2>{sec.heading}</h2>
              {sec.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}
        </div>

        <section className="mt-10 rounded-2xl border border-line bg-mint p-6 sm:p-8">
          <h2 className="font-display text-xl font-semibold text-ink">{dict.aboutPage.disclosureHeading}</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate">
            {dict.aboutPage.disclosureItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href={`${prefix}/templates/`} className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white hover:bg-forest-2 transition">
            {dict.ctaExploreSsr}
          </Link>
          <Link href={`${prefix}/privacy/`} className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:bg-mint transition">
            {locale === "hi" ? "गोपनीयता नियंत्रण देखें" : "Inspect Privacy Controls"}
          </Link>
        </div>
      </article>
    </SiteChrome>
  );
}

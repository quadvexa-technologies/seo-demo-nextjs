import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteChrome } from "@/components/SiteChrome";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactEnquiryForm } from "@/components/ContactEnquiryForm";
import { JsonLd, buildBaseOrgAndWebsiteNodes, buildBreadcrumbNode } from "@/components/JsonLd";
import { getDictionary } from "@/content/dictionaries";
import { buildLocalizedMeta, canonicalUrl, isSupportedLocale } from "@/lib/siteConfig";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) return {};
  const dict = getDictionary(locale);
  return buildLocalizedMeta({
    locale,
    title: dict.contactPage.metaTitle,
    description: dict.contactPage.metaDescription,
    enPath: "/en/contact/",
    hiPath: "/hi/contact/",
  });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const prefix = `/${locale}`;
  const currentPath = `${prefix}/contact/`;
  const pageUrl = canonicalUrl(currentPath);
  const { siteId, nodes } = buildBaseOrgAndWebsiteNodes(locale);

  return (
    <SiteChrome dict={dict} enHref="/en/contact/" hiHref="/hi/contact/">
      <JsonLd
        id={`jsonld-contact-${locale}`}
        data={{
          "@context": "https://schema.org",
          "@graph": [
            ...nodes,
            {
              "@type": "ContactPage",
              "@id": `${pageUrl}#contactpage`,
              url: pageUrl,
              name: dict.contactPage.metaTitle,
              description: dict.contactPage.metaDescription,
              inLanguage: dict.langTag,
              isPartOf: { "@id": siteId },
              breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
            },
            buildBreadcrumbNode(pageUrl, [
              { name: dict.breadcrumbsHome, path: `${prefix}/` },
              { name: dict.nav[5].label, path: currentPath },
            ]),
          ],
        }}
      />

      <section className="mx-auto max-w-4xl px-4 sm:px-6 py-14 sm:py-16">
        <Breadcrumbs
          items={[
            { label: dict.breadcrumbsHome, href: `${prefix}/` },
            { label: dict.nav[5].label },
          ]}
        />
        <p className="text-xs font-bold uppercase tracking-widest text-[#24570d]">{dict.contactPage.eyebrow}</p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
          {dict.contactPage.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate">{dict.contactPage.subtitle}</p>

        <div className="mt-6 rounded-2xl border border-[#24570d]/30 bg-mint p-4 text-sm text-ink">
          {dict.contactPage.safetyNotice}
        </div>

        <div className="mt-8">
          <ContactEnquiryForm locale={locale} copy={dict.contactPage.form} />
        </div>
      </section>
    </SiteChrome>
  );
}

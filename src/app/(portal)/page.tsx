import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { ConsentBanner } from "@/components/ConsentManager";
import { JsonLd, buildBaseOrgAndWebsiteNodes } from "@/components/JsonLd";
import { buildAlternates, canonicalUrl, isProtectedDemoMode } from "@/lib/siteConfig";
import { enDictionary } from "@/content/en";

const pageUrl = canonicalUrl("/");

export const metadata: Metadata = {
  title: "FlowPilot Workspace — Language Portal (English & Hindi) | Quadvexa Demo",
  description:
    "Select your preferred language (English /en/ or Hindi /hi/) on FlowPilot Workspace—Quadvexa's Next.js 16.5.1 App Router SSR + SSG technical SEO/GEO/AEO demonstration.",
  alternates: buildAlternates("/", "/en/", "/hi/", "/"),
  robots: isProtectedDemoMode() ? { index: false, follow: false } : { index: true, follow: true },
};

export default function InternationalPortalPage() {
  const { orgId, siteId, nodes } = buildBaseOrgAndWebsiteNodes("en");

  return (
    <div className="min-h-screen flex flex-col">
      <JsonLd
        id="jsonld-portal"
        data={{
          "@context": "https://schema.org",
          "@graph": [
            ...nodes,
            {
              "@type": "WebPage",
              "@id": `${pageUrl}#webpage`,
              url: pageUrl,
              name: "FlowPilot Workspace Language Selector",
              inLanguage: "en-US",
              isPartOf: { "@id": siteId },
              about: { "@id": orgId },
            },
          ],
        }}
      />

      <div
        role="region"
        aria-label="Technical demonstration notice"
        className="bg-forest text-white border-b border-[#1d5243]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-2 text-xs text-[#dcf2e6]">
          Quadvexa Technical Demonstration · Non-redirecting bilingual entry portal (Next.js App Router 16.5.1)
        </div>
      </div>

      <header className="border-b border-line bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="text-ink">
            <Logo />
          </Link>
          <span className="rounded-full bg-mint px-3 py-1 text-xs font-semibold text-forest">
            EN / हिन्दी Portal
          </span>
        </div>
      </header>

      <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-4 sm:px-6 py-16 sm:py-20">
        <p className="text-xs font-bold uppercase tracking-widest text-[#24570d]">
          International Locale Gateway · Non-Redirecting Root
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Choose your workspace language
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate">
          FlowPilot Workspace is a fictional SaaS technical demonstration by Quadvexa showcasing hybrid Next.js App Router SSG + request-time SSR, reciprocal English &amp; Hindi hreflang architecture, opt-in cookie consent, and technical SEO/GEO/AEO engineering.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <article className="rounded-3xl border border-line bg-white p-7 sm:p-8 shadow-sm flex flex-col justify-between">
            <div>
              <span className="inline-block rounded-full bg-mint px-3 py-1 text-xs font-semibold text-forest">
                English · /en/
              </span>
              <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
                FlowPilot Workspace (English)
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate">
                Browse 17 English routes covering automated workflow gates, pricing demo comparison, live SSR template catalog (/en/templates/), AEO guides, and untranslated audit changelog spec.
              </p>
            </div>
            <Link
              href="/en/"
              hrefLang="en"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-forest px-5 py-3 text-sm font-semibold text-white hover:bg-forest-2 transition"
            >
              Continue in English
            </Link>
          </article>

          <article className="rounded-3xl border border-line bg-white p-7 sm:p-8 shadow-sm flex flex-col justify-between">
            <div>
              <span className="inline-block rounded-full bg-mint px-3 py-1 text-xs font-semibold text-forest">
                हिन्दी · /hi/
              </span>
              <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
                FlowPilot Workspace (हिन्दी संस्करण)
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate">
                अंग्रेज़ी के समान सभी 16 मुख्य हिन्दी पृष्ठ देखें—लाइव SSR टेम्पलेट कैटलॉग (/hi/templates/), कार्यप्रणाली गाइड, मूल्य तुलना और सुरक्षित संपर्क फ़ॉर्म सहित।
              </p>
            </div>
            <Link
              href="/hi/"
              hrefLang="hi"
              lang="hi"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-forest px-5 py-3 text-sm font-semibold text-white hover:bg-forest-2 transition"
            >
              हिन्दी में आगे बढ़ें
            </Link>
          </article>
        </div>

        <section className="mt-12 rounded-2xl border border-line bg-mint p-6">
          <h2 className="font-display text-lg font-semibold text-ink">Quick Technical Inspection Shortcuts</h2>
          <ul className="mt-3 grid gap-2 text-sm text-slate sm:grid-cols-2">
            <li><Link href="/en/templates/" className="font-medium text-[#24570d] underline underline-offset-4">Live SSR Templates (English)</Link></li>
            <li><Link href="/hi/templates/" className="font-medium text-[#24570d] underline underline-offset-4">लाइव SSR टेम्पलेट्स (हिन्दी)</Link></li>
            <li><Link href="/en/resources/audit-changelog/" className="font-medium text-[#24570d] underline underline-offset-4">English-only Spec (/audit-changelog/)</Link></li>
            <li><Link href="/en/privacy/" className="font-medium text-[#24570d] underline underline-offset-4">Consent &amp; PII Privacy Guard</Link></li>
          </ul>
        </section>
      </main>

      <ConsentBanner
        locale="en"
        copy={enDictionary.consentBanner}
        privacyHref="/en/privacy/"
      />
    </div>
  );
}

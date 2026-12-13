import Link from "next/link";
import { Logo } from "./Logo";
import { MobileMenuDrawer } from "./MobileMenuDrawer";
import { ConsentBanner } from "./ConsentManager";
import type { LocaleDictionary } from "@/content/types";

interface SiteChromeProps {
  dict: LocaleDictionary;
  enHref: string;
  hiHref: string | null;
  children: React.ReactNode;
}

export function SiteChrome({ dict, enHref, hiHref, children }: SiteChromeProps) {
  const isHi = dict.locale === "hi";
  const prefix = isHi ? "/hi" : "/en";
  const altHref = isHi ? enHref : hiHref;
  const altLabel = isHi
    ? `${dict.languageSwitcher.enLabel} (English)`
    : `${dict.languageSwitcher.hiLabel} (Hindi)`;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-lg focus:bg-forest focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {dict.skipToContent}
      </a>

      {/* Explicit demonstration banner */}
      <div
        role="region"
        aria-label={dict.demoBannerShort}
        className="border-b border-[#1d5243] bg-forest text-white"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 py-1.5 text-xs">
          <p className="truncate font-medium text-[#dcf2e6]">
            <span className="hidden sm:inline">{dict.demoBannerText}</span>
            <span className="sm:hidden">{dict.demoBannerShort}</span>
          </p>
          <Link
            href="/"
            className="shrink-0 font-semibold text-lime underline-offset-4 hover:underline"
          >
            {isHi ? "भाषा पोर्टल" : "Locale portal"}
          </Link>
        </div>
      </div>

      {/* Primary Header */}
      <header className="sticky top-0 z-30 border-b border-line/80 bg-cream">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href={`${prefix}/`}
            aria-label={`${dict.brandName} — ${dict.breadcrumbsHome}`}
            className="shrink-0 text-ink"
          >
            <Logo />
          </Link>

          <nav aria-label={isHi ? "मुख्य नेविगेशन" : "Main navigation"} className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-ink/90">
            {dict.nav.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="whitespace-nowrap hover:text-forest hover:underline underline-offset-4 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Language Switcher */}
            <nav aria-label={dict.languageSwitcher.label} className="inline-flex items-center rounded-full border border-line bg-white p-0.5 text-xs font-semibold">
              <Link
                href={enHref}
                lang="en"
                hrefLang="en"
                aria-current={!isHi ? "page" : undefined}
                data-testid="lang-switch-en"
                className={`rounded-full px-2.5 py-1 transition ${
                  !isHi ? "bg-forest text-white" : "text-ink hover:bg-mint"
                }`}
              >
                {dict.languageSwitcher.enLabel}
              </Link>
              {hiHref ? (
                <Link
                  href={hiHref}
                  lang="hi"
                  hrefLang="hi"
                  aria-current={isHi ? "page" : undefined}
                  data-testid="lang-switch-hi"
                  className={`rounded-full px-2.5 py-1 transition ${
                    isHi ? "bg-forest text-white" : "text-ink hover:bg-mint"
                  }`}
                >
                  {dict.languageSwitcher.hiLabel}
                </Link>
              ) : (
                <Link
                  href="/hi/resources/"
                  lang="hi"
                  data-testid="lang-switch-hi-fallback"
                  title={dict.languageSwitcher.untranslatedNotice}
                  className="rounded-full px-2.5 py-1 text-slate hover:bg-mint"
                >
                  {dict.languageSwitcher.hiLabel}*
                </Link>
              )}
            </nav>

            <Link
              href={`${prefix}/contact/`}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-forest px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-forest-2 transition whitespace-nowrap"
            >
              {dict.ctaStartDemo}
            </Link>

            <MobileMenuDrawer
              nav={dict.nav}
              ctaLabel={dict.ctaStartDemo}
              ctaHref={`${prefix}/contact/`}
              openLabel={dict.menuOpenLabel}
              closeLabel={dict.menuCloseLabel}
              altLocaleHref={altHref}
              altLocaleLabel={altLabel}
            />
          </div>
        </div>
      </header>

      <main id="main">{children}</main>

      {/* Footer */}
      <footer className="on-dark bg-forest text-white border-t border-white/10">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo className="text-white" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#cde2d7]">
              {dict.footer.tagline}
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">{dict.footer.productCol}</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#cde2d7]">
              <li><Link href={`${prefix}/features/`} className="hover:text-lime">{dict.nav[0].label}</Link></li>
              <li><Link href={`${prefix}/features/workflow-automation/`} className="hover:text-lime">{dict.featureDetails["workflow-automation"].eyebrow}</Link></li>
              <li><Link href={`${prefix}/features/approval-gates/`} className="hover:text-lime">{dict.featureDetails["approval-gates"].eyebrow}</Link></li>
              <li><Link href={`${prefix}/pricing/`} className="hover:text-lime">{dict.nav[1].label}</Link></li>
              <li><Link href={`${prefix}/templates/`} className="hover:text-lime">{dict.nav[2].label}</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">{dict.footer.resourcesCol}</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#cde2d7]">
              <li><Link href={`${prefix}/resources/`} className="hover:text-lime">{dict.nav[3].label}</Link></li>
              <li><Link href={`${prefix}/resources/project-management/`} className="hover:text-lime">{dict.articles["project-management"].eyebrow}</Link></li>
              <li><Link href={`${prefix}/resources/task-vs-workflow/`} className="hover:text-lime">{dict.articles["task-vs-workflow"].eyebrow}</Link></li>
              <li><Link href={`${prefix}/resources/recurring-work/`} className="hover:text-lime">{dict.articles["recurring-work"].eyebrow}</Link></li>
              <li><Link href="/en/resources/audit-changelog/" className="hover:text-lime">Audit Changelog (EN Spec)</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">{dict.footer.legalCol}</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#cde2d7]">
              <li><Link href={`${prefix}/about/`} className="hover:text-lime">{dict.nav[4].label}</Link></li>
              <li><Link href={`${prefix}/contact/`} className="hover:text-lime">{dict.nav[5].label}</Link></li>
              <li><Link href={`${prefix}/privacy/`} className="hover:text-lime">{isHi ? "गोपनीयता और सहमति" : "Privacy & Consent"}</Link></li>
              <li><Link href={`${prefix}/terms/`} className="hover:text-lime">{isHi ? "प्रदर्शन शर्तें" : "Terms & License"}</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/15">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 sm:px-6 py-6 text-xs text-[#cde2d7] sm:flex-row sm:items-center sm:justify-between">
            <p>{dict.footer.copyright}</p>
            <p>{dict.footer.upstreamNotice}</p>
          </div>
        </div>
      </footer>

      <ConsentBanner
        locale={dict.locale}
        copy={dict.consentBanner}
        privacyHref={`${prefix}/privacy/`}
      />
    </>
  );
}

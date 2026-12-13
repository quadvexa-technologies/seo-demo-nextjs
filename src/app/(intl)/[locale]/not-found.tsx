import type { Metadata } from "next";
import Link from "next/link";
import { SiteChrome } from "@/components/SiteChrome";
import { enDictionary } from "@/content/en";

export const metadata: Metadata = {
  title: enDictionary.notFound.title,
  robots: { index: false, follow: true },
};

export default function LocalizedNotFound() {
  return (
    <SiteChrome dict={enDictionary} enHref="/en/" hiHref="/hi/">
      <section className="mx-auto max-w-3xl px-4 sm:px-6 py-20">
        <p className="text-xs font-bold uppercase tracking-widest text-[#24570d]">HTTP 404</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink">
          {enDictionary.notFound.heading}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate">{enDictionary.notFound.body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/en/"
            className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white hover:bg-forest-2 transition"
          >
            {enDictionary.notFound.backHome}
          </Link>
          <Link
            href="/hi/"
            className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:bg-mint transition"
          >
            {enDictionary.notFound.backResources}
          </Link>
        </div>
      </section>
    </SiteChrome>
  );
}

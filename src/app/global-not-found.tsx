import type { Metadata } from "next";
import "./globals.css";
import { Logo } from "@/components/Logo";

export const metadata: Metadata = {
  title: "404 — Page Not Found | FlowPilot Workspace",
  description: "Requested URL or language route does not exist on FlowPilot Workspace.",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="min-h-screen bg-cream text-ink antialiased flex flex-col">
        <header className="border-b border-line bg-white">
          <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
            <a href="/" className="text-ink">
              <Logo />
            </a>
            <span className="rounded-full bg-mint px-3 py-1 text-xs font-semibold text-forest">
              HTTP 404
            </span>
          </div>
        </header>

        <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 sm:px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#24570d]">Error 404</p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Page or locale not found
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate">
            The requested path or language version is not available on FlowPilot Workspace (Quadvexa Technical Demo). Choose a verified section below:
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/en/"
              className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white hover:bg-forest-2 transition"
            >
              English Home (/en/)
            </a>
            <a
              href="/hi/"
              className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:bg-mint transition"
            >
              हिन्दी होम (/hi/)
            </a>
            <a
              href="/"
              className="rounded-full border border-line bg-mint px-5 py-2.5 text-sm font-semibold text-forest hover:bg-[#dce9da] transition"
            >
              Locale Portal (/)
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}

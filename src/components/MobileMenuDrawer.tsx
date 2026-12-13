"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { NavItem } from "@/content/types";

export function MobileMenuDrawer({
  nav,
  ctaLabel,
  ctaHref,
  openLabel,
  closeLabel,
  altLocaleHref,
  altLocaleLabel,
}: {
  nav: NavItem[];
  ctaLabel: string;
  ctaHref: string;
  openLabel: string;
  closeLabel: string;
  altLocaleHref: string | null;
  altLocaleLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = "";
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        aria-label={open ? closeLabel : openLabel}
        data-testid="mobile-menu-toggle"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex size-10 items-center justify-center rounded-lg border border-line bg-white text-ink hover:bg-mint cursor-pointer transition"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
          )}
        </svg>
      </button>

      {open && (
        <div
          id="mobile-nav-drawer"
          data-testid="mobile-nav-drawer"
          className="fixed inset-x-0 top-[96px] bottom-0 z-50 overflow-y-auto border-t border-line bg-cream p-6 shadow-xl"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {nav.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl border border-line bg-white px-4 py-3 text-base font-medium text-ink hover:bg-mint"
              >
                {item.label}
              </Link>
            ))}
            {altLocaleHref && (
              <Link
                href={altLocaleHref}
                onClick={() => setOpen(false)}
                className="rounded-xl border border-line bg-mint px-4 py-3 text-base font-semibold text-forest"
              >
                {altLocaleLabel}
              </Link>
            )}
            <Link
              href={ctaHref}
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-forest px-5 py-3 text-base font-semibold text-white"
            >
              {ctaLabel}
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}

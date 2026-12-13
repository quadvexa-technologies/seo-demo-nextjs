"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "./Icon";
import type { TierItem } from "@/content/types";

interface PricingSectionProps {
  monthlyLabel: string;
  yearlyLabel: string;
  yearlyBadge: string;
  perMonthLabel: string;
  perYearLabel: string;
  freeLabel: string;
  footnote: string;
  tiers: TierItem[];
  headingLevel?: "h2" | "h3";
}

export function PricingSection({
  monthlyLabel,
  yearlyLabel,
  yearlyBadge,
  perMonthLabel,
  perYearLabel,
  freeLabel,
  footnote,
  tiers,
  headingLevel = "h3",
}: PricingSectionProps) {
  const [yearly, setYearly] = useState(true);
  const TierHeading = headingLevel;

  return (
    <div>
      <div
        role="group"
        aria-label="Billing interval toggle"
        className="inline-flex items-center rounded-full border border-line bg-white p-1"
      >
        <button
          type="button"
          aria-pressed={!yearly}
          onClick={() => setYearly(false)}
          className={`rounded-full px-4 py-1.5 text-sm font-semibold transition cursor-pointer ${
            !yearly ? "bg-forest text-white" : "text-ink hover:bg-mint"
          }`}
        >
          {monthlyLabel}
        </button>
        <button
          type="button"
          aria-pressed={yearly}
          onClick={() => setYearly(true)}
          className={`rounded-full px-4 py-1.5 text-sm font-semibold transition cursor-pointer ${
            yearly ? "bg-forest text-white" : "text-ink hover:bg-mint"
          }`}
        >
          {yearlyLabel}
          <span className="ml-2 rounded-full bg-lime px-2 py-0.5 text-xs font-bold text-forest">
            {yearlyBadge}
          </span>
        </button>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {tiers.map((tier) => {
          const price = yearly ? tier.yearly : tier.monthly;
          return (
            <article
              key={tier.name}
              className={`flex flex-col justify-between rounded-3xl p-7 sm:p-8 ${
                tier.highlight
                  ? "on-dark bg-forest text-white shadow-xl"
                  : "border border-line bg-white text-ink"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <TierHeading className="font-display text-2xl font-semibold">{tier.name}</TierHeading>
                  {tier.badge && (
                    <span className="shrink-0 rounded-full bg-lime/25 px-2.5 py-0.5 text-xs font-semibold text-lime">
                      {tier.badge}
                    </span>
                  )}
                </div>
                <p className={`mt-2 text-sm leading-relaxed ${tier.highlight ? "text-[#cde2d7]" : "text-slate"}`}>
                  {tier.tagline}
                </p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-semibold tracking-tight">
                    ${price}
                  </span>
                  <span className={`text-sm ${tier.highlight ? "text-[#cde2d7]" : "text-slate"}`}>
                    {price === 0 ? freeLabel : yearly ? perYearLabel : perMonthLabel}
                  </span>
                </div>

                <ul className="mt-7 space-y-3 text-sm">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Icon
                        name="check"
                        className={`mt-0.5 size-4 shrink-0 ${tier.highlight ? "text-lime" : "text-[#24570d]"}`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={tier.ctaHref}
                className={`mt-8 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${
                  tier.highlight
                    ? "bg-lime text-forest hover:bg-lime-2"
                    : "bg-forest text-white hover:bg-forest-2"
                }`}
              >
                {tier.ctaLabel}
              </Link>
            </article>
          );
        })}
      </div>

      <p className="mt-5 text-xs text-slate">{footnote}</p>
    </div>
  );
}

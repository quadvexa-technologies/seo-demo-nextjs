"use client";

import { useRef, useState } from "react";
import { emitAnalyticsEventIfGranted } from "./ConsentManager";
import type { LocaleDictionary } from "@/content/types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactEnquiryForm({
  locale,
  copy,
}: {
  locale: "en" | "hi";
  copy: LocaleDictionary["contactPage"]["form"];
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [teamSize, setTeamSize] = useState(copy.teamSizeOptions[1]?.value || "10-50");
  const [workflowNeed, setWorkflowNeed] = useState(copy.workflowNeedOptions[0]?.value || "onboarding-gates");
  const [message, setMessage] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const submittingLock = useRef(false);
  const idempotencyKeyRef = useRef<string>(
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `fp-${Date.now()}-${Math.random().toString(36).slice(2)}`
  );

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{ referenceId: string } | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submittingLock.current) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();

    if (cleanName.length < 2) {
      setErrorMsg(copy.validationName);
      return;
    }
    if (!EMAIL_RE.test(cleanEmail)) {
      setErrorMsg(copy.validationEmail);
      return;
    }
    if (cleanMsg.length < 10) {
      setErrorMsg(copy.validationMessage);
      return;
    }
    if (!consentAccepted) {
      setErrorMsg(copy.validationConsent);
      return;
    }

    submittingLock.current = true;
    setSubmitting(true);
    setErrorMsg(null);
    setSuccessInfo(null);

    try {
      const res = await fetch("/api/demo-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          name: cleanName,
          email: cleanEmail,
          teamSize,
          workflowNeed,
          message: cleanMsg,
          consentAccepted,
          idempotencyKey: idempotencyKeyRef.current,
        }),
      });

      const payload = (await res.json()) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
      };

      if (!res.ok || !payload.ok || !payload.referenceId) {
        setErrorMsg(payload.error || copy.errorFallback);
        return;
      }

      setSuccessInfo({ referenceId: payload.referenceId });
      await emitAnalyticsEventIfGranted("generate_lead", locale);

      // Prepare fresh idempotency key only after confirmed completion
      idempotencyKeyRef.current =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `fp-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    } catch {
      setErrorMsg(copy.errorFallback);
    } finally {
      submittingLock.current = false;
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      data-testid="demo-enquiry-form"
      className="rounded-3xl border border-line bg-white p-6 sm:p-8 shadow-sm"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fp-name" className="block text-sm font-semibold text-ink">
            {copy.nameLabel}
          </label>
          <input
            id="fp-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={copy.namePlaceholder}
            className="mt-1.5 w-full rounded-xl border border-line bg-cream px-4 py-2.5 text-sm text-ink"
          />
        </div>

        <div>
          <label htmlFor="fp-email" className="block text-sm font-semibold text-ink">
            {copy.emailLabel}
          </label>
          <input
            id="fp-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={copy.emailPlaceholder}
            className="mt-1.5 w-full rounded-xl border border-line bg-cream px-4 py-2.5 text-sm text-ink"
          />
        </div>

        <div>
          <label htmlFor="fp-team-size" className="block text-sm font-semibold text-ink">
            {copy.teamSizeLabel}
          </label>
          <select
            id="fp-team-size"
            name="teamSize"
            value={teamSize}
            onChange={(e) => setTeamSize(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-line bg-cream px-4 py-2.5 text-sm text-ink"
          >
            {copy.teamSizeOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="fp-workflow-need" className="block text-sm font-semibold text-ink">
            {copy.workflowNeedLabel}
          </label>
          <select
            id="fp-workflow-need"
            name="workflowNeed"
            value={workflowNeed}
            onChange={(e) => setWorkflowNeed(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-line bg-cream px-4 py-2.5 text-sm text-ink"
          >
            {copy.workflowNeedOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="fp-message" className="block text-sm font-semibold text-ink">
          {copy.messageLabel}
        </label>
        <textarea
          id="fp-message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={copy.messagePlaceholder}
          className="mt-1.5 w-full rounded-xl border border-line bg-cream px-4 py-2.5 text-sm text-ink"
        />
      </div>

      <div className="mt-5 flex items-start gap-3">
        <input
          id="fp-consent"
          name="consentAccepted"
          type="checkbox"
          checked={consentAccepted}
          onChange={(e) => setConsentAccepted(e.target.checked)}
          className="mt-1 size-4 shrink-0 rounded border-line accent-forest"
        />
        <label htmlFor="fp-consent" className="text-sm leading-relaxed text-slate">
          {copy.consentLabel}
        </label>
      </div>

      {errorMsg && (
        <div
          role="alert"
          data-testid="enquiry-error"
          className="mt-5 rounded-xl border border-[#b42318]/40 bg-[#fef3f2] p-4 text-sm font-medium text-[#912018]"
        >
          {errorMsg}
        </div>
      )}

      {successInfo && (
        <div
          role="status"
          data-testid="enquiry-success"
          className="mt-5 rounded-xl border border-[#24570d]/35 bg-mint p-4 text-sm text-ink"
        >
          <p className="font-semibold text-[#1d4c0b]">{copy.successTitle}</p>
          <p className="mt-1 text-slate">{copy.successBody}</p>
          <p className="mt-2 font-mono text-xs text-forest">
            {copy.referenceLabel}: <span data-testid="enquiry-ref">{successInfo.referenceId}</span>
          </p>
        </div>
      )}

      <div className="mt-6">
        <button
          type="submit"
          disabled={submitting}
          data-testid="enquiry-submit"
          className="inline-flex items-center justify-center rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white hover:bg-forest-2 disabled:opacity-60 cursor-pointer transition"
        >
          {submitting ? copy.submittingLabel : copy.submitLabel}
        </button>
      </div>
    </form>
  );
}

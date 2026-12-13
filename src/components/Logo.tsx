export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-display text-xl font-semibold tracking-tight whitespace-nowrap ${className}`}>
      <svg viewBox="0 0 32 32" width="32" height="32" className="size-8 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="#0c2a22" />
        <rect x="7" y="17" width="4" height="8" rx="1.5" fill="#c8f051" opacity="0.6" />
        <rect x="14" y="12" width="4" height="13" rx="1.5" fill="#c8f051" opacity="0.82" />
        <rect x="21" y="7" width="4" height="18" rx="1.5" fill="#c8f051" />
      </svg>
      <span>FlowPilot</span>
    </span>
  );
}

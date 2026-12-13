import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  ariaLabel = "Breadcrumb",
  dark = false,
}: {
  items: BreadcrumbItem[];
  ariaLabel?: string;
  dark?: boolean;
}) {
  return (
    <nav aria-label={ariaLabel} className="mb-6">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-sm ${
          dark ? "text-[#cfe3d8]" : "text-slate"
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <span aria-hidden="true" className={dark ? "text-white/45" : "text-slate/50"}>
                  /
                </span>
              )}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`underline-offset-4 hover:underline ${
                    dark ? "text-lime hover:text-white" : "text-[#24570d] hover:text-forest"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined} className={dark ? "font-medium text-white" : "font-medium text-ink"}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "./cn";
import { Icon } from "./Icon";

type PageHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  /** Shows a "back" link above the title. */
  backHref?: string;
  backLabel?: string;
  /** Buttons aligned to the right of the title on wider screens. */
  actions?: ReactNode;
  className?: string;
};

/** Left-aligned page title block: one h1, one short description. */
export function PageHeader({
  title,
  description,
  backHref,
  backLabel = "Back",
  actions,
  className,
}: PageHeaderProps) {
  return (
    <header className={cn("mb-8", className)}>
      {backHref && (
        <Link
          href={backHref}
          className="-ml-2 mb-3 inline-flex min-h-11 items-center gap-1.5 rounded-control px-2 text-sm font-semibold text-brand hover:bg-brand-tint"
        >
          <Icon name="arrow-left" size={18} />
          {backLabel}
        </Link>
      )}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {title}
          </h1>
          {description && (
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-fg-muted">
              {description}
            </p>
          )}
        </div>
        {actions && <div className="flex shrink-0 gap-3">{actions}</div>}
      </div>
    </header>
  );
}

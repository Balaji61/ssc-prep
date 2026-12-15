import type { ReactNode } from "react";
import { cn } from "./cn";
import { Icon, type IconName } from "./Icon";

type EmptyStateProps = {
  icon?: IconName;
  title: string;
  /** What the person can do next. An empty screen is an invitation to act. */
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({
  icon = "info",
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "rounded-card border border-dashed border-line-strong bg-surface px-6 py-10 text-center",
        className,
      )}
    >
      <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-brand-tint text-brand">
        <Icon name={icon} size={24} />
      </span>
      <h2 className="mt-4 text-lg font-semibold text-ink">{title}</h2>
      {description && (
        <p className="mx-auto mt-2 max-w-md text-base leading-relaxed text-fg-muted">
          {description}
        </p>
      )}
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  );
}

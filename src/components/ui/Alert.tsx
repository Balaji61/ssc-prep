import type { ReactNode } from "react";
import { cn } from "./cn";
import { Icon, type IconName } from "./Icon";

export type AlertTone = "info" | "success" | "warning" | "error";

const TONES: Record<
  AlertTone,
  { box: string; icon: string; name: IconName }
> = {
  info: {
    box: "border-brand/25 bg-brand-tint",
    icon: "text-brand",
    name: "info",
  },
  success: {
    box: "border-correct/25 bg-correct-tint",
    icon: "text-correct",
    name: "check-circle",
  },
  warning: {
    box: "border-marked/60 bg-marked-tint",
    icon: "text-marked-ink",
    name: "alert-triangle",
  },
  error: {
    box: "border-wrong/25 bg-wrong-tint",
    icon: "text-wrong",
    name: "x-circle",
  },
};

type AlertProps = {
  tone?: AlertTone;
  title?: ReactNode;
  children?: ReactNode;
  /** Optional button or link, for example "Try again". */
  action?: ReactNode;
  className?: string;
};

/**
 * Errors should say what went wrong and what to do next, in plain words.
 * Errors and warnings are announced immediately (role=alert); the rest politely.
 */
export function Alert({
  tone = "info",
  title,
  children,
  action,
  className,
}: AlertProps) {
  const style = TONES[tone];

  return (
    <div
      role={tone === "error" || tone === "warning" ? "alert" : "status"}
      className={cn(
        "flex items-start gap-3 rounded-control border p-4",
        style.box,
        className,
      )}
    >
      <Icon name={style.name} size={22} className={cn("mt-0.5", style.icon)} />
      <div className="min-w-0 flex-1 text-base text-fg">
        {title && <p className="font-semibold">{title}</p>}
        {children && (
          <div className={cn(title ? "mt-1" : false, "leading-relaxed")}>{children}</div>
        )}
        {action && <div className="mt-3">{action}</div>}
      </div>
    </div>
  );
}

import type { HTMLAttributes } from "react";
import { cn } from "./cn";

export type BadgeTone = "neutral" | "brand" | "success" | "danger" | "marked";

const TONES: Record<BadgeTone, string> = {
  neutral: "bg-wash text-fg-muted",
  brand: "bg-brand-tint text-brand-strong",
  success: "bg-correct-tint text-correct",
  danger: "bg-wrong-tint text-wrong",
  marked: "bg-marked-tint text-marked-ink",
};

type BadgeProps = HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone };

/**
 * Use badges only when they carry information (a status that differs between
 * items). Do not put the same badge on every card.
 */
export function Badge({ tone = "neutral", className, ...rest }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold leading-none",
        TONES[tone],
        className,
      )}
      {...rest}
    />
  );
}

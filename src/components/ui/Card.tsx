import Link from "next/link";
import type { ComponentProps, HTMLAttributes } from "react";
import { cn } from "./cn";

type Padding = "none" | "sm" | "md" | "lg";
type Tone = "default" | "muted" | "brand";

const PADDING: Record<Padding, string> = {
  none: "",
  sm: "p-4",
  md: "p-5 sm:p-6",
  lg: "p-6 sm:p-8",
};

const TONE: Record<Tone, string> = {
  default: "border border-line bg-surface shadow-card",
  muted: "border border-line bg-wash",
  brand: "border border-brand/20 bg-brand-tint",
};

type CardStyleOptions = { padding?: Padding; tone?: Tone };

function cardStyles({ padding = "md", tone = "default" }: CardStyleOptions) {
  return cn("rounded-card", TONE[tone], PADDING[padding]);
}

type CardProps = HTMLAttributes<HTMLDivElement> & CardStyleOptions;

export function Card({ padding, tone, className, ...rest }: CardProps) {
  return <div className={cn(cardStyles({ padding, tone }), className)} {...rest} />;
}

type CardLinkProps = ComponentProps<typeof Link> & CardStyleOptions;

/** A whole card that is one link. Gets a border highlight on hover/focus. */
export function CardLink({ padding, tone, className, ...rest }: CardLinkProps) {
  return (
    <Link
      className={cn(
        "block transition-colors hover:border-brand active:border-brand",
        cardStyles({ padding, tone }),
        className,
      )}
      {...rest}
    />
  );
}

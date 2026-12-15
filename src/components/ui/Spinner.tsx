import { cn } from "./cn";

const SIZES = { sm: 16, md: 24, lg: 40 } as const;

type SpinnerProps = {
  size?: keyof typeof SIZES;
  /** Screen-reader text. Ignored when `decorative` is set. */
  label?: string;
  /** Use inside buttons or next to visible text, so it is not announced twice. */
  decorative?: boolean;
  className?: string;
};

export function Spinner({
  size = "md",
  label = "Loading",
  decorative = false,
  className,
}: SpinnerProps) {
  const px = SIZES[size];

  return (
    <svg
      viewBox="0 0 24 24"
      width={px}
      height={px}
      fill="none"
      className={cn(
        "shrink-0 animate-spin motion-reduce:animate-pulse",
        className,
      )}
      role={decorative ? undefined : "status"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? true : undefined}
      focusable="false"
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeWidth="3"
        opacity="0.25"
      />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

import { cn } from "./cn";

/** A grey placeholder block shown while content loads. Hidden from screen readers. */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-control bg-line motion-reduce:animate-none",
        className,
      )}
    />
  );
}

/** Several lines of placeholder text. The last line is shorter. */
export function SkeletonText({
  lines = 3,
  className,
}: {
  lines?: number;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={cn("space-y-2.5", className)}>
      {Array.from({ length: lines }, (_, index) => (
        <Skeleton
          key={index}
          className={cn("h-4", index === lines - 1 && lines > 1 && "w-2/3")}
        />
      ))}
    </div>
  );
}

/** Placeholder shaped like a Card with an icon, a title and two text lines. */
export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "rounded-card border border-line bg-surface p-5 shadow-card sm:p-6",
        className,
      )}
    >
      <Skeleton className="size-11" />
      <Skeleton className="mt-5 h-5 w-1/2" />
      <SkeletonText lines={2} className="mt-3" />
    </div>
  );
}

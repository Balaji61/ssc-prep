/**
 * Joins class names, skipping falsy values.
 *
 * Deliberately tiny (no clsx / tailwind-merge dependency). It does NOT resolve
 * conflicting Tailwind utilities: do not pass a class that fights a variant
 * (for example a different background on a primary Button). Add a new variant
 * instead.
 */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

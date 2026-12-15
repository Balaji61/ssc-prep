import type { HTMLAttributes } from "react";
import { cn } from "./cn";

/**
 * Page widths (one set for the whole site):
 *  - narrow  720px   reading and forms: questions, login, feedback
 *  - default 1120px  browse pages: home, practice, mock tests
 *  - wide    1280px  the test console (question + palette side by side)
 */
const SIZES = {
  narrow: "max-w-[720px]",
  default: "max-w-[1120px]",
  wide: "max-w-[1280px]",
} as const;

type ContainerProps = HTMLAttributes<HTMLElement> & {
  size?: keyof typeof SIZES;
  as?: "div" | "main" | "section" | "header" | "footer" | "nav";
};

export function Container({
  size = "default",
  as: Tag = "div",
  className,
  ...rest
}: ContainerProps) {
  return (
    <Tag
      className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", SIZES[size], className)}
      {...rest}
    />
  );
}

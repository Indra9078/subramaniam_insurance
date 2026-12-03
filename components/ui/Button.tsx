import Link from "next/link";
import clsx from "clsx";
import type { ReactNode } from "react";

type Variant = "primary" | "light" | "dark" | "outline" | "outlineLight";

/** Frosted-glass buttons. `light` and `outline` are frost on a light page; `outlineLight` is clear glass for dark bands. */
const variants: Record<Variant, string> = {
  primary: "gb gb-ember",
  light: "gb",
  dark: "gb gb-dark",
  outline: "gb",
  outlineLight: "gb gb-clear",
};

type ButtonProps = {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
};

export function Button({
  href,
  variant = "primary",
  children,
  className,
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={clsx(
        "rounded-full px-7 text-base font-semibold",
        variants[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}

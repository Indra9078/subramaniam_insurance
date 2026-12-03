"use client";

import Link from "next/link";
import { Suspense, type ComponentProps } from "react";
import { usePathname, useRouter } from "next/navigation";

/**
 * Glass "back" button. Goes to the page the visitor came from on this site,
 * otherwise to the parent section (the link works without JavaScript too).
 * Renders nothing on top-level pages (home and the admin dashboard).
 */
function Inner({
  label,
  root,
  tone = "dark",
  className = "",
}: {
  label: string;
  /** Top-level path where the button is hidden, e.g. `/en` or `/admin`. */
  root: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  const path = usePathname();
  const router = useRouter();
  const trimmed = path.replace(/\/+$/, "");
  if (!trimmed || trimmed === root) return null;
  const parent = trimmed.slice(0, trimmed.lastIndexOf("/")) || "/";
  if (parent === "/") return null;

  return (
    <Link
      href={parent}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        try {
          if (document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1) {
            e.preventDefault();
            router.back();
          }
        } catch {
          /* fall back to the parent link */
        }
      }}
      className={`gb ${tone === "dark" ? "gb-clear" : "gb-dark"} self-start rounded-full px-4 text-sm ${className}`}
    >
      <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12.5 4 6.5 10l6 6" />
      </svg>
      {label}
    </Link>
  );
}

/** Suspense wrapper: the current path is runtime data. */
export function BackButton(props: ComponentProps<typeof Inner>) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}

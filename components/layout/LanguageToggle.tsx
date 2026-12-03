"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const options = [
  { code: "en", label: "EN" },
  { code: "ta", label: "தமிழ்" },
] as const;

/** Switches between /en/... and /ta/... on the same page. */
export function LanguageToggle({
  lang,
  label,
  tone = "dark",
}: {
  lang: string;
  label: string;
  tone?: "dark" | "light";
}) {
  const pathname = usePathname() ?? `/${lang}`;
  const rest = pathname.replace(/^\/(en|ta)(?=\/|$)/, "");

  return (
    <div role="group" aria-label={label} className={clsx("seg", tone === "dark" && "seg-dark")}>
      {options.map(({ code, label: text }) => (
        <Link
          key={code}
          href={`/${code}${rest}`}
          hrefLang={code}
          lang={code}
          aria-current={code === lang ? "true" : undefined}
          className="px-3 text-sm sm:px-4"
        >
          {text}
        </Link>
      ))}
    </div>
  );
}

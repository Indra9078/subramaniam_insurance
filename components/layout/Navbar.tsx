"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import clsx from "clsx";
import { LanguageToggle } from "./LanguageToggle";
import type { Dictionary } from "@/app/[lang]/dictionaries";

type NavbarProps = {
  lang: string;
  nav: Dictionary["nav"];
};

/** Dark navbar for use over the purple hero. Links collapse into a menu on phones. */
export function Navbar({ lang, nav }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() ?? "";

  const links = [
    { href: `/${lang}/insurance`, label: nav.insurance },
    { href: `/${lang}/real-estate`, label: nav.realEstate },
    { href: `/${lang}/about`, label: nav.about },
    { href: `/${lang}/contact`, label: nav.contact },
    { href: `/${lang}/account`, label: nav.account },
  ];
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="relative z-20">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 px-5 py-5 md:px-8">
        <Link
          href={`/${lang}`}
          className="font-display text-xl font-bold text-white md:text-[22px]"
        >
          A. Subramaniam
        </Link>

        <nav aria-label="Main" className="seg seg-dark hidden lg:inline-flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={isActive(l.href) ? "page" : undefined} className="text-[15px]">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <LanguageToggle lang={lang} label={nav.language} />
          <Link
            href={`/${lang}/contact`}
            className="gb gb-ember hidden rounded-full px-5 text-[15px] font-semibold sm:inline-flex"
          >
            {nav.call}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={nav.menu}
            className="gb gb-clear h-[var(--tap)] w-[var(--tap)] rounded-full p-0 lg:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="glass-panel glass-panel-dark mx-5 mb-2 flex flex-col gap-1 rounded-[28px] p-3 lg:hidden"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={clsx(
                "flex min-h-[var(--tap)] items-center rounded-2xl px-4 text-base font-medium text-iris-50 transition-colors hover:bg-white/10",
                isActive(l.href) && "bg-white/20 font-semibold",
              )}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href={`/${lang}/contact`}
            onClick={() => setOpen(false)}
            className="gb gb-ember mt-1 flex rounded-2xl px-4 text-base font-semibold"
          >
            {nav.call}
          </Link>
        </nav>
      )}
    </header>
  );
}

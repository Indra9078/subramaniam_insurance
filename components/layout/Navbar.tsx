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
  ];
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="relative z-20">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-2 px-3 py-4 sm:gap-3 sm:px-5 sm:py-5 md:px-8">
        <Link
          href={`/${lang}`}
          className="min-w-0 font-display text-[15px] font-bold leading-tight text-white sm:text-xl md:text-[22px]"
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

        <div className="flex shrink-0 items-center gap-1 sm:gap-2 md:gap-3">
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
            className="hdr-icon gb gb-clear h-[var(--tap)] w-[var(--tap)] rounded-full p-0 lg:hidden"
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
          <Link
            href={`/${lang}/account`}
            aria-label={nav.account}
            title={nav.account}
            aria-current={isActive(`/${lang}/account`) ? "page" : undefined}
            className="hdr-icon gb gb-clear h-[var(--tap)] w-[var(--tap)] rounded-full p-0"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c1.2-3.6 4.2-5.5 8-5.5s6.8 1.9 8 5.5" />
            </svg>
          </Link>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="glass-panel glass-panel-dark mx-3 mb-2 flex flex-col sm:mx-5 gap-1 rounded-[28px] p-3 lg:hidden"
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

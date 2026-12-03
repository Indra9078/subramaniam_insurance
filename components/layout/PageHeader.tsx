import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { BackButton } from "@/components/ui/BackButton";
import { Navbar } from "@/components/layout/Navbar";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { jsonLd } from "@/lib/meta";
import { siteUrl } from "@/lib/whatsapp";

type Crumb = { href?: string; label: string };

/** Purple header band for inner pages: navbar, breadcrumb, eyebrow, title and intro. */
export function PageHeader({
  lang,
  dict,
  crumbs,
  eyebrow,
  title,
  sub,
  children,
  bg,
  bgTone = "blue",
}: {
  lang: string;
  dict: Dictionary;
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  sub?: string;
  children?: ReactNode;
  /** Optional photo background (path under /public), softened and tinted for readability. */
  bg?: string;
  bgTone?: "blue" | "teal" | "warm" | "indigo";
}) {
  const trail: Crumb[] = [{ href: `/${lang}`, label: dict.common.home }, ...crumbs];
  const base = siteUrl();
  const breadcrumbs = base
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: trail.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.label,
          ...(c.href ? { item: `${base}${c.href}` } : {}),
        })),
      }
    : null;
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-iris-900 via-iris-800 to-iris-950 text-iris-50">
      {bg ? (
        <>
          <Image src={bg} alt="" fill priority sizes="100vw" className="pointer-events-none select-none scale-105 object-cover object-[68%_30%] blur-[2px]" />
          <div
            className={
              bgTone === "indigo"
                ? "pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0d0b2e]/88 via-[#1c1a5a]/70 to-[#2a2670]/40 lg:bg-gradient-to-r lg:from-[#0d0b2e]/92 lg:via-[#1c1a5a]/55 lg:to-[#2a2670]/0"
                : bgTone === "warm"
                ? "pointer-events-none absolute inset-0 bg-gradient-to-b from-[#2b1206]/85 via-[#5a2a0e]/68 to-[#8a4a16]/35 lg:bg-gradient-to-r lg:from-[#2b1206]/92 lg:via-[#5a2a0e]/58 lg:to-[#8a4a16]/0"
                : bgTone === "teal"
                ? "pointer-events-none absolute inset-0 bg-gradient-to-b from-[#03231f]/85 via-[#07403a]/70 to-[#0a5a50]/40 lg:bg-gradient-to-r lg:from-[#03231f]/92 lg:via-[#07403a]/55 lg:to-[#0a5a50]/0"
                : "pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06223f]/85 via-[#0a3a6b]/70 to-[#0b4a85]/45 lg:bg-gradient-to-r lg:from-[#06223f]/90 lg:via-[#0a3a6b]/55 lg:to-[#0b4a85]/5"
            }
          />
        </>
      ) : (
        <>
          <Image src="/images/hero-bg-small.jpg" alt="" fill sizes="100vw" className="pointer-events-none select-none object-cover opacity-30" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-iris-950/90 via-iris-900/60 to-iris-900/20" />
        </>
      )}
      <div className="pointer-events-none absolute -left-32 -top-24 size-[460px] animate-drift rounded-full bg-[radial-gradient(circle,rgba(142,124,255,.5),transparent_65%)]" />
      <div className="pointer-events-none absolute -right-28 top-10 size-[420px] animate-drift rounded-full bg-[radial-gradient(circle,rgba(242,96,43,.28),transparent_65%)] [animation-direction:reverse] [animation-duration:18s]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:32px_32px] opacity-40" />

      {breadcrumbs && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbs)} />}
      <Navbar lang={lang} nav={dict.nav} />

      <div id="content" tabIndex={-1} className="relative mx-auto flex max-w-[1240px] scroll-mt-4 flex-col gap-4 px-5 pb-7 pt-4 outline-none md:px-8 md:pb-10 md:pt-8">
        <BackButton label={dict.common.back} root={`/${lang}`} />
        <nav aria-label={dict.common.breadcrumb}>
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-iris-200">
            {trail.map((c, i) => {
              const last = i === trail.length - 1;
              return (
                <li key={`${c.label}-${i}`} className="flex items-center gap-2">
                  {c.href && !last ? (
                    <Link href={c.href} className="underline-offset-4 hover:text-white hover:underline">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current={last ? "page" : undefined} className="text-iris-50">
                      {c.label}
                    </span>
                  )}
                  {!last && <span aria-hidden="true">/</span>}
                </li>
              );
            })}
          </ol>
        </nav>
        <p className="text-sm font-semibold uppercase tracking-wider text-ember-soft">
          {eyebrow}
        </p>
        <h1 className="max-w-4xl font-display text-[1.75rem] font-bold leading-[1.08] tracking-tight text-white sm:text-[2.125rem] lg:text-[2.5rem]">
          {title}
        </h1>
        {sub && (
          <p className="max-w-2xl text-base leading-6 text-iris-100/90 md:text-base">{sub}</p>
        )}
        {children}
      </div>
    </div>
  );
}

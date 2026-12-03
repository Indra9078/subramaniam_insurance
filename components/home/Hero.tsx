import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { OrbitHero } from "@/components/hero/OrbitHero";
import { Button } from "@/components/ui/Button";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { site } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";
import type { Dictionary } from "@/app/[lang]/dictionaries";

export function Hero({ lang, dict }: { lang: string; dict: Dictionary }) {
  const { hero } = dict;
  return (
    <div className="relative flex min-h-[calc(100svh-8.75rem)] flex-col overflow-hidden bg-[#0a3a6b] text-iris-50 md:min-h-[calc(100svh-4.5rem)] lg:h-[calc(100svh-4.5rem)] lg:min-h-[600px]">
      {/* Ice-blue marketing background (public/images/hero-ice.webp), softened with a slight blur and a navy scrim so the text stays readable. */}
      <Image
        src="/images/hero-ice.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none select-none object-cover object-[72%_center] blur-[2px] scale-105 lg:object-center"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06223f]/80 via-[#0a3a6b]/70 to-[#0b4a85]/60 lg:bg-gradient-to-r lg:from-[#06223f]/90 lg:via-[#0a3a6b]/60 lg:to-[#0b4a85]/10" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#06223f]/70 to-transparent" />
      <div className="pointer-events-none absolute -left-32 -top-20 size-[520px] animate-drift rounded-full bg-[radial-gradient(circle,rgba(120,200,255,.4),transparent_65%)]" />
      <div className="pointer-events-none absolute -right-24 top-44 size-[620px] animate-drift rounded-full bg-[radial-gradient(circle,rgba(242,96,43,.18),transparent_65%)] [animation-direction:reverse] [animation-duration:18s]" />

      <Navbar lang={lang} nav={dict.nav} />

      <div id="content" tabIndex={-1} className="relative mx-auto flex w-full max-w-[1240px] flex-1 flex-col items-center justify-center gap-10 px-5 pb-8 pt-4 outline-none md:px-8 md:pb-10 lg:min-h-0 lg:flex-row lg:gap-12 lg:pb-6 lg:pt-2">
        <div className="flex min-w-0 flex-col gap-[clamp(.75rem,2.6svh,2rem)] lg:flex-1 lg:gap-[clamp(.75rem,2.2vh,1.75rem)]">
          <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-iris-200/35 bg-white/10 px-4 py-2 text-sm font-medium text-iris-100">
            <span className="size-2 shrink-0 rounded-full bg-ember-soft shadow-[0_0_10px_#ff8a5b]" />
            {hero.eyebrow}
          </div>
          <h1 className="font-display text-[clamp(2.1rem,5.4svh,2.5rem)] font-bold leading-[1.08] tracking-tight text-white sm:text-[clamp(2.75rem,6svh,3.75rem)] lg:text-[clamp(2.5rem,7.2vh,4.5rem)]">
            {hero.titleA} <span className="gradient-text">{hero.titleB}</span>
          </h1>
          <p className="max-w-xl text-base leading-7 text-iris-100/90 md:text-lg lg:text-[clamp(.95rem,2.1vh,1.125rem)] lg:leading-relaxed">
            {hero.sub}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3.5">
            <Button href={site.phoneHref}>{hero.btnInsurance}</Button>
            <Button href={site.phoneHref} variant="light">
              {hero.btnProperty}
            </Button>
            <Button href={waLink(dict.whatsappText.general)} variant="outlineLight" className="max-md:hidden">
              {hero.btnWhatsapp}
            </Button>
          </div>
          <ul className="grid max-w-xl grid-cols-3 [@media(max-height:780px)]:max-md:hidden gap-2.5 sm:gap-3">
            {dict.why.stats.map((label, i) => (
              <li key={label} className="rounded-[18px] border border-iris-200/30 bg-white/10 p-3 backdrop-blur-sm sm:p-4">
                <div className="font-display text-xl font-bold text-white sm:text-3xl">
                  <PlaceholderTag tone="dark">{["[00]+", "[000]+", "[00]+"][i]}</PlaceholderTag>
                </div>
                <div className="mt-1.5 text-[11px] leading-snug text-iris-100 sm:text-sm">{label}</div>
              </li>
            ))}
          </ul>
          <p className="text-sm text-iris-200 max-md:hidden">
            {hero.phone}{" "}
            <a href={site.phoneHref} className="font-semibold text-white underline-offset-4 hover:underline">
              {site.phoneDisplay}
            </a>
          </p>
        </div>

        <div className="hidden w-full max-w-[540px] flex-1 lg:block lg:max-w-[min(540px,calc(100svh-12rem))]">
          <OrbitHero coreLabel={dict.orbit.core} label={dict.orbit.label} />
        </div>
      </div>
    </div>
  );
}

/** Orbit shown under the marquee on phones and tablets, so the first screen is just the hero text and the marquee. */
export function HeroOrbitStrip({ dict }: { dict: Dictionary }) {
  return (
    <div className="relative overflow-hidden bg-[#0a3a6b] px-5 py-10 text-iris-50 md:px-8 md:py-14 lg:hidden">
      <Image src="/images/hero-ice.webp" alt="" fill sizes="100vw" className="pointer-events-none select-none object-cover object-[72%_center] blur-[2px] scale-105" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06223f]/80 via-[#0a3a6b]/70 to-[#0b4a85]/60" />
      <div className="relative mx-auto w-full max-w-[540px]">
        <OrbitHero coreLabel={dict.orbit.core} label={dict.orbit.label} />
      </div>
    </div>
  );
}

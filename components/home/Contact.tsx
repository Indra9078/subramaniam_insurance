import { Button } from "@/components/ui/Button";
import { LeadForm } from "@/components/forms/LeadForm";
import { site } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";
import type { Dictionary } from "@/app/[lang]/dictionaries";

/** Contact section with the call-back form (home and contact pages). */
export function Contact({ lang, dict }: { lang: string; dict: Dictionary }) {
  const c = dict.contact;
  const wa = waLink(dict.whatsappText.general);
  return (
    <section
      id="contact"
      className="mx-auto flex w-full max-w-[1240px] scroll-mt-4 flex-col gap-4 px-5 py-7 md:px-8 md:py-12 lg:flex-row lg:gap-6"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <h2 className="font-display text-[1.5rem] font-bold leading-[1.1] tracking-tight md:text-[1.875rem]">
          {c.title}
        </h2>
        <p className="text-base leading-6 text-muted md:text-base">{c.sub}</p>
        <div className="flex flex-wrap gap-3">
          <Button href={site.phoneHref} variant="dark">
            {c.call}
            <span className="ml-2.5">{site.phoneDisplay}</span>
          </Button>
          <Button href={wa}>{c.whatsapp}</Button>
        </div>
        <p className="text-sm leading-8 text-muted">
          {c.office} <span className="font-semibold text-ink">{c.address}</span>{" "}
          <a href={site.mapsHref} target="_blank" rel="noopener" className="font-semibold text-ember underline underline-offset-2">{c.mapOpen}</a>
          <br />
          {c.hours} <span className="font-semibold text-ink">{c.hoursValue}</span>
        </p>
      </div>

      <div className="min-w-0 flex-1 rounded-[1.75rem] border border-line bg-white p-5 shadow-[0_30px_60px_rgba(43,35,80,.12)] md:p-6">
        <LeadForm kind="callback" lang={lang} dict={dict} waHref={wa} />
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "../dictionaries";
import { PageHeader } from "@/components/layout/PageHeader";
import { Footer } from "@/components/layout/Footer";
import { Contact } from "@/components/home/Contact";
import { PageFaq } from "@/components/ui/PageFaq";
import { Button } from "@/components/ui/Button";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { site } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";
import { pageMetadata } from "@/lib/meta";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = await getDictionary(lang);
  return pageMetadata(lang, "/contact", d.contactPage.metaTitle, d.contactPage.metaDesc);
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const cp = dict.contactPage;
  const c = dict.contact;

  const channels = [
    { t: c.call, d: cp.callD, v: site.phoneDisplay, href: site.phoneHref, cls: "bg-[#ffe9df]", ph: false },
    { t: c.whatsapp, d: cp.whatsappD, v: site.phoneDisplay, href: waLink(dict.whatsappText.general), cls: "bg-[#e7f5ec]", ph: false },
    { t: cp.email, d: cp.emailD, v: site.email, href: `mailto:${site.email}`, cls: "bg-iris-100", ph: false },
    { t: cp.visit, d: cp.visitD, v: c.address, href: site.mapsHref, cls: "bg-[#fff3cf]", ph: false },
  ];

  return (
    <>
      <main id="main" className="flex flex-1 flex-col">
      <PageHeader
        lang={lang}
        dict={dict}
        crumbs={[{ label: dict.nav.contact }]}
        eyebrow={cp.eyebrow}
        title={cp.title}
        sub={cp.sub}
        bg="/images/contact-bg.webp"
        bgTone="warm"
      />
      <div className="flex-1">
        <section className="mx-auto w-full max-w-[1240px] px-5 pt-9 md:px-8 md:pt-14">
          <h2 className="font-display text-[1.5rem] font-bold leading-tight tracking-tight md:text-[1.875rem]">
            {cp.channelsTitle}
          </h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((ch) => (
              <li key={ch.t} className={`relative flex flex-col gap-2 rounded-[1.75rem] p-6 transition-transform duration-300 hover:-translate-y-2 ${ch.cls}`}>
                <h3 className="font-display text-xl font-bold">
                  {ch.href ? (
                    <a href={ch.href} className="after:absolute after:inset-0 after:content-['']">
                      {ch.t}
                    </a>
                  ) : (
                    ch.t
                  )}
                </h3>
                <p className="text-[15px] text-muted">{ch.d}</p>
                <p className="mt-1 break-words text-sm">
                  {ch.ph ? (
                    <PlaceholderTag className="!rounded-xl">{ch.v}</PlaceholderTag>
                  ) : (
                    <span className="font-semibold">{ch.v}</span>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <Contact lang={lang} dict={dict} />

        <section className="mx-auto w-full max-w-[1240px] px-5 pb-10 md:px-8 md:pb-16">
          <h2 className="font-display text-[1.5rem] font-bold leading-tight tracking-tight md:text-[1.875rem]">
            {cp.mapTitle}
          </h2>
          <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_340px]">
            <div className="h-72 overflow-hidden rounded-[2rem] border border-white/70 shadow-[0_14px_36px_rgba(60,40,120,.12)] md:h-96">
              <iframe
                title={cp.mapFrame}
                src={site.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="size-full border-0"
              />
            </div>
            <div className="flex flex-col gap-4 rounded-[1.75rem] border border-line bg-white p-6">
              <h3 className="font-display text-xl font-bold">{cp.hoursTitle}</h3>
              <dl className="flex flex-col gap-2 text-[15px]">
                {cp.days.map(([day, time]) => (
                  <div key={day} className="flex justify-between gap-3">
                    <dt className="text-muted">{day}</dt>
                    <dd className="font-semibold">{time}</dd>
                  </div>
                ))}
              </dl>
              <Button href={site.mapsHref} variant="outline" className="mt-1 self-start">
                {c.mapOpen}
              </Button>
            </div>
          </div>
        </section>
      </div>
      <PageFaq lang={lang} title={dict.pageFaq.title} categories={["general"]} />
      </main>
      <Footer lang={lang} dict={dict} />
    </>
  );
}

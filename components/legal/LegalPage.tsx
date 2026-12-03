import { PageHeader } from "@/components/layout/PageHeader";
import { Footer } from "@/components/layout/Footer";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import type { Dictionary } from "@/app/[lang]/dictionaries";

/** Shared layout for the privacy policy and terms. Text is a draft until approved. */
export function LegalPage({
  lang,
  dict,
  doc,
}: {
  lang: string;
  dict: Dictionary;
  doc: Dictionary["legal"]["privacy"];
}) {
  const l = dict.legal;
  return (
    <>
      <main id="main" className="flex flex-1 flex-col">
      <PageHeader
        lang={lang}
        dict={dict}
        crumbs={[{ label: doc.title }]}
        eyebrow={`${l.updated}: ${l.updatedPh}`}
        title={doc.title}
      />
      <div className="flex-1">
        <article className="mx-auto flex w-full max-w-[820px] flex-col gap-4 px-5 py-7 md:px-8 md:py-10">
          <PlaceholderTag block>{l.draftNote}</PlaceholderTag>
          {doc.sections.map((s, i) => (
            <section key={s.h} className="flex flex-col gap-3">
              <h2 className="font-display text-lg font-bold md:text-[1.3125rem]">
                {i + 1}. {s.h}
              </h2>
              <p className="text-base leading-6 text-muted">{s.p}</p>
            </section>
          ))}
        </article>
      </div>
</main>
      <Footer lang={lang} dict={dict} />
    </>
  );
}

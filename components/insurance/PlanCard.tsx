import Image from "next/image";
import Link from "next/link";
import { PlanCover } from "@/components/insurance/PlanCover";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import type { Plan } from "@/lib/types";
import type { Dictionary, Locale } from "@/app/[lang]/dictionaries";

/** One insurance plan card. Sample plans glow as placeholders. */
export function PlanCard({ lang, plan, dict }: { lang: Locale; plan: Plan; dict: Dictionary }) {
  const name = plan.name[lang];
  return (
    <article className="group relative flex overflow-hidden rounded-[1.25rem] border border-line bg-white transition-transform duration-300 sm:flex-col sm:rounded-[1.5rem] sm:hover:-translate-y-1.5">
      <div className="relative w-20 shrink-0 self-stretch min-[360px]:w-24 min-[400px]:w-28 sm:h-40 sm:w-auto sm:self-auto md:h-44">
        {plan.image ? (
          <Image src={plan.image} alt={name} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
        ) : (
          <PlanCover category={plan.category} className="h-full" />
        )}
        <span className="absolute left-3 top-3 hidden rounded-full sm:block bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-iris-900">
          {dict.plans.categories[plan.category]}
        </span>
        {plan.isSample && (
          <span className="absolute right-2 top-2">
            <PlaceholderTag>{dict.common.sample}</PlaceholderTag>
          </span>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 p-3.5 sm:gap-2 sm:p-5">
        {plan.insurer && <p className="text-xs font-semibold uppercase tracking-wider text-ember">{plan.insurer}</p>}
        <h3 className="font-display text-[1.0625rem] font-bold leading-snug sm:text-lg md:text-lg">
          <Link href={`/${lang}/insurance/plans/${plan.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {name}
          </Link>
        </h3>
        <p className="line-clamp-2 text-sm leading-[1.55] text-muted sm:line-clamp-none sm:text-[15px]">{plan.summary[lang]}</p>
        <span aria-hidden="true" className="mt-auto pt-0.5 text-sm font-semibold text-ember sm:pt-2 sm:text-base">
          {dict.plans.view} →
        </span>
      </div>
    </article>
  );
}

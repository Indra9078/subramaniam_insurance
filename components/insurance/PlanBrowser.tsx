"use client";

import { useState } from "react";
import { PlanCard } from "@/components/insurance/PlanCard";
import { audiences, planAudiences, type Audience } from "@/lib/plan-audience";
import { planCategories, type Plan, type PlanCategory } from "@/lib/types";
import type { Dictionary, Locale } from "@/app/[lang]/dictionaries";

const PAGE = 9;

/** Plan grid with category filter chips. */
export function PlanBrowser({
  lang,
  plans,
  dict,
  lockCategory,
}: {
  lang: Locale;
  plans: Plan[];
  dict: Dictionary;
  /** Show one category only (used on the insurance category pages). */
  lockCategory?: PlanCategory;
}) {
  const [cat, setCat] = useState<PlanCategory | "all">("all");
  const [insurer, setInsurer] = useState("all");
  const [who, setWho] = useState<Audience | "all">("all");
  const pool = lockCategory ? plans.filter((p) => p.category === lockCategory) : plans;
  const present = planCategories.filter((c) => pool.some((p) => p.category === c));
  const inCat = pool.filter((p) => cat === "all" || p.category === cat);
  const insurers = [...new Set(inCat.map((p) => p.insurer))];
  const audiencesPresent = audiences.filter((a) => inCat.some((p) => planAudiences(p).includes(a)));
  const shown = inCat.filter(
    (p) => (insurer === "all" || p.insurer === insurer) && (who === "all" || planAudiences(p).includes(who)),
  );
  const pa = dict.plans;
  const [limit, setLimit] = useState(PAGE);
  const visible = shown.slice(0, limit);

  return (
    <div className="flex flex-col gap-7">
      {!lockCategory && (
        <div className="seg max-w-full self-start" role="group" aria-label={pa.title}>
          <button type="button" aria-pressed={cat === "all"} onClick={() => { setCat("all"); setInsurer("all"); setLimit(PAGE); }} className="text-sm">
            {pa.all} ({plans.length})
          </button>
          {present.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => { setCat(c); setInsurer("all"); setLimit(PAGE); }} className="text-sm">
              {pa.categories[c]} ({plans.filter((p) => p.category === c).length})
            </button>
          ))}
        </div>
      )}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        {insurers.length > 1 && (
          <div className="flex max-w-full min-w-0 flex-wrap items-center gap-2.5">
            <span className="text-sm font-semibold text-muted">{pa.insurer}</span>
            <div className="seg max-w-full" role="group" aria-label={pa.insurer}>
              <button type="button" aria-pressed={insurer === "all"} onClick={() => { setInsurer("all"); setLimit(PAGE); }} className="text-sm">{pa.allInsurers}</button>
              {insurers.map((i) => (
                <button key={i} type="button" aria-pressed={insurer === i} onClick={() => { setInsurer(i); setLimit(PAGE); }} className="text-sm">{i}</button>
              ))}
            </div>
          </div>
        )}
        {audiencesPresent.length > 1 && (
          <div className="flex max-w-full min-w-0 flex-wrap items-center gap-2.5">
            <span className="text-sm font-semibold text-muted">{pa.audienceLabel}</span>
            <div className="seg max-w-full" role="group" aria-label={pa.audienceLabel}>
              <button type="button" aria-pressed={who === "all"} onClick={() => { setWho("all"); setLimit(PAGE); }} className="text-sm">{pa.audience.all}</button>
              {audiencesPresent.map((a) => (
                <button key={a} type="button" aria-pressed={who === a} onClick={() => { setWho(a); setLimit(PAGE); }} className="text-sm">{pa.audience[a]}</button>
              ))}
            </div>
          </div>
        )}
      </div>
      {shown.length === 0 && <p className="text-muted">{pa.noMatch}</p>}
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {visible.map((p) => (
          <PlanCard key={p.id} lang={lang} plan={p} dict={dict} />
        ))}
      </div>
      {shown.length > limit && (
        <button type="button" onClick={() => setLimit((n) => n + PAGE)} className="gb gb-dark self-center rounded-full px-6 text-sm font-semibold">
          {pa.more} ({shown.length - limit})
        </button>
      )}
    </div>
  );
}

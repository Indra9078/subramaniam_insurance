import type { Dictionary } from "@/app/[lang]/dictionaries";

const dots = ["bg-ember", "bg-iris-500", "bg-ink"];

export function HowItWorks({ dict }: { dict: Dictionary }) {
  const h = dict.how;
  return (
    <section className="mx-auto w-full max-w-[1240px] px-5 py-6 md:px-8 md:py-12">
      <h2 className="font-display text-[1.5rem] font-bold leading-[1.1] tracking-tight md:text-[1.875rem]">
        {h.title}
      </h2>
      <ol className="relative mt-4 grid gap-3 md:mt-10 md:grid-cols-3 md:gap-7">
        {h.steps.map((step, i) => (
          <li key={step.t} className="relative grid grid-cols-[auto_1fr] items-start gap-x-3.5 gap-y-1 md:flex md:flex-col md:gap-3.5">
            <span
              className={`row-span-2 flex size-11 items-center justify-center rounded-full font-display text-lg font-bold text-white shadow-[0_0_0_5px_#f4f2ee] md:row-span-1 md:size-[68px] md:text-[26px] md:shadow-[0_0_0_8px_#f4f2ee] ${dots[i]}`}
            >
              {i + 1}
            </span>
            {/* Dashed connector from this step's circle to the next one (desktop only, never after the last). */}
            {i < h.steps.length - 1 && (
              <span aria-hidden="true" className="step-line absolute left-[84px] top-[32px] hidden h-[3px] w-[calc(100%-100px+1.75rem)] md:block" />
            )}
            <h3 className="font-display text-lg font-bold md:text-[1.3125rem]">{step.t}</h3>
            <p className="text-[15px] leading-[1.55] text-muted md:text-base">{step.d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

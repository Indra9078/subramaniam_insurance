"use client";

import Link from "next/link";
import { OPEN_EVENT } from "@/components/assistant/AssistantLauncher";

type Props = {
  label: string;
  call: string;
  whatsapp: string;
  enquire: string;
  assistant: string;
  phoneHref: string;
  waHref: string;
  contactHref: string;
};

const icon = "size-[22px]";
const item =
  "flex min-h-[var(--tap)] flex-1 flex-col items-center justify-center gap-0.5 rounded-[22px] px-1 text-[11px] font-semibold leading-tight text-ink transition-transform active:scale-95";

/** Floating frosted-glass quick-contact dock, phones only. Sizes follow --tap. */
export function MobileDock(p: Props) {
  return (
    <nav aria-label={p.label} className="dock-safe fixed inset-x-3 bottom-3 z-30 md:hidden">
      <div className="glass-panel mx-auto flex max-w-md items-stretch gap-1 rounded-[28px] p-1.5">
        <a href={p.phoneHref} className={item}>
          <svg aria-hidden="true" viewBox="0 0 24 24" className={icon} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
          </svg>
          <span>{p.call}</span>
        </a>
        <a href={p.waHref} target="_blank" rel="noopener" className={`${item} text-[#14602f]`}>
          <svg aria-hidden="true" viewBox="0 0 24 24" className={icon} fill="currentColor">
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3Z" />
          </svg>
          <span>{p.whatsapp}</span>
        </a>
        <Link href={p.contactHref} className={item}>
          <svg aria-hidden="true" viewBox="0 0 24 24" className={icon} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 5h16v11H9l-5 4V5Z" />
          </svg>
          <span>{p.enquire}</span>
        </Link>
        <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} className={`${item} gb-ember-text`}>
          <svg aria-hidden="true" viewBox="0 0 24 24" className={icon} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3l1.8 4.6L18 9l-4.2 1.4L12 15l-1.8-4.6L6 9l4.2-1.4L12 3Zm6 11 .9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9L18 14Z" />
          </svg>
          <span>{p.assistant}</span>
        </button>
      </div>
    </nav>
  );
}

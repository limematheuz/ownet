import { useState } from "react";
import { ArrowUpRight, Clock, HelpCircle, Phone, Plus } from "lucide-react";
import { BUSINESS } from "@/data/business";
import type { Dictionary } from "@/i18n/types";

export function FaqSection({ dict }: { dict: Dictionary }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 sm:py-22"
    >
      <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-wise-bright/50 px-3.5 py-1.5 text-xs font-bold text-wise-forest">
              <HelpCircle className="size-3.5" aria-hidden="true" />
              <span>{dict.faqSection.eyebrow}</span>
            </span>
            <h2 className="font-display text-3xl leading-tight font-extrabold tracking-tight text-wise-forest sm:text-4xl">
              {dict.faqSection.title}
            </h2>
            <p className="text-base leading-relaxed text-muted">
              {dict.faqSection.subtitle}
            </p>
          </div>

          {/* Direct Help Card filling left column naturally */}
          <div className="ownet-card space-y-4 rounded-[28px] bg-surface p-6">
            <div className="tabular-nums inline-flex items-center gap-1.5 rounded-full bg-stone px-3 py-1 text-xs font-bold text-wise-forest">
              <Clock className="size-3.5 text-wise-leaf" aria-hidden="true" />
              <span>{BUSINESS.hoursDisplay}</span>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-display text-xl font-extrabold text-wise-forest">
                {dict.faqSection.contactCard.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                {dict.faqSection.contactCard.body}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href="#reservar"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-wise-forest px-5 py-2.5 text-xs font-bold text-wise-bright transition-colors hover:bg-wise-forest-soft sm:text-sm"
              >
                <span>{dict.faqSection.contactCard.ctaBook}</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS.phoneHref}
                className="tabular-nums inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-stone px-4 py-2.5 text-xs font-bold text-wise-forest transition-colors hover:bg-wise-bright"
              >
                <Phone className="size-3.5 text-wise-leaf" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-3.5 lg:col-span-7">
          {dict.faqSection.items.map((faq, idx) => (
            <details
              key={faq.question}
              name="ownet-faq"
              open={openIdx === idx}
              onToggle={(e) => {
                const isOpen = (e.currentTarget as HTMLDetailsElement).open;
                setOpenIdx((prev) =>
                  isOpen ? idx : prev === idx ? null : prev
                );
              }}
              className="ownet-card ownet-faq-item group overflow-hidden rounded-[22px] border border-border-subtle bg-surface transition-colors open:bg-wise-lime/25"
            >
              <summary
                onClick={(e) => {
                  e.preventDefault();
                  setOpenIdx((prev) => (prev === idx ? null : idx));
                }}
                className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-base font-bold text-wise-forest marker:content-none"
              >
                <span>{faq.question}</span>
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-wise-bright/70 text-wise-forest transition-transform duration-200 group-open:rotate-45 group-open:bg-wise-forest group-open:text-wise-bright"
                >
                  <Plus className="size-4 stroke-[2.25]" />
                </span>
              </summary>
              <div className="border-t border-border-subtle px-5 pt-3.5 pb-5 text-sm leading-relaxed text-ink/90">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, CheckCircle2, ClipboardCheck } from "lucide-react";
import { getUiStrings } from "@/i18n/ui-strings";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Clean Deep Forest Green (#163300) Process Band:
 * - Left 5 cols: Honest Free On-Site Visit & Pricing Mode Guide (Fixed Quote vs Hourly)
 * - Right 7 cols: 4-Step Timeline with ScrollTrigger progress fill
 */
export function ProcessSection({ dict }: { dict: Dictionary }) {
  const [selectedMode, setSelectedMode] = useState<"fixed" | "hourly">("fixed");
  const sectionRef = useRef<HTMLElement | null>(null);
  const timelineRef = useRef<HTMLOListElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      if (progressBarRef.current && timelineRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleY: 0, transformOrigin: "top center" },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timelineRef.current,
              start: "top 75%",
              end: "bottom 65%",
              scrub: 0.4,
            },
          }
        );
      }

      gsap.from(".process-step-card", {
        x: 20,
        opacity: 0,
        duration: 0.45,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  const { valueCard } = dict.processSection;
  const ui = getUiStrings(dict.locale);

  return (
    <section
      ref={sectionRef}
      id="como-trabajamos"
      className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 sm:py-22"
    >
      <div className="overflow-hidden rounded-[32px] bg-wise-forest p-6 text-white shadow-xl sm:p-10 lg:p-12">
        <div className="max-w-2xl space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-wise-bright/15 px-3 py-1 font-mono text-xs font-bold text-wise-bright">
            {dict.processSection.eyebrow}
          </span>
          <h2 className="font-display text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl">
            {dict.processSection.title}
          </h2>
          <p className="text-base leading-relaxed text-white/80">
            {dict.processSection.subtitle}
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT 5 COLS: Honest Free Visit & Pricing Mode Guide */}
          <div className="rounded-[26px] bg-canvas p-5 text-ink shadow-md sm:p-6 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-wise-bright px-3 py-1 font-mono text-[10px] font-bold tracking-wide text-wise-forest uppercase">
                <ClipboardCheck className="size-3.5" aria-hidden="true" />
                <span>{valueCard.badge}</span>
              </span>
            </div>

            <h3 className="mt-3.5 font-display text-xl leading-snug font-extrabold text-wise-forest">
              {valueCard.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
              {valueCard.subtitle}
            </p>

            {/* Fixed vs Hourly Segmented Selector */}
            <div className="mt-4 grid grid-cols-2 gap-1 rounded-2xl bg-stone p-1">
              {valueCard.modes.map((mode) => {
                const active = selectedMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setSelectedMode(mode.id)}
                    aria-pressed={active}
                    className={cn(
                      "min-h-[40px] cursor-pointer rounded-xl px-3 py-1.5 text-center text-xs font-bold transition-all",
                      active
                        ? "bg-wise-forest text-wise-bright shadow-xs"
                        : "text-wise-forest/75 hover:text-wise-forest"
                    )}
                  >
                    {mode.tabLabel}
                  </button>
                );
              })}
            </div>

            {/* Stacked zero-jump pricing mode description */}
            <div className="mt-3.5 grid rounded-2xl bg-surface p-4 shadow-xs">
              {valueCard.modes.map((mode) => {
                const active = selectedMode === mode.id;
                return (
                  <div
                    key={mode.id}
                    aria-hidden={!active || undefined}
                    className={cn(
                      "[grid-area:1/1] space-y-2 transition-opacity duration-200",
                      active
                        ? "visible opacity-100"
                        : "invisible pointer-events-none select-none opacity-0"
                    )}
                  >
                    <p className="font-display text-base font-extrabold text-wise-forest">
                      {mode.title}
                    </p>
                    <p className="text-xs leading-relaxed text-muted sm:text-sm">
                      {mode.description}
                    </p>
                    <p className="inline-block rounded-full bg-wise-bright/45 px-3 py-1 text-[11px] font-bold text-wise-forest">
                      {mode.idealFor}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* 3 Core Ownet Promises */}
            <ul className="mt-4 space-y-2 border-t border-stone pt-4 text-xs font-semibold text-wise-forest/90" role="list">
              {valueCard.promises.map((promise) => (
                <li key={promise} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-wise-leaf"
                    aria-hidden="true"
                  />
                  <span>{promise}</span>
                </li>
              ))}
            </ul>

            <a
              href="#reservar"
              className="mt-5 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-wise-forest px-4 py-2.5 text-xs font-bold text-wise-bright transition-colors hover:bg-wise-forest-soft sm:text-sm"
            >
              <span>{valueCard.ctaLabel}</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>

          {/* RIGHT 7 COLS: 4-Step Timeline */}
          <ol
            ref={timelineRef}
            className="relative space-y-4 pl-7 sm:pl-9 lg:col-span-7"
          >
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-2.5 w-1 rounded-full bg-white/15 sm:left-3.5"
            >
              <div
                ref={progressBarRef}
                className="h-full w-full rounded-full bg-wise-bright will-change-transform"
              />
            </div>

            {dict.processSection.steps.map((stepItem) => (
              <li
                key={stepItem.step}
                className="process-step-card relative rounded-[22px] border border-white/12 bg-white/7 p-5 backdrop-blur-xs transition-colors hover:border-wise-bright/40 hover:bg-white/10"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[26px] flex size-4.5 items-center justify-center rounded-full bg-wise-bright shadow-sm sm:-left-[30px]"
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-wise-bright">
                    {ui.processStepPrefix} {stepItem.step}
                  </span>
                  <span className="rounded-full bg-wise-bright px-2.5 py-0.5 font-mono text-[11px] font-bold text-wise-forest">
                    {stepItem.statusPill}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-lg font-extrabold text-white sm:text-xl">
                  {stepItem.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/80">
                  {stepItem.description}
                </p>
                <p className="mt-2 font-mono text-xs font-medium text-wise-bright/90">
                  ✓ {stepItem.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowUpRight,
  MapPin,
  MoveHorizontal,
  PackageCheck,
} from "lucide-react";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import { emitOwnetStatus } from "@/components/ui/status-feedback";
import {
  fetchBeforeAfterMedia,
  type BeforeAfterCaseId,
  type BeforeAfterMediaRecord,
} from "@/lib/supabase";
import { getUiStrings } from "@/i18n/ui-strings";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Redesigned Before & After Showcase:
 * - Centered header without clutter.
 * - Left column (desktop): vertical interactive case list (`01`–`03`) where the active
 *   card expands into the deep-forest story card; on mobile, compact 3-tab strip above slider.
 * - Right column: large Before/After interactive drag slider.
 * - Generic 2x2 metric boxes removed to avoid duplicating trust signals and keep focus on proof.
 */
export function BeforeAfterSection({ dict }: { dict: Dictionary }) {
  const ui = getUiStrings(dict.locale);
  const [activeIdx, setActiveIdx] = useState(0);
  const [mediaMap, setMediaMap] = useState<
    Partial<Record<BeforeAfterCaseId, BeforeAfterMediaRecord>>
  >({});
  const sectionRef = useRef<HTMLElement | null>(null);
  const currentCase =
    dict.beforeAfterSection.cases[activeIdx] ?? dict.beforeAfterSection.cases[0];

  useEffect(() => {
    let active = true;
    fetchBeforeAfterMedia().then((rows) => {
      if (!active) return;
      setMediaMap(rows);
    });
    return () => {
      active = false;
    };
  }, []);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".ba-reveal", {
        y: 18,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  const selectCase = (idx: number) => {
    const item = dict.beforeAfterSection.cases[idx];
    setActiveIdx(idx);
    if (item) {
      emitOwnetStatus({
        message: `${ui.beforeAfter.toastPrefix} ${item.tabLabel} (${item.locationTag})`,
        tone: "info",
        duration: 2400,
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="antes-despues"
      className="border-y border-border-subtle bg-stone/75 py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <span className="ba-reveal inline-flex items-center gap-1.5 rounded-full bg-wise-bright/50 px-3.5 py-1.5 text-xs font-bold text-wise-forest">
            <MoveHorizontal className="size-3.5" aria-hidden="true" />
            <span>{dict.beforeAfterSection.eyebrow}</span>
          </span>
          <h2 className="ba-reveal font-display text-3xl leading-tight font-extrabold tracking-tight text-wise-forest sm:text-4xl">
            {dict.beforeAfterSection.title}
          </h2>
        </div>

        {/* Mobile compact 3-tab selector placed cleanly above the slider */}
        <div
          role="tablist"
          aria-label={dict.beforeAfterSection.title}
          className="ba-reveal mt-7 grid grid-cols-3 gap-1.5 rounded-2xl border border-border-subtle bg-surface p-1.5 lg:hidden"
        >
          {dict.beforeAfterSection.cases.map((item, idx) => {
            const selected = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => selectCase(idx)}
                className={cn(
                  "min-h-[42px] cursor-pointer rounded-xl px-2 py-1.5 text-center text-[11px] leading-tight font-bold transition-all",
                  selected
                    ? "bg-wise-forest text-wise-bright shadow-xs"
                    : "text-wise-forest/80 hover:bg-stone/70"
                )}
              >
                <span className="line-clamp-2">{item.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {currentCase && (
          <div className="mt-6 grid items-start gap-6 lg:mt-10 lg:grid-cols-12 lg:gap-8">
            {/* Desktop Left Column: Vertical Interactive Case Selector Cards */}
            <div
              role="tablist"
              aria-orientation="vertical"
              aria-label={dict.beforeAfterSection.title}
              className="ba-reveal hidden flex-col gap-3 lg:col-span-5 lg:flex"
            >
              {dict.beforeAfterSection.cases.map((item, idx) => {
                const selected = idx === activeIdx;
                const num = String(idx + 1).padStart(2, "0");

                if (!selected) {
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={false}
                      onClick={() => selectCase(idx)}
                      className="ownet-card group flex w-full cursor-pointer items-center justify-between gap-4 rounded-[22px] border border-border-subtle bg-surface p-4 text-left transition-all hover:border-wise-forest/25 hover:bg-canvas"
                    >
                      <div className="min-w-0 space-y-1">
                        <p className="tabular-nums text-[11px] font-bold tracking-wide text-wise-leaf uppercase">
                          {num} · {item.locationTag}
                        </p>
                        <p className="truncate font-display text-base font-bold text-wise-forest">
                          {item.tabLabel}
                        </p>
                      </div>
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-stone text-wise-forest transition-colors group-hover:bg-wise-bright">
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </span>
                    </button>
                  );
                }

                return (
                  <div
                    key={item.id}
                    role="tab"
                    aria-selected={true}
                    className="ownet-card space-y-4 rounded-[28px] bg-wise-forest p-6 text-white shadow-lg"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-xs font-semibold text-white">
                        <MapPin className="size-3.5 text-wise-bright" aria-hidden="true" />
                        <span>
                          {num} · {item.locationTag}
                        </span>
                      </span>
                      <span className="tabular-nums rounded-full bg-wise-bright px-3 py-1 text-[11px] font-bold text-wise-forest">
                        {item.durationStat}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-2xl leading-snug font-extrabold text-white">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-white/82">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-wise-bright">
                        <PackageCheck className="size-4" aria-hidden="true" />
                        <span>{item.ecoStat}</span>
                      </span>

                      <a
                        href="#reservar"
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-wise-bright px-4.5 py-2 text-xs font-bold text-wise-forest transition-colors hover:bg-white"
                      >
                        <span>{dict.beforeAfterSection.ctaPrompt}</span>
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Column: Large Before/After Slider */}
            <div className="ba-reveal flex flex-col gap-3 lg:col-span-7">
              <BeforeAfterSlider
                key={currentCase.id}
                beforeImg={
                  mediaMap[currentCase.id]?.before_image_url ??
                  currentCase.beforeImg
                }
                afterImg={
                  mediaMap[currentCase.id]?.after_image_url ??
                  currentCase.afterImg
                }
                beforeAlt={currentCase.beforeAlt}
                afterAlt={currentCase.afterAlt}
                beforeLabel={currentCase.beforeLabel}
                afterLabel={currentCase.afterLabel}
                compareLabel={ui.beforeAfter.comparePreset}
                ariaLabel={dict.beforeAfterSection.sliderAriaLabel}
              />

              <p className="inline-flex items-center justify-center gap-2 text-center text-xs font-semibold text-muted">
                <MoveHorizontal className="size-4 text-wise-leaf" aria-hidden="true" />
                <span>{dict.beforeAfterSection.dragHint}</span>
              </p>
            </div>

            {/* Mobile Active Case Detail Card below the slider */}
            <div className="ownet-card space-y-4 rounded-[24px] bg-wise-forest p-5 text-white lg:hidden">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-xs font-semibold text-white">
                  <MapPin className="size-3.5 text-wise-bright" aria-hidden="true" />
                  <span>{currentCase.locationTag}</span>
                </span>
                <span className="tabular-nums rounded-full bg-wise-bright px-3 py-1 text-[11px] font-bold text-wise-forest">
                  {currentCase.durationStat}
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display text-xl leading-snug font-extrabold text-white">
                  {currentCase.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/82">
                  {currentCase.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-3.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-wise-bright">
                  <PackageCheck className="size-4" aria-hidden="true" />
                  <span>{currentCase.ecoStat}</span>
                </span>

                <a
                  href="#reservar"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-wise-bright px-4 py-2 text-xs font-bold text-wise-forest transition-colors hover:bg-white"
                >
                  <span>{dict.beforeAfterSection.ctaPrompt}</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

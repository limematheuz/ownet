import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowUpRight,
  Clock,
  MapPin,
  MoveHorizontal,
  PackageCheck,
  ShieldCheck,
  Star,
} from "lucide-react";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import { BUSINESS } from "@/data/business";
import {
  fetchBeforeAfterMedia,
  type BeforeAfterCaseId,
  type BeforeAfterMediaRecord,
} from "@/lib/supabase";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Clean Before/After Section + Updated Proof Metrics (5.0★ Google, Incluido, 24h, 09:00–18h)
 * Unnecessary subtitle removed per user feedback.
 */
export function BeforeAfterSection({ dict }: { dict: Dictionary }) {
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

      gsap.from(".ba-metric-tile", {
        scale: 0.94,
        y: 14,
        opacity: 0,
        duration: 0.42,
        stagger: 0.07,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".ba-metrics-grid",
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="antes-despues"
      className="border-y border-wise-forest/10 bg-[#EAEFE4] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="ba-reveal inline-flex items-center gap-1.5 rounded-full bg-wise-bright px-3 py-1 font-mono text-xs font-bold text-wise-forest">
              <MoveHorizontal className="size-3.5" aria-hidden="true" />
              <span>{dict.beforeAfterSection.eyebrow}</span>
            </span>
            <h2 className="ba-reveal font-display text-3xl leading-tight font-extrabold tracking-tight text-wise-forest sm:text-4xl">
              {dict.beforeAfterSection.title}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={dict.beforeAfterSection.title}
            className="ba-reveal flex flex-wrap gap-2"
          >
            {dict.beforeAfterSection.cases.map((item, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIdx(idx)}
                  className={cn(
                    "min-h-[40px] cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm",
                    selected
                      ? "bg-wise-forest text-wise-bright shadow-sm"
                      : "border border-wise-forest/12 bg-surface text-wise-forest hover:bg-wise-lime/50"
                  )}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {currentCase && (
          <div className="mt-9 grid items-stretch gap-6 lg:grid-cols-12">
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
                ariaLabel={dict.beforeAfterSection.sliderAriaLabel}
              />

              <p className="inline-flex items-center justify-center gap-2 text-center font-mono text-xs font-semibold text-wise-forest/75">
                <MoveHorizontal className="size-4 text-wise-leaf" aria-hidden="true" />
                <span>{dict.beforeAfterSection.dragHint}</span>
              </p>
            </div>

            <div className="flex flex-col justify-between gap-5 lg:col-span-5">
              <div className="ownet-card flex flex-col justify-between gap-4 rounded-[24px] bg-surface p-5 sm:p-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-stone px-3 py-1 text-xs font-semibold text-wise-forest">
                      <MapPin className="size-3.5 text-wise-leaf" aria-hidden="true" />
                      <span>{currentCase.locationTag}</span>
                    </span>
                    <span className="rounded-full bg-wise-lime/70 px-3 py-1 font-mono text-[11px] font-bold text-wise-forest">
                      {currentCase.durationStat}
                    </span>
                  </div>

                  <h3 className="font-display text-xl leading-snug font-extrabold text-wise-forest sm:text-2xl">
                    {currentCase.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-muted">
                    {currentCase.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-wise-forest">
                    <PackageCheck className="size-4 text-wise-leaf" aria-hidden="true" />
                    <span>{currentCase.ecoStat}</span>
                  </span>

                  <a
                    href="#reservar"
                    className="inline-flex items-center gap-1.5 rounded-full bg-wise-bright px-4 py-2 text-xs font-bold text-wise-forest transition-colors hover:bg-wise-bright-hover"
                  >
                    <span>{dict.beforeAfterSection.ctaPrompt}</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* 2x2 Clean Proof Bento */}
              <div className="ba-metrics-grid grid grid-cols-2 gap-3.5">
                <div className="ba-metric-tile ownet-card rounded-[20px] bg-wise-forest p-4 text-white">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl font-extrabold text-wise-bright sm:text-3xl">
                      {BUSINESS.stats.rating}★
                    </span>
                    <Star
                      className="size-5 fill-wise-bright text-wise-bright"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-white/85">
                    {dict.hero.trustBadges.ratingLabel}
                  </p>
                </div>

                <div className="ba-metric-tile ownet-card rounded-[20px] bg-wise-bright p-4 text-wise-forest">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl font-extrabold sm:text-2xl">
                      {BUSINESS.stats.suppliesStat}
                    </span>
                    <PackageCheck className="size-5" aria-hidden="true" />
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-wise-forest/90">
                    {dict.beforeAfterSection.metricSuppliesTitle}
                  </p>
                </div>

                <div className="ba-metric-tile ownet-card rounded-[20px] bg-surface p-4 text-wise-forest">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl font-extrabold sm:text-3xl">
                      {BUSINESS.stats.responseHours}
                    </span>
                    <Clock className="size-5 text-wise-leaf" aria-hidden="true" />
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-muted">
                    {dict.hero.trustBadges.responseLabel}
                  </p>
                </div>

                <div className="ba-metric-tile ownet-card rounded-[20px] border border-wise-forest/12 bg-[#DCECD2] p-4 text-wise-forest">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-base font-bold sm:text-lg">
                      09:00–18h
                    </span>
                    <ShieldCheck className="size-5" aria-hidden="true" />
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-wise-forest/90">
                    {dict.beforeAfterSection.metricHoursLabel}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Info,
  MapPin,
  PackageCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { HeroShowcaseArtwork } from "@/components/ui/logo";
import {
  BUSINESS,
  COVERAGE_ZONES,
  SERVICE_META,
  isZoneFinDeObraOnly,
  type ServiceId,
} from "@/data/business";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const miniPastelMap: Record<ServiceId, string> = {
  turisticos: "bg-pastel-sage/75",
  hogares: "bg-pastel-rose/70",
  oficinas: "bg-pastel-taupe/70",
  "fin-de-obra": "bg-pastel-coral/70",
  cristales: "bg-pastel-olive/70",
};

/**
 * Clean Modern Split Hero (non-brutalist) + Redesigned Mediterranean Showcase Block + Geographic Quick-Booker Rules
 */
export function HeroSection({ dict }: { dict: Dictionary }) {
  const scopeRef = useRef<HTMLElement | null>(null);
  const magnetBtnRef = useRef<HTMLAnchorElement | null>(null);

  const [selectedService, setSelectedService] = useState<ServiceId>("turisticos");
  const [selectedFreq, setSelectedFreq] = useState<"tourist" | "weekly" | "once">(
    "tourist"
  );
  const [selectedTown, setSelectedTown] = useState<string>("L'Escala");
  const [hours, setHours] = useState<number>(3);
  const [restrictionNotice, setRestrictionNotice] = useState(false);

  const magnetQuick = useRef<{
    x: gsap.QuickToFunc;
    y: gsap.QuickToFunc;
  } | null>(null);

  const reduced = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const { contextSafe } = useGSAP(
    () => {
      if (reduced()) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-reveal", {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        clearProps: "transform,opacity",
      });

      if (magnetBtnRef.current) {
        magnetQuick.current = {
          x: gsap.quickTo(magnetBtnRef.current, "x", {
            duration: 0.28,
            ease: "power2.out",
          }),
          y: gsap.quickTo(magnetBtnRef.current, "y", {
            duration: 0.28,
            ease: "power2.out",
          }),
        };
      }
    },
    { scope: scopeRef }
  );

  const handleMagnetMove = contextSafe((e: React.PointerEvent<HTMLAnchorElement>) => {
    if (reduced() || !magnetBtnRef.current || !magnetQuick.current) return;
    if (e.pointerType !== "mouse") return;
    const rect = magnetBtnRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
    magnetQuick.current.x(dx);
    magnetQuick.current.y(dy);
  });

  const handleMagnetLeave = contextSafe(() => {
    if (!magnetQuick.current) return;
    magnetQuick.current.x(0);
    magnetQuick.current.y(0);
  });

  const handleServiceChange = (srvId: ServiceId) => {
    setSelectedService(srvId);
    if (srvId === "turisticos" && isZoneFinDeObraOnly(selectedTown)) {
      setSelectedTown("L'Escala");
      setRestrictionNotice(true);
    } else if (srvId !== "fin-de-obra" && isZoneFinDeObraOnly(selectedTown)) {
      setSelectedTown("L'Escala");
      setRestrictionNotice(true);
    } else {
      setRestrictionNotice(false);
    }
  };

  const handleTownChange = (nextTown: string) => {
    setSelectedTown(nextTown);
    if (isZoneFinDeObraOnly(nextTown)) {
      if (selectedService !== "fin-de-obra") {
        setSelectedService("fin-de-obra");
        setSelectedFreq("once");
      }
      setRestrictionNotice(true);
    } else {
      setRestrictionNotice(false);
    }
  };

  const handleContinueBooking = () => {
    const chosenService = dict.servicesSection.items.find(
      (s) => s.id === selectedService
    );
    const chosenFreq = dict.hero.quickBooker.frequencies.find(
      (f) => f.id === selectedFreq
    );

    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("ownet:prefill-booking", {
          detail: {
            serviceId: selectedService,
            serviceTitle: chosenService?.title ?? "",
            town: selectedTown,
            frequencyLabel: chosenFreq?.label ?? "",
            hours,
          },
        })
      );
      document.getElementById("reservar")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section ref={scopeRef} id="top" className="relative pt-5 pb-14 sm:pt-8 sm:pb-18">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="grid items-stretch gap-7 lg:grid-cols-12 lg:gap-8">
          {/* LEFT 7 COLS: Clean Headline + Redesigned Wise Forest Editorial Showcase Card */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div className="space-y-4">
              <div className="hero-reveal inline-flex flex-wrap items-center gap-2 rounded-full border border-wise-forest/10 bg-surface px-3.5 py-1.5 shadow-xs">
                <span className="flex size-5 items-center justify-center rounded-full bg-wise-bright text-wise-forest">
                  <Sparkles className="size-3" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-wise-forest">
                  {dict.hero.eyebrow}
                </span>
              </div>

              <h1 className="hero-reveal font-display text-4xl leading-[1.07] font-extrabold tracking-tight text-wise-forest sm:text-5xl xl:text-[3.55rem]">
                <span>{dict.hero.headlinePart1} </span>
                <span className="inline-block rounded-2xl bg-wise-bright/70 px-3.5 py-0.5 text-wise-forest">
                  {dict.hero.headlineAccent}
                </span>{" "}
                <span>{dict.hero.headlinePart2}</span>
              </h1>

              <p className="hero-reveal max-w-[64ch] text-base leading-relaxed text-muted sm:text-lg">
                {dict.hero.subtitle}
              </p>
            </div>

            <div className="hero-reveal">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  ref={magnetBtnRef}
                  href="#reservar"
                  onPointerMove={handleMagnetMove}
                  onPointerLeave={handleMagnetLeave}
                  className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-wise-forest px-6 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-wise-forest-soft sm:text-base"
                >
                  <span>{dict.hero.primaryCta}</span>
                  <span className="flex size-7 items-center justify-center rounded-full bg-wise-bright text-wise-forest">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </a>

                <a
                  href="#antes-despues"
                  className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-wise-forest/15 bg-surface px-5 py-3 text-sm font-bold text-wise-forest shadow-xs transition-colors hover:bg-stone sm:text-base"
                >
                  <span>{dict.hero.secondaryCta}</span>
                </a>
              </div>
            </div>

            {/* Redesigned Premium Showcase Block (Wise Forest gradient + soft glass metric pills + Mediterranean Arch Window SVG) */}
            <div className="hero-reveal relative overflow-hidden rounded-[28px] bg-gradient-to-br from-wise-forest via-[#1f4106] to-[#28530b] p-6 text-white shadow-xl sm:p-7">
              {/* Soft decorative ambient light */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-wise-bright/15 blur-3xl"
              />

              <div className="relative z-10 grid items-center gap-6 sm:grid-cols-[1.15fr_0.85fr]">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 font-mono text-[11px] font-semibold text-wise-bright backdrop-blur-xs">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    <span>{BUSINESS.hq.addressStreet} · L&apos;Escala</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/12 bg-white/10 p-3.5 backdrop-blur-xs">
                      <div className="flex items-center gap-1.5">
                        <Star
                          className="size-4 fill-wise-bright text-wise-bright"
                          aria-hidden="true"
                        />
                        <span className="font-display text-2xl font-extrabold text-white">
                          {BUSINESS.stats.rating}/5
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-white/80">
                        {dict.hero.trustBadges.ratingLabel}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/12 bg-white/10 p-3.5 backdrop-blur-xs">
                      <div className="flex items-center gap-1.5">
                        <PackageCheck
                          className="size-4 text-wise-bright"
                          aria-hidden="true"
                        />
                        <span className="font-display text-lg font-extrabold text-white">
                          {BUSINESS.stats.suppliesStat}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-white/80">
                        {dict.hero.trustBadges.ecoLabel}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-0.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-wise-bright px-3 py-1 text-xs font-bold text-wise-forest">
                      <Clock className="size-3.5" aria-hidden="true" />
                      {dict.hero.trustBadges.responseLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                      {dict.hero.trustBadges.localLabel}
                    </span>
                  </div>
                </div>

                {/* High-craft Mediterranean Sea-View Arch Window Illustration */}
                <div className="mx-auto w-full max-w-[260px]">
                  <HeroShowcaseArtwork />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT 5 COLS: Clean Quick-Booker with 5 Services & Strict Geographic Rules */}
          <aside
            aria-label={dict.hero.quickBooker.headerTitle}
            className="hero-reveal ownet-card flex flex-col justify-between rounded-[28px] bg-surface p-5 sm:p-6 lg:col-span-5"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone pb-4">
                <div>
                  <p className="font-display text-lg font-extrabold text-wise-forest">
                    {dict.hero.quickBooker.headerTitle}
                  </p>
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-wise-leaf">
                    <span className="size-2 rounded-full bg-wise-leaf" aria-hidden="true" />
                    <span>{dict.hero.quickBooker.headerStatus}</span>
                  </p>
                </div>
                <span className="rounded-full bg-wise-bright/60 px-3 py-1 font-mono text-[11px] font-bold text-wise-forest">
                  24h
                </span>
              </div>

              {/* 1. 5 Services Grid (zero Comunidades!) */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-wise-forest">
                  {dict.hero.quickBooker.selectServiceLabel}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {dict.servicesSection.items.map((srv, idx) => {
                    const isSelected = selectedService === srv.id;
                    const disabledByZone =
                      isZoneFinDeObraOnly(selectedTown) && srv.id !== "fin-de-obra";
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => handleServiceChange(srv.id)}
                        aria-pressed={isSelected}
                        className={cn(
                          "group relative flex min-h-[60px] cursor-pointer flex-col justify-between rounded-2xl p-2.5 text-left transition-all",
                          idx === 4 && "col-span-2 min-h-[54px]",
                          miniPastelMap[srv.id],
                          isSelected
                            ? "ring-2 ring-wise-forest shadow-sm"
                            : "border border-wise-forest/10 opacity-85 hover:opacity-100",
                          disabledByZone && "opacity-55"
                        )}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-mono text-[10px] font-semibold text-wise-forest/75 uppercase">
                            {SERVICE_META[srv.id].category}
                          </span>
                          <span
                            className={cn(
                              "flex size-5 items-center justify-center rounded-full transition-colors",
                              isSelected
                                ? "bg-wise-forest text-wise-bright"
                                : "bg-white/85 text-wise-forest"
                            )}
                          >
                            {isSelected ? (
                              <Check className="size-3 stroke-[2.75]" aria-hidden="true" />
                            ) : (
                              <ArrowRight className="size-3" aria-hidden="true" />
                            )}
                          </span>
                        </div>
                        <span className="line-clamp-2 font-display text-xs leading-tight font-bold text-wise-forest">
                          {srv.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Frequency Segmented Pills */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-wise-forest">
                  {dict.hero.quickBooker.frequencyLabel}
                </p>
                <div className="grid grid-cols-3 gap-1 rounded-2xl bg-stone p-1">
                  {dict.hero.quickBooker.frequencies.map((freq) => {
                    const active = selectedFreq === freq.id;
                    return (
                      <button
                        key={freq.id}
                        type="button"
                        onClick={() => setSelectedFreq(freq.id)}
                        aria-pressed={active}
                        className={cn(
                          "min-h-[38px] cursor-pointer rounded-xl px-2 py-1.5 text-center text-[11px] font-bold transition-all",
                          active
                            ? "bg-wise-forest text-white shadow-xs"
                            : "text-wise-forest/80 hover:text-wise-forest"
                        )}
                      >
                        {freq.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Town + Duration (baseline-locked shadcn Select + stepper) */}
              <div className="grid items-end gap-3 sm:grid-cols-[1.15fr_0.85fr]">
                <div className="flex min-w-0 flex-col gap-1.5">
                  <Label
                    htmlFor="quick-town-select"
                    className="h-4 truncate whitespace-nowrap"
                  >
                    {dict.hero.quickBooker.townLabel}
                  </Label>
                  <Select
                    value={selectedTown}
                    onValueChange={(val) => {
                      if (val) handleTownChange(String(val));
                    }}
                    items={COVERAGE_ZONES.map((z) => ({
                      value: z.name,
                      label: z.onlyFinDeObra
                        ? `${z.name} (${dict.hero.quickBooker.onlyFinDeObraTag})`
                        : z.name,
                    }))}
                  >
                    <SelectTrigger
                      id="quick-town-select"
                      className="h-11 bg-stone/70 text-xs"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {COVERAGE_ZONES.map((z) => (
                        <SelectItem key={z.slug} value={z.name}>
                          {z.name}
                          {z.onlyFinDeObra
                            ? ` (${dict.hero.quickBooker.onlyFinDeObraTag})`
                            : ""}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex min-w-0 flex-col gap-1.5">
                  <Label
                    className="h-4 truncate whitespace-nowrap"
                    aria-hidden="false"
                  >
                    {dict.hero.quickBooker.hoursLabel}
                  </Label>
                  <div className="flex h-11 items-center justify-between rounded-xl border border-wise-forest/18 bg-stone/70 px-2 shadow-2xs">
                    <button
                      type="button"
                      onClick={() => setHours((h) => Math.max(2, h - 1))}
                      aria-label="-1h"
                      className="flex size-7 cursor-pointer items-center justify-center rounded-lg bg-surface font-mono text-sm font-bold text-wise-forest transition-colors hover:bg-wise-bright"
                    >
                      −
                    </button>
                    <span className="font-mono text-xs font-bold whitespace-nowrap text-wise-forest">
                      {hours} {dict.hero.quickBooker.hoursUnit}
                    </span>
                    <button
                      type="button"
                      onClick={() => setHours((h) => Math.min(12, h + 1))}
                      aria-label="+1h"
                      className="flex size-7 cursor-pointer items-center justify-center rounded-lg bg-surface font-mono text-sm font-bold text-wise-forest transition-colors hover:bg-wise-bright"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Zone Restriction Helper */}
              {restrictionNotice && (
                <div className="flex items-start gap-2 rounded-xl bg-pastel-amber/40 px-3 py-2 text-[11px] leading-snug font-semibold text-wise-forest">
                  <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                  <span>{dict.hero.quickBooker.zoneRestrictionNote}</span>
                </div>
              )}
            </div>

            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                onClick={handleContinueBooking}
                className="flex min-h-[50px] w-full cursor-pointer items-center justify-between rounded-2xl bg-wise-bright px-5 py-3 text-sm font-bold text-wise-forest shadow-sm transition-colors hover:bg-wise-bright-hover"
              >
                <span>{dict.hero.quickBooker.ctaContinue}</span>
                <span className="flex size-7 items-center justify-center rounded-full bg-wise-forest text-wise-bright">
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </button>

              <p className="text-center text-[11px] font-medium text-muted">
                {dict.hero.quickBooker.instantReplyNote}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

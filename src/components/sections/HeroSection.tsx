import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight, LayoutGrid, MapPin } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { emitOwnetStatus } from "@/components/ui/status-feedback";
import {
  COVERAGE_ZONES,
  isZoneFinDeObraOnly,
  type ServiceId,
} from "@/data/business";
import { getUiStrings } from "@/i18n/ui-strings";
import type { Dictionary } from "@/i18n/types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Clean, Uncluttered Full-Viewport Hero:
 * - Shows the cleaning team photo unobstructed on the right.
 * - Calm single trust line + concise headline + 2-line subtitle + essential CTAs only.
 * - Sleek bottom horizontal pill quick-start bar (Service + Town + CTA) that jumps into Step 2.
 */
export function HeroSection({ dict }: { dict: Dictionary }) {
  const ui = getUiStrings(dict.locale);
  const scopeRef = useRef<HTMLElement | null>(null);
  const photoRef = useRef<HTMLDivElement | null>(null);
  const magnetBtnRef = useRef<HTMLAnchorElement | null>(null);

  const [selectedService, setSelectedService] = useState<ServiceId>("turisticos");
  const [selectedTown, setSelectedTown] = useState<string>("L'Escala");
  const [restrictionNotice, setRestrictionNotice] = useState(false);

  const magnetQuick = useRef<{
    x: gsap.QuickToFunc;
    y: gsap.QuickToFunc;
  } | null>(null);

  const isReducedOrPaused = () =>
    typeof window !== "undefined" &&
    (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("ownet-motion-paused"));

  const { contextSafe } = useGSAP(
    () => {
      if (isReducedOrPaused()) return;

      gsap.from(".hero-warm-reveal", {
        y: 22,
        opacity: 0,
        duration: 0.56,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      if (photoRef.current) {
        gsap.to(photoRef.current, {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: scopeRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      }

      if (magnetBtnRef.current) {
        magnetQuick.current = {
          x: gsap.quickTo(magnetBtnRef.current, "x", { duration: 0.28, ease: "power2.out" }),
          y: gsap.quickTo(magnetBtnRef.current, "y", { duration: 0.28, ease: "power2.out" }),
        };
      }
    },
    { scope: scopeRef }
  );

  const handleMagnetMove = contextSafe((e: React.PointerEvent<HTMLAnchorElement>) => {
    if (isReducedOrPaused() || !magnetBtnRef.current || !magnetQuick.current) return;
    if (e.pointerType !== "mouse") return;
    const rect = magnetBtnRef.current.getBoundingClientRect();
    magnetQuick.current.x((e.clientX - (rect.left + rect.width / 2)) * 0.14);
    magnetQuick.current.y((e.clientY - (rect.top + rect.height / 2)) * 0.18);
  });

  const handleMagnetLeave = contextSafe(() => {
    magnetQuick.current?.x(0);
    magnetQuick.current?.y(0);
  });

  const handleServiceChange = (srvId: ServiceId) => {
    setSelectedService(srvId);
    if (srvId !== "fin-de-obra" && isZoneFinDeObraOnly(selectedTown)) {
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
      }
      setRestrictionNotice(true);
    } else {
      setRestrictionNotice(false);
    }
  };

  const handleStartWizard = () => {
    const chosenService = dict.servicesSection.items.find((s) => s.id === selectedService);
    window.dispatchEvent(
      new CustomEvent("ownet:prefill-booking", {
        detail: {
          serviceId: selectedService,
          serviceTitle: chosenService?.title ?? "",
          town: selectedTown,
          step: 2,
        },
      })
    );
    emitOwnetStatus({
      message: `${chosenService?.title ?? ""} — ${selectedTown.split("&")[0].trim()}`,
      tone: "ok",
    });
    document.getElementById("reservar")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={scopeRef}
      id="top"
      className="relative flex min-h-svh flex-col justify-end overflow-hidden pt-16 pb-24 lg:-mt-[88px] lg:justify-center lg:pt-32 lg:pb-12"
    >
      {/* Full-Bleed Background Cleaning Photo (right side left unobstructed) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-wise-forest"
      >
        <div ref={photoRef} className="h-full w-full scale-[1.06] will-change-transform">
          <img
            src="/images/hero-equipo-limpieza.jpg"
            alt=""
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[65%_20%] sm:object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d2000]/40 via-[#163300]/50 to-[#0d2000]/86 sm:bg-gradient-to-r sm:from-[#0d2000]/86 sm:via-[#163300]/48 sm:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d2000]/65 via-transparent to-[#0d2000]/22" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-6">
        {/* Left-focused Editorial Copy (no badge or trust-line clutter) */}
        <div className="max-w-xl space-y-5">
          <h1 className="hero-warm-reveal max-w-[15ch] font-display text-4xl leading-[1.05] font-bold tracking-tight text-white sm:text-5xl xl:text-[3.85rem]">
            {dict.hero.headlinePart1}{" "}
            <span className="font-serif-accent text-wise-bright">
              {dict.hero.headlineAccent}
            </span>{" "}
            {dict.hero.headlinePart2}
          </h1>

          <p className="hero-warm-reveal max-w-[44ch] text-base leading-relaxed text-white/88 sm:text-lg">
            {ui.hero.shortSubtitle}
          </p>

          <div className="hero-warm-reveal flex flex-wrap items-center gap-3 pt-1">
            <a
              ref={magnetBtnRef}
              href="#reservar"
              onPointerMove={handleMagnetMove}
              onPointerLeave={handleMagnetLeave}
              className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-wise-bright px-6 py-3 text-sm font-bold text-wise-forest shadow-lg transition-colors hover:bg-white sm:text-base"
            >
              <span>{dict.hero.primaryCta}</span>
              <span className="flex size-7 items-center justify-center rounded-full bg-wise-forest text-wise-bright">
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </span>
            </a>

            <a
              href="#servicios"
              className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-white/22 sm:text-base"
            >
              <span>{ui.hero.secondaryCta}</span>
            </a>
          </div>
        </div>

        {/* High-Contrast Dark Frosted Quick-Start Bar (matching navbar, crisp white inputs) */}
        <div className="hero-warm-reveal mt-10 max-w-[940px] lg:mt-14">
          <div className="rounded-[28px] border border-white/24 bg-[#163300]/72 p-2.5 shadow-[0_20px_48px_rgba(8,20,2,0.34)] backdrop-blur-2xl backdrop-saturate-180 md:rounded-full">
            <div className="grid gap-2.5 md:grid-cols-[1.2fr_1fr_auto] md:items-center">
              <Select
                value={selectedService}
                onValueChange={(val) => {
                  if (val) handleServiceChange(String(val) as ServiceId);
                }}
                items={dict.servicesSection.items.map((srv) => ({
                  value: srv.id,
                  label: srv.title,
                }))}
              >
                <SelectTrigger
                  aria-label={ui.hero.quickServiceLabel}
                  className="h-12 rounded-full border border-wise-forest/15 bg-white px-4 text-sm font-bold text-wise-forest shadow-sm transition-colors hover:bg-canvas"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <LayoutGrid className="size-4 shrink-0 text-wise-leaf" aria-hidden="true" />
                    <SelectValue />
                  </span>
                </SelectTrigger>
                <SelectContent>
                  {dict.servicesSection.items.map((srv) => (
                    <SelectItem key={srv.id} value={srv.id}>
                      {srv.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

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
                  aria-label={ui.hero.quickTownLabel}
                  className="h-12 rounded-full border border-wise-forest/15 bg-white px-4 text-sm font-bold text-wise-forest shadow-sm transition-colors hover:bg-canvas"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <MapPin className="size-4 shrink-0 text-wise-leaf" aria-hidden="true" />
                    <SelectValue />
                  </span>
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

              <button
                type="button"
                onClick={handleStartWizard}
                className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-wise-bright px-6 text-sm font-extrabold whitespace-nowrap text-wise-forest shadow-sm transition-colors hover:bg-wise-bright-hover"
              >
                <span>{ui.hero.quickCta}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {restrictionNotice && (
            <p className="mt-2.5 pl-4 text-xs font-medium text-white/92">
              {dict.hero.quickBooker.zoneRestrictionNote}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

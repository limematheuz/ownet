import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  ArrowUpRight,
  CheckCircle2,
  HardHat,
  Home,
  KeyRound,
  Sparkles,
  Store,
} from "lucide-react";
import { PreviewCard } from "@/components/ui/preview-card";
import type { PastelTone, ServiceId } from "@/data/business";
import type { ServiceTranslation } from "@/i18n/types";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

function ServiceIcon({ id }: { id: ServiceId }) {
  const cls = "size-4 text-wise-forest";
  switch (id) {
    case "turisticos":
      return <KeyRound className={cls} aria-hidden="true" />;
    case "hogares":
      return <Home className={cls} aria-hidden="true" />;
    case "oficinas":
      return <Store className={cls} aria-hidden="true" />;
    case "fin-de-obra":
      return <HardHat className={cls} aria-hidden="true" />;
    case "cristales":
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

export interface ServiceCutoutCardProps {
  service: ServiceTranslation;
  imageSrc: string;
  tone?: PastelTone;
  featured?: boolean;
  detailHref?: string;
  previewTriggerLabel: string;
  previewHeading: string;
  bookServiceCta: string;
  viewDetailLabel: string;
  onSelectForBooking?: (id: ServiceId) => void;
}

/**
 * Editorial Full-Bleed Real Photo Service Card:
 * - Top 100%-width real photograph occupying ~35–40% of card height (`h-44 sm:h-48`)
 * - Bottom clean white content area occupying the remaining ~60–65% height
 * - Subtle hover zoom & GSAP sheen respecting prefers-reduced-motion
 */
export function ServiceCutoutCard({
  service,
  imageSrc,
  featured = false,
  detailHref,
  previewTriggerLabel,
  previewHeading,
  bookServiceCta,
  viewDetailLabel,
  onSelectForBooking,
}: ServiceCutoutCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);

  const reduced = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const { contextSafe } = useGSAP({ scope: cardRef });

  const handleEnter = contextSafe(() => {
    if (reduced() || !sheenRef.current) return;
    gsap.fromTo(
      sheenRef.current,
      { xPercent: -130, opacity: 0.45 },
      {
        xPercent: 210,
        opacity: 0,
        duration: 0.72,
        ease: "power2.out",
        overwrite: "auto",
      }
    );
  });

  return (
    <article
      ref={cardRef}
      onPointerEnter={handleEnter}
      className="service-bento-card ownet-card-interactive group relative flex h-full w-full flex-col overflow-hidden rounded-[24px] bg-surface transition-transform duration-300 hover:-translate-y-1"
    >
      {/* Top 100%-Width Real Photograph (~36–40% of card height) */}
      <div className="relative h-44 w-full shrink-0 overflow-hidden bg-stone sm:h-48">
        <img
          src={imageSrc}
          alt={service.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/20"
        />

        <div
          ref={sheenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0"
        />

        <div className="absolute inset-x-3 top-3 z-10 flex items-center justify-between gap-2">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-wise-bright text-wise-forest shadow-sm">
            <ServiceIcon id={service.id} />
          </span>

          <span className="rounded-full bg-surface/92 px-3 py-1 font-mono text-[11px] font-semibold text-wise-forest shadow-xs backdrop-blur-md">
            {service.badge}
          </span>
        </div>
      </div>

      {/* Bottom Content Area (remaining ~60–64% height) */}
      <div className="relative z-10 flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-muted">
              {service.frequencyLabel}
            </span>

            <PreviewCard
              href="#reservar"
              triggerClassName="rounded-full bg-stone px-2.5 py-0.5 text-[11px] font-semibold text-wise-forest hover:bg-wise-bright"
              trigger={
                <>
                  <span>{previewTriggerLabel}</span>
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </>
              }
            >
              <div className="space-y-2.5">
                <p className="font-display text-sm font-bold text-wise-forest">
                  {previewHeading}
                </p>
                <ul className="space-y-1.5 text-xs text-ink" role="list">
                  {service.tasks.map((task) => (
                    <li key={task} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 size-3.5 shrink-0 text-wise-leaf"
                        aria-hidden="true"
                      />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
                <p className="border-t border-stone pt-2 text-[11px] font-medium text-muted">
                  {service.idealFor}
                </p>
              </div>
            </PreviewCard>
          </div>

          <h3 className="font-display text-lg leading-snug font-extrabold text-wise-forest sm:text-xl">
            {service.title}
          </h3>

          <p className="text-sm leading-relaxed text-muted">{service.shortDesc}</p>
        </div>

        <div className="space-y-3 pt-1">
          <ul
            className={cn(
              "grid gap-1.5 text-xs font-medium text-ink/90",
              featured ? "sm:grid-cols-2" : "grid-cols-1"
            )}
            role="list"
          >
            {service.tasks.slice(0, featured ? 4 : 2).map((task) => (
              <li key={task} className="flex items-start gap-1.5">
                <span
                  aria-hidden="true"
                  className="mt-1.5 size-1.5 shrink-0 rounded-full bg-wise-leaf"
                />
                <span className="line-clamp-1">{task}</span>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between gap-2 border-t border-stone pt-3">
            <a
              href="#reservar"
              onClick={() => onSelectForBooking?.(service.id)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-wise-bright px-4 py-2 text-xs font-bold text-wise-forest transition-colors hover:bg-wise-bright-hover"
            >
              <span>{bookServiceCta}</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>

            {detailHref && (
              <a
                href={detailHref}
                aria-label={`${viewDetailLabel}: ${service.title}`}
                className="inline-flex size-8 items-center justify-center rounded-full bg-stone text-wise-forest transition-colors hover:bg-wise-forest hover:text-wise-bright"
              >
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

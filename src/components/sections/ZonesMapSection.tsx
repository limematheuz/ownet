import { useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Compass,
  MapPin,
  Navigation,
} from "lucide-react";
import { COVERAGE_ZONES, type ZoneSEOItem } from "@/data/business";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";

const MAP_W = 600;
const MAP_H = 420;

const HQ_ZONE = COVERAGE_ZONES[0];
const HQ_X = (HQ_ZONE.mapX / 100) * MAP_W;
const HQ_Y = (HQ_ZONE.mapY / 100) * MAP_H;

/**
 * Computes a gentle quadratic curve from L'Escala HQ directly to the exact
 * coordinate of a target municipality so SVG lines ALWAYS terminate dead-center
 * inside each pin at every screen size.
 */
function buildRoutePath(targetX: number, targetY: number): string {
  const dx = targetX - HQ_X;
  const dy = targetY - HQ_Y;
  const mx = HQ_X + dx * 0.5;
  const my = HQ_Y + dy * 0.5;
  const len = Math.hypot(dx, dy) || 1;
  const bend = Math.min(20, len * 0.12);
  const cx = mx - (dy / len) * bend;
  const cy = my + (dx / len) * bend;
  return `M ${HQ_X.toFixed(1)} ${HQ_Y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${targetX.toFixed(1)} ${targetY.toFixed(1)}`;
}

/**
 * Mathematically Locked Empordà Coverage Map:
 * - Single shared `aspect-[600/420]` coordinate frame: SVG coastline, dynamic route curves,
 *   anchor dots, and city button pins share the exact same `(mapX%, mapY%)` origin — zero drift!
 * - Zero layout shift: all 8 municipality detail panels share CSS `[grid-area:1/1]` so switching
 *   between towns produces literally `0px` vertical jump.
 */
export function ZonesMapSection({ dict }: { dict: Dictionary }) {
  const [selectedZone, setSelectedZone] = useState<ZoneSEOItem>(COVERAGE_ZONES[0]);
  const sectionRef = useRef<HTMLElement | null>(null);

  const handleBookInZone = (zone: ZoneSEOItem) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("ownet:prefill-booking", {
          detail: {
            town: zone.name,
            serviceId: zone.onlyFinDeObra ? "fin-de-obra" : undefined,
          },
        })
      );
    }
  };

  return (
    <section
      ref={sectionRef}
      id="zonas"
      className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 sm:py-22"
    >
      <div className="max-w-2xl space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-wise-bright/50 px-3 py-1 font-mono text-xs font-bold text-wise-forest">
          <Compass className="size-3.5" aria-hidden="true" />
          <span>{dict.zonesSection.eyebrow}</span>
        </span>
        <h2 className="font-display text-3xl leading-tight font-extrabold tracking-tight text-wise-forest sm:text-4xl">
          {dict.zonesSection.title}
        </h2>
        <p className="text-base leading-relaxed text-muted">
          {dict.zonesSection.subtitle}
        </p>
      </div>

      {/* Legend */}
      <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold">
        <span className="inline-flex items-center gap-2 rounded-full bg-wise-bright/50 px-3 py-1 text-wise-forest">
          <span className="size-2.5 rounded-full bg-wise-forest" aria-hidden="true" />
          {dict.zonesSection.touristAllowedBadge}
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-wise-moss/30 bg-[#DCE8E1] px-3 py-1 text-wise-forest">
          <span className="size-2.5 rounded-full bg-wise-moss" aria-hidden="true" />
          {dict.zonesSection.onlyFinDeObraBadge}
        </span>
      </div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
        {/* LEFT 7 COLS: Shared Aspect-Ratio Coordinate Canvas */}
        <div className="ownet-card flex flex-col gap-3.5 rounded-[28px] bg-stone/80 p-4 sm:p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-surface/95 px-3 py-1 font-mono text-[11px] font-semibold text-wise-forest shadow-xs">
              ALT &amp; BAIX EMPORDÀ · COSTA BRAVA
            </span>
            <span className="rounded-full bg-wise-forest px-3 py-1 font-mono text-[11px] font-bold text-wise-bright">
              17130 L&apos;ESCALA
            </span>
          </div>

          {/* Exact 600x420 Shared Frame (SVG + HTML pins stay locked at every width) */}
          <div className="relative aspect-[600/420] w-full overflow-hidden rounded-[22px] border border-wise-forest/10 bg-[#ECE9E1]">
            <svg
              aria-hidden="true"
              viewBox={`0 0 ${MAP_W} ${MAP_H}`}
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
            >
              {/* Soft inland grid */}
              <path
                d="M100 0V420M200 0V420M300 0V420M400 0V420M500 0V420M0 105H600M0 210H600M0 315H600"
                stroke="#163300"
                strokeOpacity="0.045"
                strokeWidth="1"
              />

              {/* Mediterranean Sea & Golf de Roses Coastline matching Girona coordinates */}
              <path
                d="M548 0 H600 V420 H478 C474 378 468 352 462 326 C458 304 468 282 454 265 C436 244 402 232 384 210 C366 188 350 166 348 142 C346 118 358 100 388 86 C424 68 466 64 494 68 C524 72 554 58 552 34 C550 18 544 8 548 0 Z"
                fill="#CFE2D8"
              />
              <path
                d="M548 0 C544 8 550 18 552 34 C554 58 524 72 494 68 C466 64 424 68 388 86 C358 100 346 118 348 142 C350 166 366 188 384 210 C402 232 436 244 454 265 C468 282 458 304 462 326 C468 352 474 378 478 420"
                stroke="#163300"
                strokeOpacity="0.32"
                strokeWidth="1.8"
                strokeDasharray="5 4"
              />

              {/* Subtle distance rings centered directly on L'Escala HQ */}
              <circle
                cx={HQ_X}
                cy={HQ_Y}
                r="76"
                stroke="#163300"
                strokeOpacity="0.11"
                strokeDasharray="4 4"
              />
              <circle
                cx={HQ_X}
                cy={HQ_Y}
                r="152"
                stroke="#163300"
                strokeOpacity="0.09"
                strokeDasharray="4 4"
              />
              <circle
                cx={HQ_X}
                cy={HQ_Y}
                r="242"
                stroke="#163300"
                strokeOpacity="0.07"
                strokeDasharray="4 4"
              />

              {/* Dynamic Curved Route Lines from L'Escala HQ to every municipality center */}
              {COVERAGE_ZONES.filter((z) => z.distanceKm > 0).map((zone) => {
                const tx = (zone.mapX / 100) * MAP_W;
                const ty = (zone.mapY / 100) * MAP_H;
                const isSelected = selectedZone.slug === zone.slug;
                return (
                  <path
                    key={`route-${zone.slug}`}
                    d={buildRoutePath(tx, ty)}
                    stroke={isSelected ? "#163300" : "#163300"}
                    strokeOpacity={isSelected ? 0.85 : 0.22}
                    strokeWidth={isSelected ? 2.6 : 1.4}
                    strokeDasharray={isSelected ? undefined : "4 4"}
                    strokeLinecap="round"
                  />
                );
              })}

              {/* Exact Endpoint Anchor Dots */}
              {COVERAGE_ZONES.map((zone) => {
                const cx = (zone.mapX / 100) * MAP_W;
                const cy = (zone.mapY / 100) * MAP_H;
                const isSelected = selectedZone.slug === zone.slug;
                return (
                  <circle
                    key={`dot-${zone.slug}`}
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 6 : 3.5}
                    fill={isSelected ? "#9FE870" : "#163300"}
                    stroke={isSelected ? "#163300" : "#FFFFFF"}
                    strokeWidth={isSelected ? 2 : 1.2}
                  />
                );
              })}

              {/* Subtle sea label */}
              <text
                x="530"
                y="246"
                textAnchor="middle"
                fill="#163300"
                fillOpacity="0.32"
                fontSize="10"
                fontWeight="700"
                letterSpacing="1.6"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
              >
                MAR
              </text>
              <text
                x="530"
                y="260"
                textAnchor="middle"
                fill="#163300"
                fillOpacity="0.32"
                fontSize="9"
                fontWeight="700"
                letterSpacing="1.4"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
              >
                MEDITERRÁNEO
              </text>
            </svg>

            {/* Interactive City Pins locked mathematically to (mapX%, mapY%) */}
            {COVERAGE_ZONES.map((zone) => {
              const isSelected = selectedZone.slug === zone.slug;
              const isHq = zone.distanceKm === 0;
              return (
                <button
                  key={zone.slug}
                  type="button"
                  onClick={() => setSelectedZone(zone)}
                  style={{ left: `${zone.mapX}%`, top: `${zone.mapY}%` }}
                  aria-pressed={isSelected}
                  className={cn(
                    "absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wise-forest",
                    isSelected ? "z-30" : "z-20"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold shadow-sm transition-colors duration-150 sm:px-3 sm:py-1.5 sm:text-[11px]",
                      isSelected
                        ? "bg-wise-forest text-wise-bright ring-2 ring-wise-bright"
                        : zone.onlyFinDeObra
                          ? "border border-wise-moss/35 bg-[#E2ECE6] text-wise-forest hover:bg-[#D0E1D7]"
                          : isHq
                            ? "bg-wise-bright text-wise-forest hover:bg-wise-bright-hover"
                            : "border border-wise-forest/15 bg-surface text-wise-forest hover:bg-wise-lime"
                    )}
                  >
                    <MapPin className="size-3 shrink-0" aria-hidden="true" />
                    <span className="whitespace-nowrap">
                      {zone.name.split("&")[0].trim()}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-xs font-medium text-wise-forest/75">
            {dict.zonesSection.hoverPinHint}
          </p>
        </div>

        {/* RIGHT 5 COLS: Zero-Jump Stacked Detail Card + Quick Selector */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          {/* CSS Grid [grid-area:1/1] locks height to the tallest town panel -> 0px shift */}
          <div className="ownet-card grid rounded-[26px] bg-surface p-5 sm:p-6">
            {COVERAGE_ZONES.map((zone) => {
              const isSelected = selectedZone.slug === zone.slug;
              return (
                <div
                  key={`panel-${zone.slug}`}
                  aria-hidden={!isSelected || undefined}
                  className={cn(
                    "[grid-area:1/1] flex flex-col justify-between transition-opacity duration-150",
                    isSelected
                      ? "visible z-10 opacity-100"
                      : "invisible pointer-events-none select-none opacity-0"
                  )}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-wise-bright/65 px-3 py-1 font-mono text-[11px] font-bold text-wise-forest">
                        {zone.distanceKm === 0
                          ? dict.zonesSection.hqBadge
                          : `${zone.distanceKm} km · L'Escala`}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-wise-leaf">
                        <Clock className="size-3.5" aria-hidden="true" />
                        <span>
                          {dict.zonesSection.responsePrefix} {zone.responseTime}
                        </span>
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl font-extrabold text-wise-forest">
                        {zone.name}
                      </h3>
                      <p className="text-xs font-semibold text-muted">
                        {zone.comarca}
                      </p>
                    </div>

                    {/* Service Scope Banner */}
                    <div
                      className={cn(
                        "flex items-start gap-2 rounded-2xl p-3 text-xs leading-snug font-semibold",
                        zone.onlyFinDeObra
                          ? "border border-wise-moss/25 bg-[#E2ECE6]/80 text-wise-forest"
                          : "bg-wise-bright/30 text-wise-forest"
                      )}
                    >
                      {zone.onlyFinDeObra ? (
                        <AlertCircle
                          className="mt-0.5 size-4 shrink-0 text-wise-moss"
                          aria-hidden="true"
                        />
                      ) : (
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-wise-leaf"
                          aria-hidden="true"
                        />
                      )}
                      <span>
                        {zone.onlyFinDeObra
                          ? dict.zonesSection.onlyFinDeObraNote
                          : dict.zonesSection.touristAllowedNote}
                      </span>
                    </div>

                    <div className="space-y-2 pt-1">
                      <p className="text-xs font-bold text-wise-forest">
                        {dict.zonesSection.neighborhoodsPrefix}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {zone.neighborhoods.map((nb) => (
                          <span
                            key={nb}
                            className="rounded-full bg-stone px-2.5 py-1 text-xs font-medium text-wise-forest"
                          >
                            {nb}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-stone pt-4">
                    <a
                      href="#reservar"
                      tabIndex={isSelected ? undefined : -1}
                      onClick={() => handleBookInZone(zone)}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-wise-bright px-4 py-2 text-xs font-bold text-wise-forest transition-colors hover:bg-wise-bright-hover"
                    >
                      <span>{dict.zonesSection.bookInZoneCta}</span>
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>

                    <a
                      href={`/zonas/${zone.slug}/`}
                      tabIndex={isSelected ? undefined : -1}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-stone px-4 py-2 text-xs font-semibold text-wise-forest transition-colors hover:bg-wise-forest hover:text-wise-bright"
                    >
                      <Navigation className="size-3.5" aria-hidden="true" />
                      <span>{dict.zonesSection.viewZonePageCta}</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Stable Town Pill Switcher */}
          <div className="ownet-card rounded-[24px] bg-wise-lime/35 p-4 sm:p-5">
            <div className="flex flex-wrap gap-2">
              {COVERAGE_ZONES.map((z) => (
                <button
                  key={z.slug}
                  type="button"
                  onClick={() => setSelectedZone(z)}
                  aria-pressed={selectedZone.slug === z.slug}
                  className={cn(
                    "cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
                    selectedZone.slug === z.slug
                      ? "bg-wise-forest text-wise-bright"
                      : z.onlyFinDeObra
                        ? "border border-wise-moss/25 bg-[#E2ECE6] text-wise-forest hover:bg-[#D0E1D7]"
                        : "bg-surface text-wise-forest hover:bg-wise-bright"
                  )}
                >
                  {z.name.split("&")[0].trim()}
                </button>
              ))}
            </div>

            <p className="mt-3 text-xs leading-relaxed font-medium text-wise-forest/85">
              {dict.zonesSection.spainCoverageNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

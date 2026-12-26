import { useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Compass,
  MapPin,
  Navigation,
  Search,
  X,
} from "lucide-react";
import { emitOwnetStatus } from "@/components/ui/status-feedback";
import { COVERAGE_ZONES, type ZoneSEOItem } from "@/data/business";
import { getUiStrings } from "@/i18n/ui-strings";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";

const MAP_W = 600;
const MAP_H = 420;

const HQ_ZONE = COVERAGE_ZONES[0];
const HQ_X = (HQ_ZONE.mapX / 100) * MAP_W;
const HQ_Y = (HQ_ZONE.mapY / 100) * MAP_H;

/**
 * Strictly 2 greens + 1 existing terracotta red:
 * - Green 1 (dark forest `#163300`): L'Escala HQ (base)
 * - Green 2 (light green `#D4F0BA` + dark forest text): nearby full-service towns
 * - Terracotta (`#C86D44`): farther Fin-de-Obra-only towns
 */
function getZonePalette(zone: ZoneSEOItem) {
  if (zone.distanceKm === 0) {
    return {
      pinBg: "bg-wise-forest text-white border border-wise-forest hover:bg-wise-forest-soft",
      lineHex: "#163300",
      dotHex: "#163300",
      cardAccentBg: "bg-wise-forest text-wise-bright",
      cardBanner: "border border-wise-forest/15 bg-wise-bright/28 text-wise-forest",
      cardBorder: "border-wise-forest/22",
      ctaBg: "bg-wise-bright text-wise-forest hover:bg-wise-bright-hover",
      iconColor: "text-wise-leaf",
    };
  }
  if (!zone.onlyFinDeObra) {
    return {
      pinBg: "bg-[#D4F0BA] text-wise-forest border border-wise-forest/18 hover:bg-[#C3E8A0]",
      lineHex: "#4E9A25",
      dotHex: "#4E9A25",
      cardAccentBg: "bg-[#D4F0BA] text-wise-forest",
      cardBanner: "border border-wise-forest/15 bg-[#ECF7E1] text-wise-forest",
      cardBorder: "border-[#4E9A25]/28",
      ctaBg: "bg-wise-bright text-wise-forest hover:bg-wise-bright-hover",
      iconColor: "text-wise-leaf",
    };
  }
  return {
    pinBg: "bg-terracotta text-white border border-terracotta-dark/30 hover:bg-terracotta-dark",
    lineHex: "#C86D44",
    dotHex: "#C86D44",
    cardAccentBg: "bg-terracotta-soft text-terracotta-dark",
    cardBanner: "border border-terracotta/25 bg-terracotta-soft text-terracotta-dark",
    cardBorder: "border-terracotta/28",
    ctaBg: "bg-terracotta text-white hover:bg-terracotta-dark",
    iconColor: "text-terracotta",
  };
}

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
  const ui = getUiStrings(dict.locale).zones;
  const [selectedZone, setSelectedZone] = useState<ZoneSEOItem>(COVERAGE_ZONES[0]);
  const [query, setQuery] = useState("");
  const sectionRef = useRef<HTMLElement | null>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const matchingZones = useMemo(() => {
    if (!normalizedQuery) return COVERAGE_ZONES;
    return COVERAGE_ZONES.filter(
      (z) =>
        z.name.toLowerCase().includes(normalizedQuery) ||
        z.comarca.toLowerCase().includes(normalizedQuery) ||
        z.neighborhoods.some((nb) => nb.toLowerCase().includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  const isZoneMatch = (zone: ZoneSEOItem) =>
    !normalizedQuery || matchingZones.some((m) => m.slug === zone.slug);

  const handleSelectZone = (zone: ZoneSEOItem) => {
    setSelectedZone(zone);
    emitOwnetStatus({
      message: ui.selectedToast(zone.name, zone.onlyFinDeObra),
      tone: "info",
      duration: 2600,
    });
  };

  const handleBookInZone = (zone: ZoneSEOItem) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("ownet:prefill-booking", {
          detail: {
            town: zone.name,
            serviceId: zone.onlyFinDeObra ? "fin-de-obra" : undefined,
            step: 2,
          },
        })
      );
      emitOwnetStatus({
        message: ui.bookToast(zone.name),
        tone: "ok",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="zonas"
      className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 sm:py-22"
    >
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div className="max-w-2xl space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-wise-bright/50 px-3.5 py-1.5 text-xs font-bold text-wise-forest">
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

        {/* Town / Neighborhood quick search */}
        <div className="relative w-full max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              const val = e.target.value;
              setQuery(val);
              const q = val.trim().toLowerCase();
              if (q) {
                const hit = COVERAGE_ZONES.find(
                  (z) =>
                    z.name.toLowerCase().includes(q) ||
                    z.neighborhoods.some((nb) => nb.toLowerCase().includes(q))
                );
                if (hit) setSelectedZone(hit);
              }
            }}
            placeholder={ui.searchPlaceholder}
            aria-label={ui.searchAria}
            className="min-h-[44px] w-full rounded-full border border-border-field/45 bg-surface py-2 pr-9 pl-10 text-sm font-medium text-ink shadow-xs transition-colors placeholder:text-muted/80 focus:border-wise-forest focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={ui.searchClearAria}
              className="absolute top-1/2 right-2 flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted hover:bg-stone hover:text-wise-forest"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* 3-Tier Legend (2 greens + 1 existing terracotta red) */}
      <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs font-semibold">
        <span className="inline-flex items-center gap-2 rounded-full bg-wise-forest px-3 py-1 text-white">
          <span className="size-2 rounded-full bg-wise-bright" aria-hidden="true" />
          {ui.hqPinLegend}
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-wise-forest/18 bg-[#D4F0BA] px-3 py-1 text-wise-forest">
          <span className="size-2 rounded-full bg-[#4E9A25]" aria-hidden="true" />
          {ui.nearLegend}
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-terracotta px-3 py-1 text-white">
          <span className="size-2 rounded-full bg-white" aria-hidden="true" />
          {ui.farLegend}
        </span>
      </div>

      <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-12">
        {/* LEFT 7 COLS: Shared Aspect-Ratio Coordinate Canvas */}
        <div className="ownet-card flex flex-col gap-3.5 rounded-[28px] bg-stone/85 p-4 sm:p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-surface/95 px-3 py-1 text-[11px] font-bold text-wise-forest shadow-xs">
              {ui.regionBadge}
            </span>
            <span className="rounded-full bg-wise-forest px-3 py-1 text-[11px] font-bold text-wise-bright">
              17130 L&apos;Escala
            </span>
          </div>

          {/* Exact 600x420 Shared Frame (SVG + HTML pins stay locked at every width) */}
          <div className="relative aspect-[600/420] w-full overflow-hidden rounded-[22px] border border-border-subtle bg-[#f3ede1]">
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
                fill="#d4e7dd"
              />
              <path
                d="M548 0 C544 8 550 18 552 34 C554 58 524 72 494 68 C466 64 424 68 388 86 C358 100 346 118 348 142 C350 166 366 188 384 210 C402 232 436 244 454 265 C468 282 458 304 462 326 C468 352 474 378 478 420"
                stroke="#163300"
                strokeOpacity="0.28"
                strokeWidth="1.8"
                strokeDasharray="5 4"
              />

              {/* Subtle distance rings centered directly on L'Escala HQ */}
              <circle
                cx={HQ_X}
                cy={HQ_Y}
                r="76"
                stroke="#163300"
                strokeOpacity="0.14"
                strokeDasharray="4 4"
              />
              <circle
                cx={HQ_X}
                cy={HQ_Y}
                r="152"
                stroke="#163300"
                strokeOpacity="0.1"
                strokeDasharray="4 4"
              />
              <circle
                cx={HQ_X}
                cy={HQ_Y}
                r="242"
                stroke="#C86D44"
                strokeOpacity="0.16"
                strokeDasharray="4 4"
              />

              {/* Dynamic Curved Route Lines matching each municipality badge color */}
              {COVERAGE_ZONES.filter((z) => z.distanceKm > 0).map((zone) => {
                const tx = (zone.mapX / 100) * MAP_W;
                const ty = (zone.mapY / 100) * MAP_H;
                const isSelected = selectedZone.slug === zone.slug;
                const palette = getZonePalette(zone);
                return (
                  <path
                    key={`route-${zone.slug}`}
                    d={buildRoutePath(tx, ty)}
                    stroke={palette.lineHex}
                    strokeOpacity={isSelected ? 0.95 : 0.45}
                    strokeWidth={isSelected ? 2.8 : 1.6}
                    strokeDasharray={isSelected ? undefined : "4 4"}
                    strokeLinecap="round"
                  />
                );
              })}

              {/* Exact Endpoint Anchor Dots matching badge color */}
              {COVERAGE_ZONES.map((zone) => {
                const cx = (zone.mapX / 100) * MAP_W;
                const cy = (zone.mapY / 100) * MAP_H;
                const isSelected = selectedZone.slug === zone.slug;
                const palette = getZonePalette(zone);
                return (
                  <circle
                    key={`dot-${zone.slug}`}
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 6 : 4}
                    fill={palette.dotHex}
                    stroke="#FFFFFF"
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
                fillOpacity="0.34"
                fontSize="10"
                fontWeight="700"
                letterSpacing="1.6"
              >
                {ui.seaLine1}
              </text>
              <text
                x="530"
                y="260"
                textAnchor="middle"
                fill="#163300"
                fillOpacity="0.34"
                fontSize="9"
                fontWeight="700"
                letterSpacing="1.4"
              >
                {ui.seaLine2}
              </text>
            </svg>

            {/* Interactive City Pins locked mathematically to (mapX%, mapY%) */}
            {COVERAGE_ZONES.map((zone) => {
              const isSelected = selectedZone.slug === zone.slug;
              const match = isZoneMatch(zone);
              const palette = getZonePalette(zone);
              return (
                <button
                  key={zone.slug}
                  type="button"
                  onClick={() => handleSelectZone(zone)}
                  style={{ left: `${zone.mapX}%`, top: `${zone.mapY}%` }}
                  aria-pressed={isSelected}
                  className={cn(
                    "absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wise-forest",
                    isSelected ? "z-30" : "z-20",
                    match ? "opacity-100" : "opacity-30"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold shadow-sm transition-all duration-150 sm:px-3 sm:py-1.5 sm:text-[11px]",
                      palette.pinBg,
                      isSelected && "scale-105 shadow-lg ring-2 ring-white"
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

          <p className="text-xs font-medium text-muted">
            {normalizedQuery && matchingZones.length === 0
              ? ui.noMatchText(query)
              : dict.zonesSection.hoverPinHint}
          </p>
        </div>

        {/* RIGHT 5 COLS: Zero-Jump Stacked Detail Card */}
        <div className="flex h-full flex-col lg:col-span-5">
          {/* CSS Grid [grid-area:1/1] locks height to the tallest town panel -> 0px shift */}
          <div
            className={cn(
              "ownet-card grid h-full rounded-[28px] border-2 bg-surface p-5 transition-colors duration-200 sm:p-6",
              getZonePalette(selectedZone).cardBorder
            )}
          >
            {COVERAGE_ZONES.map((zone) => {
              const isSelected = selectedZone.slug === zone.slug;
              const palette = getZonePalette(zone);
              return (
                <div
                  key={`panel-${zone.slug}`}
                  aria-hidden={!isSelected || undefined}
                  className={cn(
                    "[grid-area:1/1] flex flex-col justify-between transition-opacity duration-150",
                    isSelected
                      ? "visible z-10 opacity-100"
                      : "pointer-events-none invisible opacity-0 select-none"
                  )}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={cn(
                          "tabular-nums rounded-full px-3 py-1 text-[11px] font-bold",
                          palette.cardAccentBg
                        )}
                      >
                        {zone.distanceKm === 0
                          ? dict.zonesSection.hqBadge
                          : `${zone.distanceKm} km · L'Escala`}
                      </span>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 text-xs font-semibold",
                          palette.iconColor
                        )}
                      >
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

                    {/* Service Scope Banner matched to distance color */}
                    <div
                      className={cn(
                        "flex items-start gap-2 rounded-2xl p-3.5 text-xs leading-snug font-semibold",
                        palette.cardBanner
                      )}
                    >
                      {zone.onlyFinDeObra ? (
                        <AlertCircle
                          className={cn("mt-0.5 size-4 shrink-0", palette.iconColor)}
                          aria-hidden="true"
                        />
                      ) : (
                        <CheckCircle2
                          className={cn("mt-0.5 size-4 shrink-0", palette.iconColor)}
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

                  <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-border-subtle pt-4">
                    <a
                      href="#reservar"
                      tabIndex={isSelected ? undefined : -1}
                      onClick={() => handleBookInZone(zone)}
                      className={cn(
                        "inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4.5 py-2 text-xs font-bold shadow-xs transition-colors",
                        palette.ctaBg
                      )}
                    >
                      <span>{dict.zonesSection.bookInZoneCta}</span>
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>

                    <a
                      href={`/zonas/${zone.slug}/`}
                      tabIndex={isSelected ? undefined : -1}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-stone px-4 py-2 text-xs font-semibold text-wise-forest transition-colors hover:bg-wise-forest hover:text-wise-bright"
                    >
                      <Navigation className="size-3.5" aria-hidden="true" />
                      <span>{dict.zonesSection.viewZonePageCta}</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

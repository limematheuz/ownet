import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  MessageSquarePlus,
  Pause,
  Play,
  Star,
} from "lucide-react";
import { VerifiedReviewCard } from "@/components/ui/review-card";
import type { ClientReviewItem } from "@/i18n/types";

const wrapPos = (val: number, period: number) =>
  period > 0 ? ((val % period) + period) % period : 0;

/**
 * Dual-Row Continuously Animated Infinite Reviews Marquee + Manual Arrow Controls:
 * - Two counter-scrolling rows powered by sub-pixel requestAnimationFrame with seamless loop wrap
 * - Working Left (`<`) / Right (`>`) arrow buttons triggering smooth eased glides
 * - Pause/Play toggle + auto-pause on hover/focus + respects prefers-reduced-motion
 */
export function InfiniteReviewGrid({
  items,
  pauseLabel,
  playLabel,
  onAddReview,
  addReviewLabel = "Añadir reseña",
  googleMapsUrl,
  googleMapsCta = "Ver ficha real en Google Maps",
  addReviewPrompt,
}: {
  items: readonly ClientReviewItem[];
  pauseLabel: string;
  playLabel: string;
  onAddReview?: () => void;
  addReviewLabel?: string;
  googleMapsUrl?: string;
  googleMapsCta?: string;
  addReviewPrompt?: string;
}) {
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const rowARef = useRef<HTMLDivElement | null>(null);
  const rowBRef = useRef<HTMLDivElement | null>(null);
  const posARef = useRef(0);
  const posBRef = useRef(0);
  const tweenCancelRef = useRef<number | null>(null);
  const manualTweeningRef = useRef(false);

  const safeItems = items.length > 0 ? items : [];
  const half = Math.max(1, Math.floor(safeItems.length / 2));
  const rowA = safeItems;
  const rowB = [...safeItems.slice(half), ...safeItems.slice(0, half)];

  useEffect(() => {
    const elB = rowBRef.current;
    if (elB && posBRef.current === 0) {
      const halfB = elB.scrollWidth / 2;
      if (halfB > 0) {
        posBRef.current = halfB * 0.4;
        elB.scrollLeft = posBRef.current;
      }
    }
  }, [safeItems.length]);

  useEffect(() => {
    if (safeItems.length < 2 || paused || hovered) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(48, Math.max(0, now - lastTime));
      lastTime = now;
      const factor = dt / 16.667;

      if (!manualTweeningRef.current) {
        const elA = rowARef.current;
        if (elA) {
          const halfA = elA.scrollWidth / 2;
          if (halfA > 0) {
            posARef.current = wrapPos(posARef.current + 0.55 * factor, halfA);
            elA.scrollLeft = posARef.current;
          }
        }

        const elB = rowBRef.current;
        if (elB) {
          const halfB = elB.scrollWidth / 2;
          if (halfB > 0) {
            posBRef.current = wrapPos(posBRef.current - 0.5 * factor, halfB);
            elB.scrollLeft = posBRef.current;
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [safeItems.length, paused, hovered]);

  useEffect(() => {
    return () => {
      if (tweenCancelRef.current !== null) {
        window.cancelAnimationFrame(tweenCancelRef.current);
      }
    };
  }, []);

  const nudgeRows = (dir: -1 | 1) => {
    const elA = rowARef.current;
    const elB = rowBRef.current;
    if (!elA) return;

    if (tweenCancelRef.current !== null) {
      window.cancelAnimationFrame(tweenCancelRef.current);
      tweenCancelRef.current = null;
    }

    const firstCard = elA.querySelector("article") as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 16 : 366;
    const startA = posARef.current;
    const startB = posBRef.current;
    const halfA = elA.scrollWidth / 2;
    const halfB = elB ? elB.scrollWidth / 2 : 0;
    const duration = 340;
    const startTime = performance.now();

    manualTweeningRef.current = true;

    const animate = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);

      if (halfA > 0) {
        posARef.current = wrapPos(startA + dir * step * eased, halfA);
        elA.scrollLeft = posARef.current;
      }
      if (elB && halfB > 0) {
        posBRef.current = wrapPos(startB - dir * step * eased, halfB);
        elB.scrollLeft = posBRef.current;
      }

      if (t < 1) {
        tweenCancelRef.current = window.requestAnimationFrame(animate);
      } else {
        manualTweeningRef.current = false;
        tweenCancelRef.current = null;
      }
    };

    tweenCancelRef.current = window.requestAnimationFrame(animate);
  };

  if (safeItems.length === 0) {
    return (
      <div className="ownet-card mx-auto flex max-w-2xl flex-col items-center gap-5 rounded-[28px] bg-surface px-6 py-10 text-center sm:px-10">
        <div className="flex items-center gap-1 rounded-full bg-wise-bright/45 px-4 py-1.5 text-wise-forest">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              aria-hidden="true"
              className="size-4 fill-wise-forest text-wise-forest"
            />
          ))}
          <span className="ml-1.5 font-mono text-xs font-bold">5.0 · Google Maps</span>
        </div>

        <div className="space-y-2">
          <p className="font-display text-2xl font-extrabold text-wise-forest">
            Ownet · Servicios de Limpieza
          </p>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
            <MapPin className="size-3.5 text-wise-leaf" aria-hidden="true" />
            <span>Carrer de Naintré, 98-100 · 17130 L&apos;Escala</span>
          </p>
          {addReviewPrompt && (
            <p className="mx-auto max-w-md pt-1 text-sm leading-relaxed text-muted">
              {addReviewPrompt}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          {onAddReview && (
            <button
              type="button"
              onClick={onAddReview}
              className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-wise-bright px-6 py-2.5 text-sm font-bold text-wise-forest shadow-sm transition-colors hover:bg-wise-bright-hover"
            >
              <MessageSquarePlus className="size-4" aria-hidden="true" />
              <span>+ {addReviewLabel}</span>
            </button>
          )}

          {googleMapsUrl && (
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-wise-forest/15 bg-stone px-5 py-2.5 text-sm font-bold text-wise-forest transition-colors hover:bg-stone-deep"
            >
              <span>{googleMapsCta}</span>
              <ExternalLink className="size-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className="space-y-3.5"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      {/* Top Controls Bar: Google Link + Arrows + Pause/Play */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          {googleMapsUrl && (
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-wise-forest/15 bg-surface px-4 py-2 text-xs font-bold text-wise-forest shadow-xs transition-colors hover:bg-stone"
            >
              <span>{googleMapsCta}</span>
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        {safeItems.length >= 2 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => nudgeRows(-1)}
              aria-label="Reseña anterior"
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-wise-forest/15 bg-surface text-wise-forest shadow-xs transition-colors hover:bg-wise-bright"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => nudgeRows(1)}
              aria-label="Siguiente reseña"
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-wise-forest/15 bg-surface text-wise-forest shadow-xs transition-colors hover:bg-wise-bright"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? playLabel : pauseLabel}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-wise-forest/15 bg-surface px-3.5 py-1.5 font-mono text-xs font-semibold text-wise-forest shadow-xs transition-colors hover:bg-wise-bright/50"
            >
              {paused ? (
                <Play className="size-3.5" aria-hidden="true" />
              ) : (
                <Pause className="size-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {paused ? playLabel : pauseLabel}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Row 1 — glides continuously left, nudgeable with arrows */}
      <div
        ref={rowARef}
        className="flex gap-4 overflow-x-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {[...rowA, ...rowA].map((review, idx) => (
          <VerifiedReviewCard
            key={`ra-${review.id ?? review.name}-${idx}`}
            review={review}
            index={idx}
          />
        ))}
      </div>

      {/* Row 2 — glides continuously right, nudgeable with arrows */}
      <div
        ref={rowBRef}
        className="flex gap-4 overflow-x-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {[...rowB, ...rowB].map((review, idx) => (
          <VerifiedReviewCard
            key={`rb-${review.id ?? review.name}-${idx}`}
            review={review}
            index={idx + 2}
          />
        ))}
      </div>
    </div>
  );
}

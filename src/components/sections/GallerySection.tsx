import { useEffect, useRef, useState } from "react";
import { Camera, ChevronLeft, ChevronRight, Expand, MapPin } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { fetchPublishedPhotos, type GalleryPhotoRecord } from "@/lib/supabase";
import { getUiStrings } from "@/i18n/ui-strings";
import type { Dictionary } from "@/i18n/types";

/**
 * Single-Row Horizontal Snap Filmstrip Gallery (no filters, minimal vertical height on mobile).
 * Clicking any card opens the lightbox directly.
 */
export function GallerySection({ dict }: { dict: Dictionary }) {
  const ui = getUiStrings(dict.locale).gallery;
  const [photos, setPhotos] = useState<GalleryPhotoRecord[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [activePhotoId, setActivePhotoId] = useState<string | null>(null);
  const [visibleIdx, setVisibleIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let active = true;
    fetchPublishedPhotos().then((rows) => {
      if (!active) return;
      setPhotos(rows);
      if (rows.length > 0) {
        setActivePhotoId(rows[0].id);
      }
      setLoaded(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const getServiceLabel = (id: string) =>
    dict.servicesSection.items.find((s) => s.id === id)?.title ?? id;

  const activePhoto =
    photos.find((p) => p.id === activePhotoId) ?? photos[0] ?? null;

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    if (cards.length === 0) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let minDist = Infinity;
    cards.forEach((card, idx) => {
      const dist = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
      if (dist < minDist) {
        minDist = dist;
        best = idx;
      }
    });
    setVisibleIdx(best);
  };

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const step = first ? first.offsetWidth + 16 : 320;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section
      id="galeria"
      className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl space-y-2.5 sm:space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-wise-bright/50 px-3.5 py-1 text-xs font-bold text-wise-forest">
            <Camera className="size-3.5" aria-hidden="true" />
            <span>{dict.gallerySection.eyebrow}</span>
          </span>
          <h2 className="font-display text-2xl leading-tight font-extrabold tracking-tight text-wise-forest sm:text-4xl">
            {dict.gallerySection.title}
          </h2>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            {dict.gallerySection.subtitle}
          </p>
        </div>

        {photos.length > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label={ui.prevAria}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-surface text-wise-forest shadow-xs transition-colors hover:bg-wise-bright"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label={ui.nextAria}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-surface text-wise-forest shadow-xs transition-colors hover:bg-wise-bright"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {!loaded ? (
        <div className="mt-7 flex gap-4 overflow-hidden">
          {[0, 1, 2].map((n) => (
            <div
              key={n}
              className="aspect-4/5 w-[78vw] shrink-0 animate-pulse rounded-[24px] bg-stone sm:w-[46%] lg:w-[31%]"
            />
          ))}
        </div>
      ) : photos.length === 0 ? (
        <div className="ownet-card mt-7 rounded-[28px] bg-surface p-8 text-center text-sm font-medium text-muted">
          {dict.gallerySection.emptyState}
        </div>
      ) : (
        <div className="mt-7 space-y-3">
          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0"
          >
            {photos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => {
                  setActivePhotoId(photo.id);
                  setLightboxOpen(true);
                }}
                aria-label={`Ampliar ${photo.title} — ${photo.town}`}
                className="ownet-card group relative aspect-4/5 w-[78vw] shrink-0 snap-start cursor-pointer overflow-hidden rounded-[24px] bg-stone text-left sm:w-[46%] lg:w-[31%]"
              >
                <img
                  src={photo.image_url}
                  alt={`${photo.title} — ${photo.town}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Top Badge + Zoom Icon */}
                <div className="pointer-events-none absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
                  <span className="max-w-[76%] truncate rounded-full bg-wise-forest/85 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                    {getServiceLabel(photo.service_id)}
                  </span>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface/92 text-wise-forest shadow-xs backdrop-blur-xs transition-colors group-hover:bg-wise-bright">
                    <Expand className="size-3.5" aria-hidden="true" />
                  </span>
                </div>

                {/* Bottom Forest Gradient Caption */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d2000]/92 via-[#163300]/58 to-transparent p-4 pt-12">
                  <span className="inline-flex items-center gap-1 rounded-full bg-wise-bright px-2.5 py-0.5 text-[11px] font-bold text-wise-forest">
                    <MapPin className="size-3 shrink-0" aria-hidden="true" />
                    <span>{photo.town}</span>
                  </span>
                  <p className="mt-1.5 line-clamp-2 font-display text-sm leading-snug font-extrabold text-white sm:text-base">
                    {photo.title}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs font-semibold text-muted">
            <span className="tabular-nums">
              {Math.min(visibleIdx + 1, photos.length)} / {photos.length}
            </span>
            <span>{ui.tapToZoomHint}</span>
          </div>
        </div>
      )}

      {/* Lightbox Dialog */}
      {activePhoto && (
        <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
          <DialogContent
            closeLabel={ui.closeLabel}
            className="w-[min(920px,calc(100vw-2rem))] bg-surface p-4 sm:p-6"
          >
            <DialogHeader className="pb-3">
              <DialogTitle className="text-lg sm:text-xl">
                {activePhoto.title}
              </DialogTitle>
              <DialogDescription>
                {getServiceLabel(activePhoto.service_id)} · {activePhoto.town}
              </DialogDescription>
            </DialogHeader>
            <div className="mt-4 overflow-hidden rounded-2xl bg-stone">
              <img
                src={activePhoto.image_url}
                alt={`${activePhoto.title} — ${activePhoto.town}`}
                className="max-h-[70dvh] w-full object-contain"
              />
            </div>
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
}

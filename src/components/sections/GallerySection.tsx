import { useEffect, useState } from "react";
import { Camera, Expand, MapPin } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { fetchPublishedPhotos, type GalleryPhotoRecord } from "@/lib/supabase";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";

/**
 * Interactive LayoutGrid + Cutout Spotlight Mosaic (no slider, compact mobile height).
 * Clicking any bento thumbnail updates the featured stage in place.
 */
export function GallerySection({ dict }: { dict: Dictionary }) {
  const [photos, setPhotos] = useState<GalleryPhotoRecord[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [activePhotoId, setActivePhotoId] = useState<string | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [showAllThumbs, setShowAllThumbs] = useState(false);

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

  const activeIndex = Math.max(
    0,
    photos.findIndex((p) => p.id === activePhotoId)
  );
  const activePhoto = photos[activeIndex] ?? photos[0];

  const hasOverflowMobile = !showAllThumbs && photos.length > 8;
  const visibleMobileThumbs = hasOverflowMobile ? photos.slice(0, 7) : photos;
  const remainingCount = photos.length - 7;

  return (
    <section
      id="galeria"
      className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 sm:py-20"
    >
      <div className="max-w-2xl space-y-2.5 sm:space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-wise-bright/50 px-3 py-1 font-mono text-xs font-bold text-wise-forest">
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

      {!loaded ? (
        <div className="mt-6 grid gap-3 lg:grid-cols-12 lg:gap-6">
          <div className="aspect-16/10 animate-pulse rounded-[24px] bg-stone lg:col-span-7" />
          <div className="grid grid-cols-3 gap-2 lg:col-span-5 lg:grid-cols-2 lg:gap-3">
            {[0, 1, 2].map((n) => (
              <div
                key={n}
                className="aspect-4/3 animate-pulse rounded-xl bg-stone lg:aspect-16/10"
              />
            ))}
          </div>
        </div>
      ) : photos.length === 0 || !activePhoto ? (
        <div className="ownet-card mt-6 rounded-[24px] bg-surface p-8 text-center text-sm font-medium text-muted">
          {dict.gallerySection.emptyState}
        </div>
      ) : (
        <div className="mt-6 grid items-start gap-3 lg:mt-8 lg:grid-cols-12 lg:gap-6">
          {/* Featured Cutout Spotlight Stage */}
          <div className="ownet-card group relative aspect-16/10 w-full overflow-hidden rounded-[22px] bg-stone sm:rounded-[26px] lg:col-span-7">
            <img
              key={activePhoto.id}
              src={activePhoto.image_url}
              alt={`${activePhoto.title} — ${activePhoto.town}`}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />

            {/* Top Cutout Pills: Service + Counter/Expand */}
            <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
              <span className="max-w-[70%] truncate rounded-full bg-wise-forest/88 px-3 py-1 text-[11px] font-bold text-wise-bright backdrop-blur-md">
                {getServiceLabel(activePhoto.service_id)}
              </span>

              <div className="pointer-events-auto flex items-center gap-1.5">
                <span className="rounded-full bg-white/92 px-2.5 py-1 font-mono text-[11px] font-bold text-wise-forest shadow-xs backdrop-blur-xs">
                  {activeIndex + 1} / {photos.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Ampliar fotografía"
                  className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/92 text-wise-forest shadow-xs backdrop-blur-xs transition-colors hover:bg-wise-bright"
                >
                  <Expand className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Bottom Cutout Caption Bar */}
            <div className="absolute inset-x-3 bottom-3 flex flex-col items-start gap-1.5 rounded-2xl border border-wise-forest/10 bg-white/94 px-3.5 py-2.5 shadow-sm backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-4 sm:py-3">
              <p className="w-full font-display text-xs leading-snug font-extrabold text-wise-forest sm:w-auto sm:truncate sm:text-base">
                {activePhoto.title}
              </p>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-wise-bright/45 px-2.5 py-0.5 text-[11px] font-bold text-wise-forest">
                <MapPin className="size-3 shrink-0 text-wise-forest" aria-hidden="true" />
                <span>{activePhoto.town}</span>
              </span>
            </div>
          </div>

          {/* Interactive Bento Thumbnail Mosaic (NO Slider, Compact Mobile Matrix) */}
          <div className="lg:col-span-5">
            {/* Mobile & Tablet compact 3/4-column matrix */}
            <div
              className={cn(
                "grid gap-2 lg:hidden",
                photos.length <= 3 ? "grid-cols-3" : "grid-cols-4"
              )}
            >
              {visibleMobileThumbs.map((photo) => {
                const isSelected = photo.id === activePhoto.id;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setActivePhotoId(photo.id)}
                    aria-pressed={isSelected}
                    aria-label={`${photo.title} — ${photo.town}`}
                    className={cn(
                      "relative aspect-4/3 w-full cursor-pointer overflow-hidden rounded-xl border transition-all",
                      isSelected
                        ? "border-wise-forest ring-2 ring-wise-bright shadow-sm"
                        : "border-wise-forest/12 opacity-75 hover:opacity-100"
                    )}
                  >
                    <img
                      src={photo.image_url}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-wise-forest/12"
                      />
                    )}
                  </button>
                );
              })}

              {hasOverflowMobile && (
                <button
                  type="button"
                  onClick={() => setShowAllThumbs(true)}
                  className="flex aspect-4/3 w-full cursor-pointer items-center justify-center rounded-xl border border-wise-forest/15 bg-wise-forest font-mono text-xs font-extrabold text-wise-bright transition-colors hover:bg-wise-forest-soft"
                >
                  +{remainingCount}
                </button>
              )}
            </div>

            {/* Desktop 2-column Bento Mosaic */}
            <div className="hidden grid-cols-2 gap-3 lg:grid">
              {photos.map((photo) => {
                const isSelected = photo.id === activePhoto.id;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setActivePhotoId(photo.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      "group relative aspect-16/10 w-full cursor-pointer overflow-hidden rounded-2xl border text-left transition-all",
                      isSelected
                        ? "border-wise-forest ring-2 ring-wise-bright shadow-md"
                        : "border-wise-forest/12 opacity-85 hover:border-wise-forest/35 hover:opacity-100"
                    )}
                  >
                    <img
                      src={photo.image_url}
                      alt={`${photo.title} — ${photo.town}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div
                      className={cn(
                        "absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d2000]/88 via-[#0d2000]/45 to-transparent p-2.5 pt-6 transition-opacity",
                        isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                      )}
                    >
                      <p className="truncate text-[11px] font-bold text-white">
                        {photo.title}
                      </p>
                      <p className="truncate text-[10px] font-medium text-wise-bright">
                        {photo.town}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Dialog */}
      {activePhoto && (
        <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
          <DialogContent
            closeLabel="Cerrar"
            className="w-[min(920px,calc(100vw-2rem))] p-4 sm:p-6"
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

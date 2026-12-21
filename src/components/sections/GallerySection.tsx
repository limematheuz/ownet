import { useEffect, useState } from "react";
import { Camera, MapPin } from "lucide-react";
import { fetchPublishedPhotos, type GalleryPhotoRecord } from "@/lib/supabase";
import type { Dictionary } from "@/i18n/types";

/**
 * Live Work Gallery Section displaying published `.webp` photos uploaded via `/admin/`.
 */
export function GallerySection({ dict }: { dict: Dictionary }) {
  const [photos, setPhotos] = useState<GalleryPhotoRecord[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    fetchPublishedPhotos().then((rows) => {
      if (!active) return;
      setPhotos(rows);
      setLoaded(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const getServiceLabel = (id: string) =>
    dict.servicesSection.items.find((s) => s.id === id)?.title ?? id;

  return (
    <section
      id="galeria"
      className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 sm:py-22"
    >
      <div className="max-w-2xl space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-wise-bright/50 px-3 py-1 font-mono text-xs font-bold text-wise-forest">
          <Camera className="size-3.5" aria-hidden="true" />
          <span>{dict.gallerySection.eyebrow}</span>
        </span>
        <h2 className="font-display text-3xl leading-tight font-extrabold tracking-tight text-wise-forest sm:text-4xl">
          {dict.gallerySection.title}
        </h2>
        <p className="text-base leading-relaxed text-muted">
          {dict.gallerySection.subtitle}
        </p>
      </div>

      {!loaded ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((n) => (
            <div
              key={n}
              className="aspect-16/10 animate-pulse rounded-[22px] bg-stone"
            />
          ))}
        </div>
      ) : photos.length === 0 ? (
        <div className="ownet-card mt-8 rounded-[24px] bg-surface p-8 text-center text-sm font-medium text-muted">
          {dict.gallerySection.emptyState}
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo) => (
            <figure
              key={photo.id}
              className="ownet-card group flex flex-col overflow-hidden rounded-[22px] bg-surface transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-16/10 w-full overflow-hidden bg-stone">
                <img
                  src={photo.image_url}
                  alt={`${photo.title} — ${photo.town}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-wise-forest/85 px-2.5 py-1 text-[11px] font-semibold text-wise-bright backdrop-blur-xs">
                  {getServiceLabel(photo.service_id)}
                </span>
              </div>
              <figcaption className="flex flex-1 flex-col justify-between gap-2 p-4">
                <p className="font-display text-sm font-bold text-wise-forest sm:text-base">
                  {photo.title}
                </p>
                <div className="flex items-center gap-2 text-xs font-medium text-muted">
                  <span className="inline-flex items-center gap-1 text-wise-forest">
                    <MapPin className="size-3.5 text-wise-leaf" aria-hidden="true" />
                    <span>{photo.town}</span>
                  </span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { ServiceCutoutCard } from "@/components/ui/cutout-card";
import { SERVICE_META, type ServiceId } from "@/data/business";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type FilterKey = "all" | "turistico" | "hogar" | "empresas";

/**
 * Balanced 2 + 3 Desktop Bento Grid + Smooth Mobile Horizontal Snap Carousel
 * for the 5 real Ownet services with full-bleed real photography.
 */
export function ServicesSection({ dict }: { dict: Dictionary }) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [activeSlide, setActiveSlide] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const filteredItems = dict.servicesSection.items.filter((item) => {
    if (filter === "all") return true;
    return SERVICE_META[item.id].category === filter;
  });

  useEffect(() => {
    setActiveSlide(0);
    if (gridRef.current) {
      gridRef.current.scrollTo({ left: 0, behavior: "auto" });
    }
  }, [filter]);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".services-header-reveal", {
        y: 18,
        opacity: 0,
        duration: 0.45,
        stagger: 0.07,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  useGSAP(
    () => {
      if (!gridRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const cards = gridRef.current.querySelectorAll(".service-bento-card");
      gsap.fromTo(
        cards,
        { y: 16, scale: 0.98, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.35,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "transform,opacity",
        }
      );
    },
    { dependencies: [filter], scope: gridRef }
  );

  const handleTrackScroll = () => {
    const el = gridRef.current;
    if (!el || window.innerWidth >= 640) return;
    const slides = Array.from(el.children) as HTMLElement[];
    if (slides.length === 0) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let closestIdx = 0;
    let minDist = Infinity;
    slides.forEach((child, idx) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(childCenter - center);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });
    setActiveSlide(closestIdx);
  };

  const scrollToSlide = (idx: number) => {
    const el = gridRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(filteredItems.length - 1, idx));
    const target = el.children[clamped] as HTMLElement | undefined;
    if (!target) return;
    el.scrollTo({
      left: target.offsetLeft - (el.clientWidth - target.offsetWidth) / 2,
      behavior: "smooth",
    });
    setActiveSlide(clamped);
  };

  const handleSelectForBooking = (id: ServiceId) => {
    const srv = dict.servicesSection.items.find((s) => s.id === id);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("ownet:prefill-booking", {
          detail: {
            serviceId: id,
            serviceTitle: srv?.title ?? "",
          },
        })
      );
    }
  };

  const filterButtons: { id: FilterKey; label: string }[] = [
    { id: "all", label: dict.servicesSection.filters.all },
    { id: "turistico", label: dict.servicesSection.filters.turistico },
    { id: "hogar", label: dict.servicesSection.filters.hogar },
    { id: "empresas", label: dict.servicesSection.filters.empresas },
  ];

  return (
    <section
      ref={sectionRef}
      id="servicios"
      className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 sm:py-22"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl space-y-3">
          <span className="services-header-reveal inline-flex items-center gap-1.5 rounded-full bg-wise-bright/50 px-3 py-1 font-mono text-xs font-bold text-wise-forest">
            <Sparkles className="size-3.5" aria-hidden="true" />
            <span>{dict.servicesSection.eyebrow}</span>
          </span>
          <h2 className="services-header-reveal font-display text-3xl leading-tight font-extrabold tracking-tight text-wise-forest sm:text-4xl">
            {dict.servicesSection.title}
          </h2>
          <p className="services-header-reveal text-base leading-relaxed text-muted">
            {dict.servicesSection.subtitle}
          </p>
        </div>

        <div
          role="group"
          aria-label={dict.servicesSection.eyebrow}
          className="services-header-reveal flex flex-wrap gap-2"
        >
          {filterButtons.map((btn) => {
            const active = filter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                aria-pressed={active}
                className={cn(
                  "min-h-[40px] cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm",
                  active
                    ? "bg-wise-forest text-white shadow-sm"
                    : "border border-wise-forest/12 bg-surface text-wise-forest hover:bg-stone"
                )}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile: Horizontal Snap Carousel | Desktop: 6-col Bento (2 wide top + 3 bottom) */}
      <div
        ref={gridRef}
        onScroll={handleTrackScroll}
        className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:mt-9 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-6"
      >
        {filteredItems.map((service, index) => {
          const meta = SERVICE_META[service.id];
          const isFeatured = filter === "all" && index < 2;
          return (
            <div
              key={service.id}
              className={cn(
                "flex w-[85vw] max-w-[340px] shrink-0 snap-center sm:w-auto sm:max-w-none sm:shrink",
                filter === "all"
                  ? isFeatured
                    ? "lg:col-span-3"
                    : "lg:col-span-2"
                  : filteredItems.length === 1
                    ? "lg:col-span-6"
                    : "lg:col-span-3"
              )}
            >
              <ServiceCutoutCard
                service={service}
                imageSrc={meta.image}
                tone={meta.tone}
                featured={isFeatured}
                detailHref={`/servicios/${meta.slug}/`}
                previewTriggerLabel={dict.servicesSection.previewTriggerLabel}
                previewHeading={dict.servicesSection.previewHeading}
                bookServiceCta={dict.servicesSection.bookServiceCta}
                viewDetailLabel={dict.servicesSection.viewDetailLabel}
                onSelectForBooking={handleSelectForBooking}
              />
            </div>
          );
        })}
      </div>

      {/* Mobile Carousel Controls */}
      {filteredItems.length > 1 && (
        <div className="mt-4 flex items-center justify-center gap-3 sm:hidden">
          <button
            type="button"
            onClick={() => scrollToSlide(activeSlide - 1)}
            disabled={activeSlide === 0}
            aria-label="Servicio anterior"
            className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-wise-forest/15 bg-surface text-wise-forest shadow-xs transition-colors hover:bg-wise-bright disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-1.5">
            {filteredItems.map((srv, idx) => (
              <button
                key={srv.id}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-label={`${idx + 1}: ${srv.title}`}
                aria-current={idx === activeSlide ? "true" : undefined}
                className={cn(
                  "h-2 cursor-pointer rounded-full transition-all duration-200",
                  idx === activeSlide
                    ? "w-6 bg-wise-forest"
                    : "w-2 bg-wise-forest/25"
                )}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToSlide(activeSlide + 1)}
            disabled={activeSlide === filteredItems.length - 1}
            aria-label="Siguiente servicio"
            className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-wise-forest/15 bg-surface text-wise-forest shadow-xs transition-colors hover:bg-wise-bright disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}

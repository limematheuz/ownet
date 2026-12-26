import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ChevronLeft, ChevronRight, LayoutGrid } from "lucide-react";
import { ServiceCutoutCard } from "@/components/ui/cutout-card";
import { emitOwnetStatus } from "@/components/ui/status-feedback";
import { SERVICE_META, type ServiceId } from "@/data/business";
import { getUiStrings } from "@/i18n/ui-strings";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Services Section (filterless bento view with inline room/zone tabs per card, 5 locales)
 */
export function ServicesSection({ dict }: { dict: Dictionary }) {
  const ui = getUiStrings(dict.locale).services;
  const [activeSlide, setActiveSlide] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const services = dict.servicesSection.items;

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
        scrollTrigger: { trigger: sectionRef.current, start: "top 82%", once: true },
      });
    },
    { scope: sectionRef }
  );

  useGSAP(
    () => {
      if (!gridRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const cards = gridRef.current.querySelectorAll(".service-bento-card");
      gsap.fromTo(
        cards,
        { y: 16, scale: 0.985, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.36,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: gridRef.current, start: "top 85%", once: true },
        }
      );
    },
    { dependencies: [], scope: gridRef }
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
      const dist = Math.abs(child.offsetLeft + child.offsetWidth / 2 - center);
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
    const clamped = Math.max(0, Math.min(services.length - 1, idx));
    const target = el.children[clamped] as HTMLElement | undefined;
    if (!target) return;
    el.scrollTo({
      left: target.offsetLeft - (el.clientWidth - target.offsetWidth) / 2,
      behavior: "smooth",
    });
    setActiveSlide(clamped);
  };

  const handleSelectForBooking = (id: ServiceId) => {
    const srv = services.find((s) => s.id === id);
    window.dispatchEvent(
      new CustomEvent("ownet:prefill-booking", {
        detail: { serviceId: id, serviceTitle: srv?.title ?? "" },
      })
    );
    emitOwnetStatus({
      message: ui.addedToast(srv?.title ?? ""),
      tone: "ok",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="servicios"
      className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 sm:py-22"
    >
      <div className="max-w-2xl space-y-3">
        <span className="services-header-reveal inline-flex items-center gap-1.5 rounded-full bg-wise-bright/45 px-3.5 py-1 text-xs font-semibold text-wise-forest">
          <LayoutGrid className="size-3.5" aria-hidden="true" />
          <span>{dict.servicesSection.eyebrow}</span>
        </span>
        <h2 className="services-header-reveal font-display text-3xl leading-tight font-bold tracking-tight text-wise-forest sm:text-4xl">
          {dict.servicesSection.title}
        </h2>
        <p className="services-header-reveal text-base leading-relaxed text-muted">
          {dict.servicesSection.subtitle}
        </p>
      </div>

      {/* Mobile Horizontal Snap Carousel | Desktop 6-col Bento */}
      <div
        ref={gridRef}
        onScroll={handleTrackScroll}
        className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-6"
      >
        {services.map((service, index) => {
          const meta = SERVICE_META[service.id];
          const isFeatured = index < 2;
          return (
            <div
              key={service.id}
              className={cn(
                "flex w-[86vw] max-w-[340px] shrink-0 snap-center sm:w-auto sm:max-w-none sm:shrink",
                isFeatured ? "lg:col-span-3" : "lg:col-span-2"
              )}
            >
              <ServiceCutoutCard
                service={service}
                imageSrc={meta.image}
                tone={meta.tone}
                featured={isFeatured}
                spaceGroup={ui.cardSpaces[service.id]}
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
      {services.length > 1 && (
        <div className="mt-4 flex items-center justify-center gap-3 sm:hidden">
          <button
            type="button"
            onClick={() => scrollToSlide(activeSlide - 1)}
            disabled={activeSlide === 0}
            aria-label="Servicio anterior"
            className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-surface text-wise-forest shadow-xs hover:bg-wise-bright disabled:opacity-40"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-1.5">
            {services.map((srv, idx) => (
              <button
                key={srv.id}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-label={`${idx + 1}: ${srv.title}`}
                aria-current={idx === activeSlide ? "true" : undefined}
                className={cn(
                  "h-2 cursor-pointer rounded-full transition-all duration-200",
                  idx === activeSlide ? "w-6 bg-wise-forest" : "w-2 bg-wise-forest/25"
                )}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToSlide(activeSlide + 1)}
            disabled={activeSlide === services.length - 1}
            aria-label="Siguiente servicio"
            className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-surface text-wise-forest shadow-xs hover:bg-wise-bright disabled:opacity-40"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}

import { useId, useRef, useState } from "react";
import { MoveHorizontal, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BeforeAfterSliderProps {
  beforeImg: string;
  afterImg: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel: string;
  afterLabel: string;
  ariaLabel: string;
  className?: string;
}

/**
 * Clean Accessible Interactive Before & After Drag Slider.
 */
export function BeforeAfterSlider({
  beforeImg,
  afterImg,
  beforeAlt,
  afterAlt,
  beforeLabel,
  afterLabel,
  ariaLabel,
  className,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sliderId = useId();

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, Math.round(pct * 10) / 10)));
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={(e) => {
        setIsDragging(true);
        (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (!isDragging) return;
        updateFromClientX(e.clientX);
      }}
      onPointerUp={() => setIsDragging(false)}
      onPointerCancel={() => setIsDragging(false)}
      style={{ touchAction: "pan-y" }}
      className={cn(
        "ownet-card group relative aspect-16/10 w-full overflow-hidden rounded-[24px] bg-wise-forest select-none",
        className
      )}
    >
      <img
        src={afterImg}
        alt={afterAlt}
        loading="lazy"
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      <div
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        className="pointer-events-none absolute inset-0 h-full w-full will-change-[clip-path]"
      >
        <img
          src={beforeImg}
          alt={beforeAlt}
          loading="lazy"
          draggable={false}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="pointer-events-none absolute top-3.5 left-3.5 z-20">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/92 px-3 py-1 text-xs font-bold text-wise-forest shadow-sm backdrop-blur-xs">
          {beforeLabel}
        </span>
      </div>

      <div className="pointer-events-none absolute top-3.5 right-3.5 z-20">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-wise-bright px-3 py-1 text-xs font-bold text-wise-forest shadow-sm">
          <Sparkles className="size-3.5" aria-hidden="true" />
          <span>{afterLabel}</span>
        </span>
      </div>

      <div
        aria-hidden="true"
        style={{ left: `${position}%` }}
        className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
      >
        <div className="h-full w-[2.5px] bg-white shadow-md" />
        <div
          className={cn(
            "absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-wise-bright text-wise-forest shadow-lg transition-transform duration-150",
            isDragging ? "scale-110" : "group-hover:scale-105"
          )}
        >
          <MoveHorizontal className="size-5 stroke-[2.25]" />
        </div>
      </div>

      <label htmlFor={sliderId} className="visually-hidden">
        {ariaLabel}
      </label>
      <input
        id={sliderId}
        type="range"
        min={4}
        max={96}
        step={1}
        value={Math.round(position)}
        aria-valuetext={`${Math.round(position)}% ${beforeLabel} / ${100 - Math.round(position)}% ${afterLabel}`}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="ba-range-input absolute inset-0 z-30"
      />
    </div>
  );
}

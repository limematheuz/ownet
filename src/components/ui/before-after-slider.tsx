import { useId, useRef, useState } from "react";
import { CheckCircle2, MoveHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BeforeAfterSliderProps {
  beforeImg: string;
  afterImg: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel: string;
  afterLabel: string;
  compareLabel?: string;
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
  compareLabel = "Comparar",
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
    <div className={cn("space-y-3", className)}>
      <div className="ownet-card rounded-[28px] bg-surface p-2 sm:p-2.5">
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
          className="group relative aspect-16/10 w-full overflow-hidden rounded-[20px] bg-wise-forest select-none"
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
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/94 px-3 py-1 text-xs font-bold text-wise-forest shadow-sm backdrop-blur-xs">
              {beforeLabel}
            </span>
          </div>

          <div className="pointer-events-none absolute top-3.5 right-3.5 z-20">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-wise-bright px-3 py-1 text-xs font-bold text-wise-forest shadow-sm">
              <CheckCircle2 className="size-3.5" aria-hidden="true" />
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
                "absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-wise-bright text-wise-forest shadow-lg transition-transform duration-150",
                isDragging ? "scale-110" : "group-hover:scale-105"
              )}
            >
              <MoveHorizontal className="size-5 stroke-[2.25]" />
            </div>
          </div>

          <label htmlFor={sliderId} className="sr-only">
            {ariaLabel}
          </label>
          <input
            id={sliderId}
            type="range"
            min={4}
            max={96}
            step={1}
            value={Math.round(position)}
            aria-valuetext={
              position >= 68
                ? beforeLabel
                : position <= 32
                  ? afterLabel
                  : compareLabel
            }
            onChange={(e) => setPosition(Number(e.target.value))}
            className="ba-range-input absolute inset-0 z-30"
          />
        </div>
      </div>

      {/* Quick comparison preset buttons (N7 flexibility) */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {[
          { label: beforeLabel, value: 92 },
          { label: compareLabel, value: 50 },
          { label: afterLabel, value: 8 },
        ].map((preset) => {
          const active = Math.abs(position - preset.value) <= 6;
          return (
            <button
              key={preset.label}
              type="button"
              onClick={() => setPosition(preset.value)}
              aria-pressed={active}
              className={cn(
                "min-h-[36px] cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                active
                  ? "bg-wise-forest text-wise-bright shadow-xs"
                  : "border border-border-subtle bg-surface text-wise-forest hover:bg-terracotta-soft"
              )}
            >
              {preset.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

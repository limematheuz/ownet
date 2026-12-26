import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { OwnetMark, OwnetWordmark } from "@/components/ui/logo";
import type { Dictionary } from "@/i18n/types";

gsap.registerPlugin(useGSAP);

const SESSION_KEY = "ownet_intro_seen_v5";

/**
 * Snappy (~1s) Warm Botanical Intro Splash with circular iris exit.
 */
export function IntroSplash({ copy }: { copy: Dictionary["intro"] }) {
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<SVGCircleElement | null>(null);
  const markRef = useRef<HTMLDivElement | null>(null);
  const wordRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === "1";
    const paused = document.documentElement.classList.contains("ownet-motion-paused");
    if (reduced || alreadySeen || paused) {
      setVisible(false);
    }
  }, []);

  useGSAP(
    () => {
      if (!visible || !rootRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setVisible(false);
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          try {
            window.sessionStorage.setItem(SESSION_KEY, "1");
          } catch {
            // ignore
          }
          setVisible(false);
        },
      });

      gsap.set(rootRef.current, { clipPath: "circle(150% at 50% 50%)" });

      tl.fromTo(
        markRef.current,
        { scale: 0.82, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.34, ease: "back.out(1.4)" }
      )
        .fromTo(
          ringRef.current,
          { strokeDashoffset: 290 },
          { strokeDashoffset: 0, duration: 0.44, ease: "power2.inOut" },
          "-=0.3"
        )
        .fromTo(
          wordRef.current,
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.3, ease: "power3.out" },
          "-=0.26"
        )
        .to(
          rootRef.current,
          {
            clipPath: "circle(0% at 50% 6%)",
            duration: 0.46,
            ease: "expo.inOut",
          },
          "+=0.06"
        );
    },
    { dependencies: [visible], scope: rootRef }
  );

  const handleSkip = () => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      aria-label="Ownet intro"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-canvas will-change-[clip-path]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(159,232,112,0.28),transparent_56%)]"
      />

      <div className="relative z-10 flex flex-col items-center gap-4 px-6 text-center">
        <div className="relative flex size-24 items-center justify-center sm:size-28">
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            className="absolute inset-0 size-full -rotate-90"
            fill="none"
          >
            <circle cx="50" cy="50" r="46" stroke="#163300" strokeOpacity="0.12" strokeWidth="2" />
            <circle
              ref={ringRef}
              cx="50"
              cy="50"
              r="46"
              stroke="#163300"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="290"
              strokeDashoffset="290"
            />
          </svg>
          <div ref={markRef}>
            <OwnetMark tone="forest" className="h-12 w-auto sm:h-14" />
          </div>
        </div>

        <div className="overflow-hidden py-0.5">
          <div ref={wordRef}>
            <OwnetWordmark tone="forest" className="mx-auto h-5 w-auto" />
          </div>
        </div>
        <p className="text-xs font-semibold tracking-wide text-muted">
          {copy.location}
        </p>
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="absolute right-5 bottom-6 z-20 min-h-[40px] cursor-pointer rounded-full border border-wise-forest/15 bg-surface px-4 py-1.5 text-xs font-semibold text-wise-forest shadow-xs transition-colors hover:bg-wise-bright"
      >
        {copy.skip}
      </button>
    </div>
  );
}

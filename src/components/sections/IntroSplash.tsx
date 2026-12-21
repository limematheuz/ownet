import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { OwnetMark, OwnetWordmark } from "@/components/ui/logo";
import type { Dictionary } from "@/i18n/types";

gsap.registerPlugin(useGSAP);

const SESSION_KEY = "ownet_intro_seen_v4";

/**
 * Botanical Droplet Bloom & Circular Iris Reveal Opening Animation:
 * - Single forest-green backdrop with subtle radial lime glow
 * - Orbital SVG stroke ring draws around the blooming Ownet mark
 * - Masked OWNET wordmark rises crisply beneath
 * - Exits with a circular iris clip-path contracting toward the top navbar logo
 */
export function IntroSplash({ copy }: { copy: Dictionary["intro"] }) {
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<SVGCircleElement | null>(null);
  const markRef = useRef<HTMLDivElement | null>(null);
  const wordRef = useRef<HTMLDivElement | null>(null);
  const metaRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === "1";
    if (reduced || alreadySeen) {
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
            // ignore private mode restrictions
          }
          setVisible(false);
        },
      });

      gsap.set(rootRef.current, { clipPath: "circle(150% at 50% 50%)" });

      tl.fromTo(
        markRef.current,
        { scale: 0.76, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.48, ease: "back.out(1.6)" }
      )
        .fromTo(
          ringRef.current,
          { strokeDashoffset: 290 },
          { strokeDashoffset: 0, duration: 0.62, ease: "power2.inOut" },
          "-=0.42"
        )
        .fromTo(
          wordRef.current,
          { yPercent: 118, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.4, ease: "power3.out" },
          "-=0.38"
        )
        .fromTo(
          metaRef.current,
          { y: 8, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" },
          "-=0.22"
        )
        .to(
          [markRef.current, wordRef.current, metaRef.current],
          { opacity: 0, scale: 0.94, duration: 0.22, ease: "power2.in" },
          "+=0.14"
        )
        .to(
          rootRef.current,
          {
            clipPath: "circle(0% at 50% 6%)",
            duration: 0.58,
            ease: "expo.inOut",
          },
          "-=0.06"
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
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-wise-forest will-change-[clip-path]"
    >
      {/* Subtle radial botanical glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(159,232,112,0.18),transparent_56%)]"
      />

      {/* Center Stage (open, borderless) */}
      <div className="relative z-10 flex flex-col items-center gap-5 px-6 text-center text-white">
        <div className="relative flex size-28 items-center justify-center sm:size-32">
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            className="absolute inset-0 size-full -rotate-90"
            fill="none"
          >
            <circle
              cx="50"
              cy="50"
              r="46"
              stroke="#FFFFFF"
              strokeOpacity="0.14"
              strokeWidth="1.5"
            />
            <circle
              ref={ringRef}
              cx="50"
              cy="50"
              r="46"
              stroke="#9FE870"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="290"
              strokeDashoffset="290"
            />
          </svg>

          <div ref={markRef} className="flex items-center justify-center">
            <OwnetMark tone="white" className="h-14 w-auto sm:h-16" />
          </div>
        </div>

        <div className="space-y-2">
          <div className="overflow-hidden py-0.5">
            <div ref={wordRef}>
              <OwnetWordmark tone="white" className="mx-auto h-5 w-auto sm:h-6" />
            </div>
          </div>

          <p
            ref={metaRef}
            className="font-mono text-[11px] font-semibold tracking-[0.18em] text-wise-bright uppercase"
          >
            {copy.location}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="absolute right-4 bottom-5 z-20 cursor-pointer rounded-full border border-white/22 bg-white/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-white/90 transition-colors hover:bg-wise-bright hover:text-wise-forest"
      >
        {copy.skip}
      </button>
    </div>
  );
}

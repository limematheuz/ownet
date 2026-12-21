import { useId } from "react";
import type { ServiceId } from "@/data/business";
import { cn } from "@/lib/utils";

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("size-4 shrink-0", className)}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

// Exact traced geometry from zoomed reference (456x512, dx=-74 -> viewBox 0 0 340 412).
// Water condensation droplets omitted. Strictly #163300 and #FFFFFF (zero light green).
const DROPLET_PATH =
  "M170 13 C172 58 201 96 230 124 C247 141 254 162 254 184.5 A84 84 0 0 1 86 184.5 C86 162 93 141 110 124 C139 96 168 58 170 13 Z";
const CLOVER_PETAL =
  "M0 -2 C-4 -10 -21 -18 -21.5 -32.5 C-22 -44 -12.5 -50.5 0 -50.5 C12.5 -50.5 22 -44 21.5 -32.5 C21 -18 4 -10 0 -2 Z";
const CLOVER_STEM =
  "M168 183 C168.5 205 176 227 193.5 245 L198.5 241.5 C181.5 224.5 173.5 204 172.2 183 Z";
const DROPLET_HIGHLIGHT =
  "M97 168 C94 212 127 254 190 257 C134 261 91 221 97 168 Z";
const CRESCENT_UPPER_LOBE =
  "M17.5 179 A167 167 0 0 0 324 176 A165 165 0 0 1 321.5 293 A180 180 0 0 1 17.5 179 Z";
const CRESCENT_LOWER_LOBE =
  "M15 182 A182 182 0 0 0 319.5 298.5 A165 165 0 0 1 15 182 Z";

const WORDMARK_O =
  "M32.5 0 C51.2 0 65 11.8 65 28 C65 44.2 51.2 56 32.5 56 C13.8 56 0 44.2 0 28 C0 11.8 13.8 0 32.5 0 Z M32.5 11.8 C20.8 11.8 13.2 18.6 13.2 28 C13.2 37.4 20.8 44.2 32.5 44.2 C44.2 44.2 51.8 37.4 51.8 28 C51.8 18.6 44.2 11.8 32.5 11.8 Z";
const WORDMARK_W =
  "M75 1 H89 L101 37 L113 5 H125 L137 37 L149 1 H163 L143 55 H131 L119 22 L107 55 H95 Z";
const WORDMARK_N =
  "M179 55 V1 H192 L222 35 V1 H235 V55 H222 L192 21 V55 Z";
const WORDMARK_E =
  "M256 55 V1 H302 V12.5 H269.5 V22.2 H298 V33.2 H269.5 V43.5 H303 V55 Z";
const WORDMARK_T =
  "M316 1 H368 V12.8 H348.8 V55 H335.2 V12.8 H316 Z";

function CloverShape({ fill }: { fill: string }) {
  return (
    <g fill={fill}>
      <g transform="translate(170 178)">
        <path d={CLOVER_PETAL} transform="rotate(-41)" />
        <path d={CLOVER_PETAL} transform="rotate(49)" />
        <path d={CLOVER_PETAL} transform="rotate(139)" />
        <path d={CLOVER_PETAL} transform="rotate(229)" />
        <circle cx="0" cy="0" r="4.8" />
      </g>
      <path d={CLOVER_STEM} />
    </g>
  );
}

/**
 * Ownet geometric vector wordmark (zero system font dependency).
 */
export function OwnetWordmark({
  className,
  tone = "forest",
}: {
  className?: string;
  tone?: "forest" | "white";
}) {
  const fill = tone === "white" ? "#FFFFFF" : "#163300";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 368 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-4 w-auto shrink-0", className)}
    >
      <g fill={fill}>
        <path d={WORDMARK_O} fillRule="evenodd" />
        <path d={WORDMARK_W} />
        <path d={WORDMARK_N} />
        <path d={WORDMARK_E} />
        <path d={WORDMARK_T} />
      </g>
    </svg>
  );
}

/**
 * Pure Ownet Brandmark (ZERO light green — strictly #163300 and #FFFFFF):
 * - tone="forest": #163300 droplet & two-lobe crescent + pure #FFFFFF 4-leaf clover & highlight
 * - tone="white": 100% pure #FFFFFF ("todo blanco") using SVG <mask> to cut out clover, stem & highlight
 */
export function OwnetMark({
  className,
  inverted = false,
  tone,
}: {
  className?: string;
  inverted?: boolean;
  tone?: "forest" | "white";
}) {
  const rawId = useId();
  const maskId = `ownet-mark-mask-${rawId.replace(/:/g, "")}`;
  const effectiveTone: "forest" | "white" = tone ?? (inverted ? "white" : "forest");
  const isWhite = effectiveTone === "white";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 340 412"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-9 w-auto shrink-0", className)}
    >
      {isWhite ? (
        <>
          <defs>
            <mask
              id={maskId}
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="340"
              height="412"
            >
              <rect x="0" y="0" width="340" height="412" fill="#FFFFFF" />
              <CloverShape fill="#000000" />
              <path d={DROPLET_HIGHLIGHT} fill="#000000" />
            </mask>
          </defs>
          <path d={DROPLET_PATH} fill="#FFFFFF" mask={`url(#${maskId})`} />
          <path d={CRESCENT_UPPER_LOBE} fill="#FFFFFF" />
          <path d={CRESCENT_LOWER_LOBE} fill="#FFFFFF" />
        </>
      ) : (
        <>
          <path d={DROPLET_PATH} fill="#163300" />
          <path d={DROPLET_HIGHLIGHT} fill="#FFFFFF" />
          <CloverShape fill="#FFFFFF" />
          <path d={CRESCENT_UPPER_LOBE} fill="#163300" />
          <path d={CRESCENT_LOWER_LOBE} fill="#163300" />
        </>
      )}
    </svg>
  );
}

/**
 * Ownet Brand Logo Lockups (Strictly dark forest #163300 & white #FFFFFF — zero light green)
 * - variant="icon" (or iconOnly): solo isotipo
 * - variant="horizontal": isotipo + vector OWNET
 * - variant="vertical": isotipo arriba + vector OWNET abajo
 * - variant="web": isotipo + vector OWNET + .es
 */
export function OwnetLogo({
  className,
  inverted = false,
  tone,
  iconOnly = false,
  variant = "horizontal",
}: {
  className?: string;
  inverted?: boolean;
  tone?: "forest" | "white";
  iconOnly?: boolean;
  variant?: "icon" | "horizontal" | "vertical" | "web";
}) {
  const effectiveTone: "forest" | "white" = tone ?? (inverted ? "white" : "forest");
  const isWhite = effectiveTone === "white";
  const effectiveVariant = iconOnly ? "icon" : variant;

  if (effectiveVariant === "icon") {
    return (
      <span className={cn("inline-flex items-center justify-center select-none", className)}>
        <OwnetMark
          tone={effectiveTone}
          className="h-10 w-auto transition-transform duration-200 group-hover:scale-105"
        />
      </span>
    );
  }

  if (effectiveVariant === "vertical") {
    return (
      <span className={cn("inline-flex flex-col items-center gap-2.5 select-none", className)}>
        <OwnetMark tone={effectiveTone} className="h-20 w-auto sm:h-24" />
        <OwnetWordmark tone={effectiveTone} className="h-5 w-auto" />
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <OwnetMark
        tone={effectiveTone}
        className="h-9 w-auto shrink-0 transition-transform duration-200 group-hover:scale-105 sm:h-10"
      />
      <span className="inline-flex items-baseline gap-0.5">
        <OwnetWordmark tone={effectiveTone} className="h-[15px] w-auto sm:h-[17px]" />
        {effectiveVariant === "web" && (
          <span
            className={cn(
              "font-display text-sm leading-none font-bold tracking-normal lowercase",
              isWhite ? "text-white/85" : "text-wise-forest/80"
            )}
          >
            .es
          </span>
        )}
      </span>
    </span>
  );
}

/**
 * Refined Editorial Mediterranean Arch Window Showcase Artwork for Hero Block.
 */
export function HeroShowcaseArtwork({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 280 220"
      fill="none"
      className={cn("h-auto w-full", className)}
    >
      <defs>
        <linearGradient id="hs-sky" x1="140" y1="22" x2="140" y2="142" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D7F3C8" />
          <stop offset="65%" stopColor="#F5FBF0" />
          <stop offset="100%" stopColor="#CBEAD6" />
        </linearGradient>
        <linearGradient id="hs-sea" x1="140" y1="112" x2="140" y2="178" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B8A72" />
          <stop offset="100%" stopColor="#1B5642" />
        </linearGradient>
        <linearGradient id="hs-beam" x1="70" y1="30" x2="210" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <clipPath id="hs-arch-clip">
          <path d="M56 176V96C56 49.608 93.608 12 140 12C186.392 12 224 49.608 224 96V176H56Z" />
        </clipPath>
      </defs>

      <circle cx="140" cy="110" r="102" fill="#9FE870" fillOpacity="0.14" />

      <path
        d="M48 182V96C48 45.19 89.19 4 140 4C190.81 4 232 45.19 232 96V182H48Z"
        fill="#FFFFFF"
        fillOpacity="0.96"
      />

      <g clipPath="url(#hs-arch-clip)">
        <rect x="56" y="12" width="168" height="164" fill="url(#hs-sky)" />
        <circle cx="182" cy="64" r="22" fill="#F6D172" />
        <circle cx="182" cy="64" r="32" fill="#F6D172" fillOpacity="0.24" />
        <path
          d="M48 126C78 100 112 104 144 120C170 132 198 112 232 122V148H48V126Z"
          fill="#6FA37A"
          fillOpacity="0.52"
        />
        <rect x="56" y="122" width="168" height="58" fill="url(#hs-sea)" />
        <path d="M100 138H152" stroke="#D7F5D8" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7" />
        <path d="M126 149H190" stroke="#9FE870" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.65" />
        <path d="M84 160H136" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.45" />
        <polygon points="88,12 132,12 94,176 58,176" fill="url(#hs-beam)" />
        <polygon points="148,12 170,12 132,176 112,176" fill="url(#hs-beam)" fillOpacity="0.55" />
      </g>

      <line x1="140" y1="12" x2="140" y2="176" stroke="#FFFFFF" strokeWidth="4" />
      <line x1="56" y1="112" x2="224" y2="112" stroke="#FFFFFF" strokeWidth="3.5" />

      <rect x="36" y="176" width="208" height="12" rx="6" fill="#FFFFFF" />
      <rect x="40" y="186" width="200" height="6" rx="3" fill="#9FE870" fillOpacity="0.45" />

      <path d="M68 176C68 164 73 158 76 156V149H84V156C87 158 92 164 92 176H68Z" fill="#DCE5D4" />
      <ellipse cx="80" cy="149" rx="5" ry="1.8" fill="#B5C4A8" />
      <path d="M80 149C78 136 82 122 92 110" stroke="#355E4B" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="76" cy="134" rx="7" ry="3.2" transform="rotate(-32 76 134)" fill="#5CB338" />
      <ellipse cx="88" cy="128" rx="7" ry="3.2" transform="rotate(28 88 128)" fill="#9FE870" />
      <ellipse cx="85" cy="116" rx="6" ry="2.8" transform="rotate(-24 85 116)" fill="#7EC857" />

      <path
        d="M214 38L217 47L226 50L217 53L214 62L211 53L202 50L211 47L214 38Z"
        fill="#9FE870"
      />
      <path
        d="M54 44L56 50L62 52L56 54L54 60L52 54L46 52L52 50L54 44Z"
        fill="#FFFFFF"
      />
      <circle cx="242" cy="76" r="4" fill="#9FE870" fillOpacity="0.85" />
      <circle cx="28" cy="108" r="3" fill="#FFFFFF" fillOpacity="0.7" />
    </svg>
  );
}

/**
 * Compatibility helper returning the dark forest / white Ownet mark.
 */
export function ServiceSceneIllustration({
  serviceId,
  className,
}: {
  serviceId: ServiceId;
  className?: string;
}) {
  return <OwnetMark className={className} tone={serviceId === "oficinas" ? "white" : "forest"} />;
}

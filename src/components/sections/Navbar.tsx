import { useEffect, useState } from "react";
import {
  CalendarCheck2,
  Camera,
  ChevronDown,
  ClipboardList,
  Globe,
  HelpCircle,
  Home,
  Lock,
  MapPin,
  Sparkles,
  SplitSquareHorizontal,
  Star,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { OwnetLogo } from "@/components/ui/logo";
import { LOCALE_META, LOCALES, type Dictionary, type Locale } from "@/i18n";
import { cn } from "@/lib/utils";

/**
 * Single Primary Translucent Top Navigation Bar (Desktop `lg+`):
 * - All-white horizontal logo (isotipo + OWNET)
 * - 4 primary links visible (`Inicio`, `Servicios`, `Resultados`, `Opiniones`)
 * - Secondary links (`Galería`, `Proceso`, `Zonas`, `FAQ`, `Panel Admin`) in shadcn `DropdownMenu`
 * - Language switcher in shadcn `DropdownMenu` + `Reservar` lime CTA
 */
export function Navbar({
  dict,
  locale,
  homePrefix = "",
}: {
  dict: Dictionary;
  locale: Locale;
  homePrefix?: string;
}) {
  const [active, setActive] = useState<string>("top");

  useEffect(() => {
    const sectionIds = [
      "top",
      "servicios",
      "antes-despues",
      "galeria",
      "como-trabajamos",
      "zonas",
      "opiniones",
      "faq",
      "reservar",
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-28% 0px -56% 0px", threshold: 0.05 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const primaryLinks = [
    { id: "top", href: `${homePrefix}#top`, label: dict.dock.home, icon: Home },
    {
      id: "servicios",
      href: `${homePrefix}#servicios`,
      label: dict.dock.services,
      icon: Sparkles,
    },
    {
      id: "antes-despues",
      href: `${homePrefix}#antes-despues`,
      label: dict.dock.beforeAfter,
      icon: SplitSquareHorizontal,
    },
    {
      id: "opiniones",
      href: `${homePrefix}#opiniones`,
      label: dict.dock.reviews,
      icon: Star,
    },
  ];

  const secondaryLinks = [
    {
      id: "galeria",
      href: `${homePrefix}#galeria`,
      label: dict.dock.gallery,
      icon: Camera,
    },
    {
      id: "como-trabajamos",
      href: `${homePrefix}#como-trabajamos`,
      label: dict.dock.process,
      icon: ClipboardList,
    },
    {
      id: "zonas",
      href: `${homePrefix}#zonas`,
      label: dict.dock.zones,
      icon: MapPin,
    },
    {
      id: "faq",
      href: `${homePrefix}#faq`,
      label: dict.dock.faq,
      icon: HelpCircle,
    },
  ];

  const isSecondaryActive = secondaryLinks.some((l) => l.id === active);

  return (
    <header className="sticky top-0 z-40 hidden px-6 pt-3 lg:block">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex items-center justify-between gap-3 rounded-[24px] border border-white/18 bg-[#163300]/82 px-4 py-2 text-white shadow-[0_14px_38px_rgba(22,51,0,0.22)] backdrop-blur-xl backdrop-saturate-150">
          {/* Left: All-White Horizontal Logo (isotipo + OWNET) */}
          <a
            href={LOCALE_META[locale].path}
            aria-label="Ownet — Inicio"
            className="group shrink-0 rounded-xl focus-visible:outline-offset-4"
          >
            <OwnetLogo variant="horizontal" tone="white" />
          </a>

          {/* Center Nav (Desktop only — sole desktop bar) */}
          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-1 lg:flex"
          >
            {primaryLinks.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-2xl px-3.5 text-xs font-semibold whitespace-nowrap transition-all duration-200",
                    isActive
                      ? "bg-wise-bright/18 text-wise-bright ring-1 ring-inset ring-wise-bright/30"
                      : "text-white/85 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <Icon className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-1 left-1/2 h-[3px] w-4 -translate-x-1/2 rounded-full bg-wise-bright shadow-[0_0_10px_2px_rgba(159,232,112,0.85)]"
                    />
                  )}
                </a>
              );
            })}

            {/* Unified "Más" Shadcn DropdownMenu for secondary sections + Panel Admin */}
            <DropdownMenu>
              <DropdownMenuTrigger
                className={cn(
                  "group relative inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-2xl px-3.5 text-xs font-semibold whitespace-nowrap transition-all duration-200",
                  isSecondaryActive
                    ? "bg-wise-bright/18 text-wise-bright ring-1 ring-inset ring-wise-bright/30"
                    : "text-white/85 hover:bg-white/10 hover:text-white data-[popup-open]:bg-wise-bright/18 data-[popup-open]:text-wise-bright"
                )}
              >
                <span>{dict.dock.more}</span>
                <ChevronDown
                  className="size-3.5 transition-transform duration-200 group-data-[popup-open]:rotate-180"
                  aria-hidden="true"
                />
                {isSecondaryActive && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-1 left-1/2 h-[3px] w-4 -translate-x-1/2 rounded-full bg-wise-bright shadow-[0_0_10px_2px_rgba(159,232,112,0.85)]"
                  />
                )}
              </DropdownMenuTrigger>

              <DropdownMenuContent variant="forest" align="end" sideOffset={10} className="w-52">
                {secondaryLinks.map((item) => {
                  const Icon = item.icon;
                  const isActive = active === item.id;
                  return (
                    <DropdownMenuLinkItem
                      key={item.id}
                      href={item.href}
                      className={cn(
                        "py-2.5",
                        isActive
                          ? "bg-wise-bright text-wise-forest data-[highlighted]:bg-wise-bright"
                          : "text-white/90 data-[highlighted]:bg-white/12 data-[highlighted]:text-wise-bright"
                      )}
                    >
                      <Icon className="size-4 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </DropdownMenuLinkItem>
                  );
                })}

                <DropdownMenuSeparator className="bg-white/14" />

                <DropdownMenuLinkItem
                  href="/admin/"
                  className="py-2.5 font-bold text-wise-bright data-[highlighted]:bg-wise-bright data-[highlighted]:text-wise-forest"
                >
                  <Lock className="size-4 shrink-0" aria-hidden="true" />
                  <span>Panel {dict.nav.adminLabel}</span>
                </DropdownMenuLinkItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          {/* Right Controls */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Language Switcher Shadcn DropdownMenu */}
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label={dict.nav.languageMenuLabel}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded-2xl bg-white/10 px-2.5 font-mono text-[11px] font-bold text-white/95 transition-colors hover:bg-white/18 hover:text-wise-bright data-[popup-open]:bg-white/18 data-[popup-open]:text-wise-bright sm:px-3"
              >
                <Globe className="size-3.5 shrink-0" aria-hidden="true" />
                <span>{LOCALE_META[locale].short}</span>
              </DropdownMenuTrigger>

              <DropdownMenuContent variant="forest" align="end" sideOffset={10} className="w-40">
                {LOCALES.map((loc) => {
                  const meta = LOCALE_META[loc];
                  const isCurrent = loc === locale;
                  return (
                    <DropdownMenuLinkItem
                      key={loc}
                      href={meta.path}
                      hrefLang={meta.hreflang}
                      className={cn(
                        "justify-between",
                        isCurrent
                          ? "bg-wise-bright text-wise-forest data-[highlighted]:bg-wise-bright"
                          : "text-white/90 data-[highlighted]:bg-white/12"
                      )}
                    >
                      <span>{meta.label}</span>
                      <span className="font-mono text-[10px] uppercase opacity-80">
                        {meta.short}
                      </span>
                    </DropdownMenuLinkItem>
                  );
                })}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Desktop Book CTA */}
            <a
              href={`${homePrefix}#reservar`}
              className={cn(
                "inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-2xl bg-wise-bright px-4 py-2 text-xs font-bold whitespace-nowrap text-wise-forest shadow-sm transition-colors hover:bg-wise-lime",
                active === "reservar" && "ring-2 ring-white/75"
              )}
            >
              <CalendarCheck2 className="size-4 shrink-0" aria-hidden="true" />
              <span>{dict.dock.book}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

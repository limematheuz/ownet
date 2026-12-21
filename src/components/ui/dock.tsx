import { useEffect, useState } from "react";
import {
  CalendarCheck2,
  Camera,
  ChevronUp,
  ClipboardList,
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
import { LOCALE_META, LOCALES, type Dictionary, type Locale } from "@/i18n";
import { cn } from "@/lib/utils";

/**
 * Compact Mobile & Tablet Only Floating Bottom Dock (`lg:hidden`):
 * - 3 primary links (`Inicio`, `Servicios`, `Resultados`)
 * - 1 upward `Más ▴` shadcn `DropdownMenu` containing secondary links + languages + Panel Admin
 * - 1 `Reservar` lime CTA
 */
export function FloatingDock({
  labels,
  locale = "es",
  homePrefix = "",
}: {
  labels: Dictionary["dock"];
  locale?: Locale;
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
      { rootMargin: "-30% 0px -54% 0px", threshold: 0.05 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const primaryItems = [
    { id: "top", href: `${homePrefix}#top`, label: labels.home, icon: Home },
    {
      id: "servicios",
      href: `${homePrefix}#servicios`,
      label: labels.services,
      icon: Sparkles,
    },
    {
      id: "antes-despues",
      href: `${homePrefix}#antes-despues`,
      label: labels.beforeAfter,
      icon: SplitSquareHorizontal,
    },
  ];

  const secondaryItems = [
    {
      id: "opiniones",
      href: `${homePrefix}#opiniones`,
      label: labels.reviews,
      icon: Star,
    },
    {
      id: "zonas",
      href: `${homePrefix}#zonas`,
      label: labels.zones,
      icon: MapPin,
    },
    {
      id: "galeria",
      href: `${homePrefix}#galeria`,
      label: labels.gallery,
      icon: Camera,
    },
    {
      id: "como-trabajamos",
      href: `${homePrefix}#como-trabajamos`,
      label: labels.process,
      icon: ClipboardList,
    },
    {
      id: "faq",
      href: `${homePrefix}#faq`,
      label: labels.faq,
      icon: HelpCircle,
    },
  ];

  const isSecondaryActive = secondaryItems.some((item) => item.id === active);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 lg:hidden">
      <nav
        aria-label="Navegación rápida móvil"
        className="pointer-events-auto relative flex w-full max-w-[480px] items-center justify-between gap-1 rounded-[22px] border border-white/18 bg-[#163300]/78 p-1.5 text-white shadow-[0_14px_38px_rgba(22,51,0,0.28)] backdrop-blur-xl backdrop-saturate-150"
      >
        {primaryItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              aria-current={isActive ? "location" : undefined}
              className={cn(
                "relative flex min-h-[46px] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-[16px] px-1.5 pt-1.5 pb-2 text-[10px] font-semibold transition-all duration-200 sm:flex-row sm:gap-1.5 sm:px-2.5 sm:text-xs",
                isActive
                  ? "bg-wise-bright/18 text-wise-bright ring-1 ring-inset ring-wise-bright/30"
                  : "text-white/85 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">{item.label}</span>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1 left-1/2 h-[2.5px] w-3.5 -translate-x-1/2 rounded-full bg-wise-bright shadow-[0_0_8px_1.5px_rgba(159,232,112,0.85)]"
                />
              )}
            </a>
          );
        })}

        {/* Unified "Más" Upward Shadcn DropdownMenu */}
        <DropdownMenu>
          <DropdownMenuTrigger
            className={cn(
              "group relative flex min-h-[46px] min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[16px] px-1.5 pt-1.5 pb-2 text-[10px] font-semibold transition-all duration-200 sm:flex-row sm:gap-1.5 sm:px-2.5 sm:text-xs",
              isSecondaryActive
                ? "bg-wise-bright/18 text-wise-bright ring-1 ring-inset ring-wise-bright/30"
                : "text-white/85 hover:bg-white/10 hover:text-white data-[popup-open]:bg-wise-bright/18 data-[popup-open]:text-wise-bright"
            )}
          >
            <ChevronUp
              className="size-4 shrink-0 transition-transform duration-200 group-data-[popup-open]:rotate-180"
              aria-hidden="true"
            />
            <span className="whitespace-nowrap">{labels.more}</span>
            {isSecondaryActive && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1 left-1/2 h-[2.5px] w-3.5 -translate-x-1/2 rounded-full bg-wise-bright shadow-[0_0_8px_1.5px_rgba(159,232,112,0.85)]"
              />
            )}
          </DropdownMenuTrigger>

          <DropdownMenuContent
            variant="forest"
            side="top"
            align="end"
            sideOffset={12}
            className="w-52"
          >
            {secondaryItems.map((item) => {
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

            {/* Compact 5-language switcher for mobile & tablet */}
            <div className="flex items-center justify-between gap-1 px-1 py-1">
              {LOCALES.map((loc) => {
                const meta = LOCALE_META[loc];
                const isCurrent = loc === locale;
                return (
                  <a
                    key={loc}
                    href={meta.path}
                    hrefLang={meta.hreflang}
                    className={cn(
                      "flex-1 rounded-lg py-1.5 text-center font-mono text-[10px] font-bold uppercase transition-colors",
                      isCurrent
                        ? "bg-wise-bright text-wise-forest"
                        : "bg-white/10 text-white/85 hover:bg-white/20"
                    )}
                  >
                    {meta.short}
                  </a>
                );
              })}
            </div>

            <DropdownMenuSeparator className="bg-white/14" />

            <DropdownMenuLinkItem
              href="/admin/"
              className="py-2.5 font-bold text-wise-bright data-[highlighted]:bg-wise-bright data-[highlighted]:text-wise-forest"
            >
              <Lock className="size-4 shrink-0" aria-hidden="true" />
              <span>Panel Admin</span>
            </DropdownMenuLinkItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <a
          href={`${homePrefix}#reservar`}
          className={cn(
            "flex min-h-[46px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-[16px] bg-wise-bright px-3 py-1.5 text-[10px] font-bold text-wise-forest shadow-sm transition-colors hover:bg-wise-lime sm:flex-row sm:gap-1.5 sm:px-4 sm:text-xs",
            active === "reservar" && "ring-2 ring-white/75"
          )}
        >
          <CalendarCheck2 className="size-4 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">{labels.book}</span>
        </a>
      </nav>
    </div>
  );
}

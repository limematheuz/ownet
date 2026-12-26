import { useEffect, useState } from "react";
import {
  CalendarCheck2,
  Camera,
  ChevronDown,
  ClipboardList,
  Globe,
  HelpCircle,
  Home,
  LayoutGrid,
  Lock,
  MapPin,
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
import { useActiveSection } from "@/lib/use-active-section";
import { LOCALE_META, LOCALES, type Dictionary, type Locale } from "@/i18n";
import { getUiStrings } from "@/i18n/ui-strings";
import { cn } from "@/lib/utils";

/**
 * Verdant-Inspired Transparent Rounded-Full Floating Navigation Bar (Desktop `lg+`):
 * - Shared glass surface token across header bar and dropdown popups.
 * - Deterministic ScrollSpy via `useActiveSection()` (empty inside `#reservar`/`footer`).
 * - Comfortable minimum pill widths, `LayoutGrid` for Servicios, never-white `Reservar` CTA.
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
  const ui = getUiStrings(locale);
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [hasHeroTop, setHasHeroTop] = useState(true);

  useEffect(() => {
    setHasHeroTop(Boolean(document.getElementById("top")));
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const primaryLinks = [
    { id: "top", href: `${homePrefix}#top`, label: dict.dock.home, icon: Home },
    {
      id: "servicios",
      href: `${homePrefix}#servicios`,
      label: dict.dock.services,
      icon: LayoutGrid,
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
  const isOverHero = hasHeroTop && !scrolled;

  const glassSurfaceClass = isOverHero
    ? "border-white/24 bg-white/12 shadow-[0_12px_36px_rgba(10,24,4,0.18)] backdrop-blur-2xl backdrop-saturate-150"
    : "border-white/22 bg-[#163300]/72 shadow-[0_14px_38px_rgba(15,32,4,0.22)] backdrop-blur-2xl backdrop-saturate-180";

  return (
    <header className="sticky top-0 z-40 hidden px-6 pt-3 lg:block">
      <div className="mx-auto max-w-[1320px]">
        <div
          className={cn(
            "flex items-center justify-between gap-3 rounded-full border px-4 py-1.5 text-white transition-all duration-300",
            glassSurfaceClass
          )}
        >
          {/* Left: All-White Horizontal Logo (isotipo + OWNET) */}
          <a
            href={LOCALE_META[locale].path}
            aria-label={`Ownet — ${dict.dock.home}`}
            className="group shrink-0 rounded-full px-1 py-0.5 focus-visible:outline-offset-4"
          >
            <OwnetLogo variant="horizontal" tone="white" />
          </a>

          {/* Center Nav (wider minimum pill width, icon on top + label below) */}
          <nav aria-label={ui.nav.navAria} className="flex items-center gap-1.5">
            {primaryLinks.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "inline-flex min-h-[48px] min-w-[92px] shrink-0 flex-col items-center justify-center gap-1 rounded-full px-5 py-2 text-[11px] leading-none font-semibold whitespace-nowrap transition-all duration-200 xl:min-w-[104px]",
                    isActive
                      ? "bg-white text-wise-forest shadow-sm"
                      : "text-white/92 hover:bg-white/18 hover:text-wise-lime"
                  )}
                >
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </a>
              );
            })}

            {/* Unified "Más" DropdownMenu sharing exact glass background */}
            <DropdownMenu>
              <DropdownMenuTrigger
                className={cn(
                  "group inline-flex min-h-[48px] min-w-[92px] shrink-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-full px-5 py-2 text-[11px] leading-none font-semibold whitespace-nowrap transition-all duration-200 xl:min-w-[104px]",
                  isSecondaryActive
                    ? "bg-white text-wise-forest shadow-sm"
                    : "text-white/92 hover:bg-white/18 hover:text-wise-lime data-[popup-open]:bg-white/18 data-[popup-open]:text-wise-lime"
                )}
              >
                <ChevronDown
                  className="size-4 transition-transform duration-200 group-data-[popup-open]:rotate-180"
                  aria-hidden="true"
                />
                <span>{dict.dock.more}</span>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                variant="forest"
                align="end"
                sideOffset={10}
                className={cn("w-52", glassSurfaceClass)}
              >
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
                          ? "bg-white text-wise-forest data-[highlighted]:bg-white"
                          : "text-white/92 data-[highlighted]:bg-white/18 data-[highlighted]:text-wise-lime"
                      )}
                    >
                      <Icon className="size-4 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </DropdownMenuLinkItem>
                  );
                })}

                <DropdownMenuSeparator className="bg-white/18" />

                <DropdownMenuLinkItem
                  href="/admin/"
                  className="py-2.5 font-bold text-wise-bright data-[highlighted]:bg-white/18 data-[highlighted]:text-wise-lime"
                >
                  <Lock className="size-4 shrink-0" aria-hidden="true" />
                  <span>{ui.footer.adminBtn}</span>
                </DropdownMenuLinkItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          {/* Right Controls */}
          <div className="flex shrink-0 items-center gap-2.5">
            {/* Language Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label={dict.nav.languageMenuLabel}
                className="inline-flex min-h-[48px] min-w-[64px] cursor-pointer flex-col items-center justify-center gap-1 rounded-full bg-white/12 px-5 py-2 text-[11px] leading-none font-bold text-white transition-all duration-200 hover:bg-white/22 hover:text-wise-lime data-[popup-open]:bg-white/22 data-[popup-open]:text-wise-lime"
              >
                <Globe className="size-4 shrink-0" aria-hidden="true" />
                <span className="uppercase">{LOCALE_META[locale].short}</span>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                variant="forest"
                align="end"
                sideOffset={10}
                className={cn("w-44", glassSurfaceClass)}
              >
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
                          ? "bg-white text-wise-forest data-[highlighted]:bg-white"
                          : "text-white/92 data-[highlighted]:bg-white/18 data-[highlighted]:text-wise-lime"
                      )}
                    >
                      <span>{meta.label}</span>
                      <span className="text-[11px] font-semibold uppercase opacity-80">
                        {meta.short}
                      </span>
                    </DropdownMenuLinkItem>
                  );
                })}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Primary Book CTA (never turns white) */}
            <a
              href={`${homePrefix}#reservar`}
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-wise-bright px-5 py-2 text-xs font-bold whitespace-nowrap text-wise-forest shadow-sm transition-colors duration-200 hover:bg-wise-bright-hover"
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

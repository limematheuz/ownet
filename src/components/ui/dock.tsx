import {
  CalendarCheck2,
  Camera,
  ChevronUp,
  ClipboardList,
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
import { useActiveSection } from "@/lib/use-active-section";
import { LOCALE_META, LOCALES, type Dictionary, type Locale } from "@/i18n";
import { getUiStrings } from "@/i18n/ui-strings";
import { cn } from "@/lib/utils";

/**
 * Mobile & Tablet Bottom-Only Rounded-Full Glass Dock (`lg:hidden`):
 * - Strictly icon on top + label below so all 5 controls fit cleanly on narrow widths.
 * - Matches desktop translucent glass background, crisp white active pill, and never-white CTA.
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
  const ui = getUiStrings(locale);
  const active = useActiveSection();

  const primaryItems = [
    { id: "top", href: `${homePrefix}#top`, label: labels.home, icon: Home },
    {
      id: "servicios",
      href: `${homePrefix}#servicios`,
      label: labels.services,
      icon: LayoutGrid,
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
        aria-label={ui.nav.mobileNavAria}
        className="pointer-events-auto relative flex w-full max-w-[460px] items-center justify-between gap-1 rounded-full border border-white/24 bg-[#163300]/72 px-2 py-1.5 text-white shadow-[0_16px_40px_rgba(12,26,4,0.28)] backdrop-blur-2xl backdrop-saturate-180"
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
                "flex min-h-[48px] min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-full px-1.5 py-1.5 text-[10px] leading-none font-semibold transition-all duration-200",
                isActive
                  ? "bg-white text-wise-forest shadow-sm"
                  : "text-white/92 hover:bg-white/18 hover:text-wise-lime"
              )}
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              <span className="truncate whitespace-nowrap">{item.label}</span>
            </a>
          );
        })}

        {/* Unified "Más" Upward DropdownMenu */}
        <DropdownMenu>
          <DropdownMenuTrigger
            className={cn(
              "group flex min-h-[48px] min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-1 rounded-full px-1.5 py-1.5 text-[10px] leading-none font-semibold transition-all duration-200",
              isSecondaryActive
                ? "bg-white text-wise-forest shadow-sm"
                : "text-white/92 hover:bg-white/18 hover:text-wise-lime data-[popup-open]:bg-white/18 data-[popup-open]:text-wise-lime"
            )}
          >
            <ChevronUp
              className="size-4 shrink-0 transition-transform duration-200 group-data-[popup-open]:rotate-180"
              aria-hidden="true"
            />
            <span className="whitespace-nowrap">{labels.more}</span>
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
                      ? "bg-white text-wise-forest data-[highlighted]:bg-white"
                      : "text-white/92 data-[highlighted]:bg-white/18 data-[highlighted]:text-wise-lime"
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
                      "flex-1 rounded-lg py-1.5 text-center text-[10px] font-bold uppercase transition-colors",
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

        <a
          href={`${homePrefix}#reservar`}
          className="flex min-h-[48px] shrink-0 flex-col items-center justify-center gap-1 rounded-full bg-wise-bright px-3.5 py-1.5 text-[10px] leading-none font-bold text-wise-forest shadow-sm transition-colors duration-200 hover:bg-wise-bright-hover"
        >
          <CalendarCheck2 className="size-4 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">{labels.book}</span>
        </a>
      </nav>
    </div>
  );
}

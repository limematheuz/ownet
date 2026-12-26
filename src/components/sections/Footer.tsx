import { ArrowUpRight, Clock, Lock, Mail, MapPin, Phone } from "lucide-react";
import { InstagramIcon, OwnetLogo } from "@/components/ui/logo";
import { BUSINESS, COVERAGE_ZONES, SERVICE_META } from "@/data/business";
import { LOCALE_META, LOCALES, type Dictionary, type Locale } from "@/i18n";
import { getUiStrings } from "@/i18n/ui-strings";

export function Footer({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const ui = getUiStrings(locale).footer;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#142b04] pt-12 pb-28 text-white lg:pb-14">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        {/* Warm Top CTA Strip */}
        <div className="mb-12 flex flex-col items-start justify-between gap-5 rounded-[30px] border border-white/12 bg-white/7 p-6 backdrop-blur-xs sm:flex-row sm:items-center sm:p-8">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {ui.ctaTitlePart1}{" "}
              <span className="font-serif-accent text-wise-bright">{ui.ctaTitleAccent}</span>?
            </h2>
            <p className="text-sm text-white/78">
              {ui.ctaSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#reservar"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-wise-bright px-6 py-2.5 text-sm font-bold text-wise-forest shadow-sm transition-colors hover:bg-wise-bright-hover"
            >
              <span>{ui.ctaPrimaryBtn}</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={BUSINESS.phoneHref}
              className="tabular-nums inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:border-wise-bright hover:text-wise-bright"
            >
              <Phone className="size-4 text-wise-bright" aria-hidden="true" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-3">
            <a href={LOCALE_META[locale].path} className="group inline-block">
              <OwnetLogo variant="horizontal" inverted />
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-white/80">
              {dict.footer.tagline}
            </p>
            <div className="space-y-2 pt-1 text-xs text-white/85">
              <p className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0 text-wise-bright" aria-hidden="true" />
                <span>
                  {BUSINESS.hq.addressStreet}, {BUSINESS.hq.postalCode}{" "}
                  {BUSINESS.hq.town} ({BUSINESS.hq.province})
                </span>
              </p>
              <p className="tabular-nums flex items-center gap-2">
                <Clock className="size-4 shrink-0 text-wise-bright" aria-hidden="true" />
                <span>{BUSINESS.hoursDisplay} ({ui.monSat})</span>
              </p>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-3">
            <h2 className="font-display text-sm font-bold tracking-wide text-wise-bright uppercase">
              {dict.footer.servicesHeading}
            </h2>
            <ul className="space-y-2 text-sm text-white/80" role="list">
              {dict.servicesSection.items.map((srv) => (
                <li key={srv.id}>
                  <a
                    href={`/servicios/${SERVICE_META[srv.id].slug}/`}
                    className="transition-colors hover:text-wise-bright hover:underline"
                  >
                    {srv.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 lg:col-span-3">
            <h2 className="font-display text-sm font-bold tracking-wide text-wise-bright uppercase">
              {dict.footer.zonesHeading}
            </h2>
            <ul className="space-y-2 text-sm text-white/80" role="list">
              {COVERAGE_ZONES.map((z) => (
                <li key={z.slug}>
                  <a
                    href={`/zonas/${z.slug}/`}
                    className="transition-colors hover:text-wise-bright hover:underline"
                  >
                    {z.name}
                    {z.onlyFinDeObra ? " · Fin de Obra" : ""}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-3">
            <div className="space-y-2.5">
              <h2 className="font-display text-sm font-bold tracking-wide text-wise-bright uppercase">
                {dict.footer.contactHeading}
              </h2>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-center gap-2 text-xs font-semibold text-white transition-colors hover:text-wise-bright"
              >
                <Mail className="size-4 shrink-0 text-wise-bright" aria-hidden="true" />
                <span className="whitespace-nowrap">{BUSINESS.email}</span>
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="tabular-nums flex items-center gap-2 text-xs font-semibold text-white transition-colors hover:text-wise-bright"
              >
                <Phone className="size-4 shrink-0 text-wise-bright" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={dict.social.instagramLabel}
                className="flex items-center gap-2 text-xs font-semibold text-white transition-colors hover:text-wise-bright"
              >
                <InstagramIcon className="size-4 shrink-0 text-wise-bright" />
                <span>{BUSINESS.instagramHandle}</span>
              </a>
            </div>

            <div className="space-y-2 pt-2">
              <h2 className="font-display text-xs font-bold tracking-wide text-wise-bright uppercase">
                {dict.footer.languagesHeading}
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {LOCALES.map((loc) => (
                  <a
                    key={loc}
                    href={LOCALE_META[loc].path}
                    hrefLang={LOCALE_META[loc].hreflang}
                    className={
                      loc === locale
                        ? "rounded-full bg-wise-bright px-2.5 py-1 text-[11px] font-bold text-wise-forest"
                        : "rounded-full border border-white/25 px-2.5 py-1 text-[11px] font-semibold text-white/85 hover:border-wise-bright hover:text-wise-bright"
                    }
                  >
                    {LOCALE_META[loc].short}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-white/15 pt-6 text-xs text-white/65 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <p>{dict.footer.seoFootnote}</p>
            <p>
              © {year} {BUSINESS.name} (ownet.es). {dict.footer.rights}
            </p>
          </div>
          <a
            href="/admin/"
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:border-wise-bright hover:bg-wise-bright hover:text-wise-forest sm:self-auto"
          >
            <Lock className="size-3.5" aria-hidden="true" />
            <span>{ui.adminBtn}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

import { es } from "./locales/es";
import { ca } from "./locales/ca";
import { fr } from "./locales/fr";
import { en } from "./locales/en";
import { de } from "./locales/de";
import type { Dictionary, Locale } from "./types";

export * from "./types";

export const LOCALES: readonly Locale[] = ["es", "ca", "fr", "en", "de"] as const;
export const NON_DEFAULT_LOCALES: readonly Exclude<Locale, "es">[] = [
  "ca",
  "fr",
  "en",
  "de",
] as const;

export const DICTIONARIES: Record<Locale, Dictionary> = {
  es,
  ca,
  fr,
  en,
  de,
};

export const LOCALE_META: Record<
  Locale,
  { code: Locale; short: string; label: string; hreflang: string; path: string }
> = {
  es: { code: "es", short: "ES", label: "Español", hreflang: "es-ES", path: "/" },
  ca: { code: "ca", short: "CA", label: "Català", hreflang: "ca-ES", path: "/ca/" },
  fr: { code: "fr", short: "FR", label: "Français", hreflang: "fr-FR", path: "/fr/" },
  en: { code: "en", short: "EN", label: "English", hreflang: "en-US", path: "/en/" },
  de: { code: "de", short: "DE", label: "Deutsch", hreflang: "de-DE", path: "/de/" },
};

export function getDictionary(locale: Locale = "es"): Dictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES.es;
}

export function getLocaleHomePath(locale: Locale): string {
  return LOCALE_META[locale]?.path ?? "/";
}

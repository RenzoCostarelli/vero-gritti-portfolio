import type { Dictionary, Locale } from "../types/i18n";
import type { PortfolioCategory } from "../types/prismic";

export const LOCALES: Locale[] = ["es", "en"];
export const DEFAULT_LOCALE: Locale = "es";

export const LOCALE_STORAGE_KEY = "preferred-locale";

export const PRISMIC_LANG_BY_LOCALE: Record<Locale, string> = {
  es: "es-ar",
  en: "en-us",
};

export function resolveLocale(currentLocale: string | undefined): Locale {
  return currentLocale === "en" ? "en" : "es";
}

/** Maps a (possibly locale-prefixed) pathname to its equivalent path under `target`. */
export function localizePath(pathname: string, target: Locale): string {
  const isEn = pathname === "/en" || pathname.startsWith("/en/");
  const withoutPrefix = isEn ? pathname.slice(3) || "/" : pathname;
  if (target === "es") return withoutPrefix;
  return withoutPrefix === "/" ? "/en" : `/en${withoutPrefix}`;
}

const es: Dictionary = {
  nav: {
    toggleMenu: "Abrir menú",
    languageLabel: "Idioma",
  },
  seo: {
    portfolioTitle: "Portfolio — Verónica Rositto Gritti",
    contactTitle: "Contacto — Verónica Rositto Gritti",
    contactDescription:
      "Disponible para roles de Brand Strategy Lead, Head of Design o Dirección Creativa en agencias creativas, consultoras estratégicas u organizaciones con foco en marca.",
  },
};

const en: Dictionary = {
  nav: {
    toggleMenu: "Toggle menu",
    languageLabel: "Language",
  },
  seo: {
    portfolioTitle: "Portfolio — Verónica Rositto Gritti",
    contactTitle: "Contact — Verónica Rositto Gritti",
    contactDescription:
      "Available for Brand Strategy Lead, Head of Design or Creative Direction roles at creative agencies, strategic consultancies or brand-led organisations.",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { es, en };

export function useTranslations(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Category values are stored in Spanish in Prismic (shared Select options), so they're translated here. */
const CATEGORY_LABELS: Record<Locale, Record<PortfolioCategory, string>> = {
  es: {
    "Branding e Identidad": "Branding e Identidad",
    "Digital y UX/UI": "Digital y UX/UI",
    "Packaging y Retail": "Packaging y Retail",
  },
  en: {
    "Branding e Identidad": "Branding and identity",
    "Digital y UX/UI": "Digital and UX/UI",
    "Packaging y Retail": "Packaging and retail",
  },
};

export function translateCategory(
  category: PortfolioCategory | null | undefined,
  locale: Locale,
): string {
  if (!category) return "";
  return CATEGORY_LABELS[locale][category] ?? category;
}

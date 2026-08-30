import { locales, routing } from "@/i18n/routing";

const siteUrl = "https://www.sqlnoir.com";

/**
 * Returns the URL path prefix for a given locale.
 */
export function localePrefix(locale: string): string {
  return locale === routing.defaultLocale ? "" : `/${locale}`;
}

/**
 * Builds locale-aware canonical path and hreflang alternates for metadata.
 */
export function localeAlternates(path: string, locale: string) {
  const prefix = localePrefix(locale);
  const languages: Record<string, string> = {
    "x-default": path,
  };
  for (const l of locales) {
    languages[l] = l === routing.defaultLocale ? path : `/${l}${path}`;
  }
  return {
    canonical: `${prefix}${path}`,
    languages,
  };
}

export { siteUrl };

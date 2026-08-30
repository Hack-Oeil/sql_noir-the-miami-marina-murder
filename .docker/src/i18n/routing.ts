import { defineRouting } from "next-intl/routing";

export const locales = [
  "fr",
  "en",
  "ar",
  "de",
  "it",
  "es",
  "ja",
  "ko",
  "pl",
  "pt",
  "ru",
  "th",
  "vi",
  "zh",
] as const;

export type Locale = (typeof locales)[number];

export function getValidatedLocale(raw?: string): Locale {
  const code = (raw || "").trim().toLowerCase().slice(0, 2);
  if (locales.includes(code as Locale)) {
    return code as Locale;
  }
  return "fr";
}

const defaultLocale = getValidatedLocale(process.env.LANGUAGE);

export const routing = defineRouting({
  locales: [...locales],
  defaultLocale,
  localePrefix: "as-needed",
});

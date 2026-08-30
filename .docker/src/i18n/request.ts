import { getRequestConfig } from "next-intl/server";
import { routing, getValidatedLocale } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  const defaultLocale = getValidatedLocale(process.env.LANGUAGE);

  // Validate that the incoming locale is valid
  if (!locale || !routing.locales.includes(locale as any)) {
    locale = defaultLocale;
  }

  let messages;
  try {
    messages = (await import(`../../messages/${locale}.json`)).default;
  } catch {
    try {
      messages = (await import(`../../messages/${defaultLocale}.json`)).default;
    } catch {
      messages = (await import(`../../messages/fr.json`)).default;
    }
  }

  return {
    locale,
    messages,
  };
});

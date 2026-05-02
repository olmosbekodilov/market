export const localeCookieName = "atelier-locale";

export const appLocales = ["en", "ru", "uz"] as const;

export type AppLocale = (typeof appLocales)[number];

export const defaultLocale: AppLocale = "en";

export const localeLabels: Record<AppLocale, string> = {
  en: "English",
  ru: "\u0420\u0443\u0441\u0441\u043a\u0438\u0439",
  uz: "O'zbekcha",
};

export const localeFormatMap: Record<AppLocale, string> = {
  en: "en-US",
  ru: "ru-RU",
  uz: "uz-UZ",
};

export function isAppLocale(value: string | null | undefined): value is AppLocale {
  return Boolean(value && appLocales.includes(value as AppLocale));
}

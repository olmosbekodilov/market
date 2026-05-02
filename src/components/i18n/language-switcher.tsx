"use client";

import { useLocale } from "@/components/i18n/locale-provider";
import { appLocales } from "@/i18n/config";

const localeShortLabels = {
  en: "EN",
  ru: "RU",
  uz: "UZ",
} as const;

export function LanguageSwitcher() {
  const { isChanging, locale, setLocale, t } = useLocale();

  return (
    <div
      aria-label={t.languageSwitcher.hint}
      className="inline-flex items-center gap-1 rounded-full border border-line bg-white/88 p-1 shadow-sm"
      role="group"
    >
      {appLocales.map((option) => {
        const isActive = option === locale;

        return (
          <button
            key={option}
            className={`rounded-full px-3 py-1.5 text-[0.76rem] font-semibold uppercase tracking-[0.2em] transition ${
              isActive
                ? "bg-[#20161a] text-white"
                : "text-muted-strong hover:bg-[#f6eee8] hover:text-foreground"
            }`}
            disabled={isChanging && isActive}
            onClick={() => setLocale(option)}
            type="button"
          >
            {localeShortLabels[option]}
          </button>
        );
      })}
    </div>
  );
}

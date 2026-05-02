"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useOptimistic,
  useTransition,
} from "react";
import { useRouter } from "next/navigation";
import {
  defaultLocale,
  localeLabels,
  type AppLocale,
} from "@/i18n/config";
import { getTranslations } from "@/i18n/translations";

type LocaleContextValue = {
  locale: AppLocale;
  isChanging: boolean;
  labels: Record<AppLocale, string>;
  t: ReturnType<typeof getTranslations>;
  setLocale: (locale: AppLocale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({
  children,
  initialLocale,
}: {
  children: React.ReactNode;
  initialLocale: AppLocale;
}) {
  const router = useRouter();
  const [optimisticLocale, setOptimisticLocale] = useOptimistic(initialLocale);
  const [isChanging, startTransition] = useTransition();

  useEffect(() => {
    document.documentElement.lang = optimisticLocale;
  }, [optimisticLocale]);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale: optimisticLocale,
      isChanging,
      labels: localeLabels,
      t: getTranslations(optimisticLocale),
      setLocale(nextLocale) {
        if (nextLocale === optimisticLocale) {
          return;
        }

        startTransition(() => {
          setOptimisticLocale(nextLocale);

          void fetch("/api/preferences/locale", {
            method: "POST",
            headers: {
              "content-type": "application/json",
            },
            body: JSON.stringify({
              locale: nextLocale,
            }),
          }).finally(() => {
            router.refresh();
          });
        });
      },
    }),
    [isChanging, optimisticLocale, router, setOptimisticLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);

  if (!context) {
    return {
      locale: defaultLocale,
      isChanging: false,
      labels: localeLabels,
      t: getTranslations(defaultLocale),
      setLocale: () => {},
    };
  }

  return context;
}

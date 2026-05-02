import { cookies } from "next/headers";
import { defaultLocale, isAppLocale, type AppLocale, localeCookieName } from "@/i18n/config";

export async function getCurrentLocale(): Promise<AppLocale> {
  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get(localeCookieName)?.value;

  return isAppLocale(cookieLocale) ? cookieLocale : defaultLocale;
}

import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { defaultLocale, isAppLocale, localeCookieName } from "@/i18n/config";

type LocaleRouteBody = {
  locale?: string;
};

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const body = (await request.json().catch(() => ({}))) as LocaleRouteBody;
  const locale = isAppLocale(body.locale) ? body.locale : defaultLocale;

  cookieStore.set(localeCookieName, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });

  return NextResponse.json({
    ok: true,
    locale,
  });
}

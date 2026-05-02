import type { Metadata } from "next";
import { LinkRequestPage } from "@/features/link-requests/components/link-request-page";
import { getCurrentLocale } from "@/i18n/server";
import { getTranslations } from "@/i18n/translations";
import { requireCurrentUser } from "@/server/services/auth-service";
import { getManagedSiteContent } from "@/server/services/site-content-service";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getCurrentLocale();
  const t = getTranslations(locale);

  return {
    title: t.requestPage.title,
    description: t.requestPage.description,
  };
}

export default async function RequestPage() {
  const [locale] = await Promise.all([getCurrentLocale(), requireCurrentUser()]);
  const content = await getManagedSiteContent(locale);
  return <LinkRequestPage content={content} locale={locale} />;
}

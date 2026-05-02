import type { Metadata } from "next";
import { SupportPage } from "@/features/home/components/support-page";
import { getCurrentLocale } from "@/i18n/server";
import { getTranslations } from "@/i18n/translations";
import { getManagedSiteContent } from "@/server/services/site-content-service";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getCurrentLocale();
  const t = getTranslations(locale);

  return {
    title: t.support.title,
    description: t.support.description,
  };
}

export default async function Page() {
  const locale = await getCurrentLocale();
  const content = await getManagedSiteContent(locale);

  return <SupportPage content={content} locale={locale} />;
}

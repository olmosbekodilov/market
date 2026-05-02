import type { Metadata } from "next";
import { AdminContentPage } from "@/features/content/components/admin-content-page";
import { getCurrentLocale } from "@/i18n/server";
import { getTranslations } from "@/i18n/translations";
import { requireAdminUser } from "@/server/services/auth-service";
import { getManagedSiteContentEditorState } from "@/server/services/site-content-service";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getCurrentLocale();
  const t = getTranslations(locale);

  return {
    title: t.adminContent.title,
    description: t.adminContent.description,
  };
}

export default async function AdminContentRoute() {
  const [locale] = await Promise.all([getCurrentLocale(), requireAdminUser()]);
  const content = await getManagedSiteContentEditorState();

  return <AdminContentPage content={content} locale={locale} />;
}

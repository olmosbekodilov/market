import type { Metadata } from "next";
import { CustomerDashboardPage } from "@/features/link-requests/components/customer-dashboard-page";
import { getCurrentLocale } from "@/i18n/server";
import { getTranslations } from "@/i18n/translations";
import { requireCurrentUser } from "@/server/services/auth-service";
import { getManagedSiteContent } from "@/server/services/site-content-service";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getCurrentLocale();
  const t = getTranslations(locale);

  return {
    title: t.nav.dashboard,
    description: t.dashboard.overview,
  };
}

export default async function Page() {
  const [locale, user] = await Promise.all([getCurrentLocale(), requireCurrentUser()]);
  const content = await getManagedSiteContent(locale);

  return <CustomerDashboardPage locale={locale} sharedContent={content.shared} user={user} />;
}

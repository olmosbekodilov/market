import type { Metadata } from "next";
import { AdminPricingPage } from "@/features/link-requests/components/admin-pricing-page";
import { getCurrentLocale } from "@/i18n/server";
import { getTranslations } from "@/i18n/translations";
import { requireAdminUser } from "@/server/services/auth-service";
import { getManagedSiteContent } from "@/server/services/site-content-service";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getCurrentLocale();
  const t = getTranslations(locale);

  return {
    title: t.adminPricing.title,
    description: t.adminPricing.description,
  };
}

export default async function PricingPage() {
  const [locale] = await Promise.all([getCurrentLocale(), requireAdminUser()]);
  const content = await getManagedSiteContent(locale);
  return <AdminPricingPage locale={locale} sharedContent={content.shared} />;
}

import type { Metadata } from "next";
import { OrderDetailPage } from "@/features/link-requests/components/order-detail-page";
import { getCurrentLocale } from "@/i18n/server";
import { getTranslations } from "@/i18n/translations";
import { requireCurrentUser } from "@/server/services/auth-service";
import { getManagedSiteContent } from "@/server/services/site-content-service";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getCurrentLocale();
  const t = getTranslations(locale);

  return {
    title: t.dashboard.viewOrder,
    description: t.orderDetail.paymentRequiredDescription,
  };
}

export default async function OrderPage({
  params,
}: {
  params: Promise<{ batchId: string }>;
}) {
  const [{ batchId }, locale, user] = await Promise.all([
    params,
    getCurrentLocale(),
    requireCurrentUser(),
  ]);
  const content = await getManagedSiteContent(locale);
  return (
    <OrderDetailPage
      batchId={batchId}
      locale={locale}
      sharedContent={content.shared}
      userId={user.id}
    />
  );
}

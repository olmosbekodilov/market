import type { Metadata } from "next";
import { CustomerRequestDetailPage } from "@/features/link-requests/components/customer-request-detail-page";
import { getCurrentLocale } from "@/i18n/server";
import { getTranslations } from "@/i18n/translations";
import { requireCurrentUser } from "@/server/services/auth-service";
import { getManagedSiteContent } from "@/server/services/site-content-service";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getCurrentLocale();
  const t = getTranslations(locale);

  return {
    title: t.dashboard.viewStatus,
    description: t.requestFeedback.pendingMessage,
  };
}

export default async function RequestStatusPage({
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
    <CustomerRequestDetailPage
      batchId={batchId}
      locale={locale}
      sharedContent={content.shared}
      userId={user.id}
    />
  );
}

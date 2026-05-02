import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminLinkRequestDetailPage } from "@/features/link-requests/components/admin-link-request-detail-page";
import { getCurrentLocale } from "@/i18n/server";
import { getTranslations } from "@/i18n/translations";
import { requireAdminUser } from "@/server/services/auth-service";
import {
  getLinkRequestDetail,
  getOrderDetailByBatchId,
} from "@/server/services/link-request-service";
import { getManagedSiteContent } from "@/server/services/site-content-service";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getCurrentLocale();
  const t = getTranslations(locale);

  return {
    title: `${t.adminQueue.review} · ${t.adminQueue.title}`,
    description: t.adminDetail.reviewBanner,
  };
}

export default async function AdminRequestDetailPage({
  params,
}: {
  params: Promise<{ requestId: string }>;
}) {
  const [{ requestId }, locale] = await Promise.all([
    params,
    getCurrentLocale(),
    requireAdminUser(),
  ]);
  const [detail, orderDetail] = await Promise.all([
    getLinkRequestDetail(requestId, undefined, locale),
    getOrderDetailByBatchId(requestId),
  ]);
  const content = await getManagedSiteContent(locale);

  if (!detail.connected || !detail.item) {
    notFound();
  }

  return (
    <AdminLinkRequestDetailPage
      item={detail.item}
      locale={locale}
      order={orderDetail.connected ? orderDetail.item : null}
      sharedContent={content.shared}
    />
  );
}

import type { Metadata } from "next";
import { AdminLinkRequestsPage } from "@/features/link-requests/components/admin-link-requests-page";
import { getCurrentLocale } from "@/i18n/server";
import { getTranslations } from "@/i18n/translations";
import { requireAdminUser } from "@/server/services/auth-service";
import { getManagedSiteContent } from "@/server/services/site-content-service";

type AdminPageProps = {
  searchParams?: Promise<{
    q?: string | string[];
    status?: string | string[];
  }>;
};

function takeFirst(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getCurrentLocale();
  const t = getTranslations(locale);

  return {
    title: t.adminQueue.title,
    description: t.adminQueue.description,
  };
}

export default async function AdminPage({ searchParams }: AdminPageProps) {
  const [{ q, status } = {}, locale] = await Promise.all([
    searchParams,
    getCurrentLocale(),
    requireAdminUser(),
  ]);
  const content = await getManagedSiteContent(locale);

  return (
    <AdminLinkRequestsPage
      locale={locale}
      query={takeFirst(q) ?? ""}
      sharedContent={content.shared}
      statusFilter={takeFirst(status) ?? ""}
    />
  );
}

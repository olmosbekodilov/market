import type { Metadata } from "next";
import { AdminUsersPage } from "@/features/auth/components/admin-users-page";
import { getCurrentLocale } from "@/i18n/server";
import { getTranslations } from "@/i18n/translations";
import { requireAdminUser } from "@/server/services/auth-service";
import { getManagedSiteContent } from "@/server/services/site-content-service";

type AdminUsersRouteProps = {
  searchParams?: Promise<{
    q?: string | string[];
  }>;
};

function takeFirst(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getCurrentLocale();
  const t = getTranslations(locale);

  return {
    title: t.adminUsers.title,
    description: t.adminUsers.description,
  };
}

export default async function AdminUsersRoute({ searchParams }: AdminUsersRouteProps) {
  const [{ q } = {}, locale] = await Promise.all([
    searchParams,
    getCurrentLocale(),
    requireAdminUser(),
  ]);
  const content = await getManagedSiteContent(locale);

  return <AdminUsersPage locale={locale} query={takeFirst(q) ?? ""} sharedContent={content.shared} />;
}

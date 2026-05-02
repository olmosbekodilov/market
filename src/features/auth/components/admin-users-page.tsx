import Link from "next/link";
import { AdminShell } from "@/components/layout/admin-shell";
import { updateUserRoleAction } from "@/features/auth/actions/update-user-role";
import type { AppLocale } from "@/i18n/config";
import { formatDateTime, formatStatusLabel } from "@/i18n/format";
import { getTranslations } from "@/i18n/translations";
import { listUsersForAdmin } from "@/server/services/auth-service";
import type { SharedSiteContent } from "@/server/services/site-content-service";

type AdminUsersPageProps = {
  locale: AppLocale;
  query?: string;
  sharedContent: SharedSiteContent;
};

function formatFullName(
  firstName: string | null,
  lastName: string | null,
  fallback: string,
) {
  return [firstName, lastName].filter(Boolean).join(" ").trim() || fallback;
}

export async function AdminUsersPage({ locale, query = "", sharedContent }: AdminUsersPageProps) {
  const t = getTranslations(locale);
  const items = await listUsersForAdmin(query);
  const normalizedQuery = query.trim();

  const summaryCards = [
    { label: t.adminUsers.totalUsers, value: String(items.length), tone: "text-slate-900" },
    {
      label: t.adminUsers.admins,
      value: String(items.filter((item) => item.role === "ADMIN").length),
      tone: "text-rose-600",
    },
    {
      label: t.adminUsers.customers,
      value: String(items.filter((item) => item.role === "CUSTOMER").length),
      tone: "text-emerald-600",
    },
    { label: t.adminUsers.matches, value: String(items.length), tone: "text-blue-600" },
  ];

  return (
    <AdminShell
      sharedContent={sharedContent}
      title={t.adminUsers.title}
      subtitle={t.adminUsers.description}
      topBar={
        <form action="/admin/users" className="flex flex-wrap items-center gap-3" method="get">
          <input
            className="h-10 w-64 rounded-md border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-rose-600"
            defaultValue={query}
            name="q"
            placeholder={t.adminUsers.searchPlaceholder}
            type="text"
          />
          <button className="inline-flex h-10 items-center rounded-md bg-slate-900 px-4 text-sm font-medium text-white transition hover:bg-slate-800">
            {t.adminUsers.search}
          </button>
          {normalizedQuery ? (
            <Link
              className="inline-flex h-10 items-center rounded-md border border-slate-300 px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              href="/admin/users"
            >
              {t.adminUsers.reset}
            </Link>
          ) : null}
        </form>
      }
    >
      <div className="mx-auto max-w-6xl space-y-6">
        <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {summaryCards.map((card) => (
            <article key={card.label} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <div className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
                {card.label}
              </div>
              <div className={`mt-2 text-2xl font-semibold ${card.tone}`}>{card.value}</div>
            </article>
          ))}
        </section>

        <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-3 text-sm text-slate-500">
            {normalizedQuery
              ? t.adminUsers.showingMatched.replace("{count}", String(items.length))
              : t.adminUsers.showingAll.replace("{count}", String(items.length))}
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-6 py-3 font-medium">{t.adminUsers.user}</th>
                  <th className="px-6 py-3 font-medium">{t.adminUsers.contact}</th>
                  <th className="px-6 py-3 font-medium">{t.adminUsers.role}</th>
                  <th className="px-6 py-3 font-medium">{t.adminUsers.created}</th>
                  <th className="px-6 py-3 text-right font-medium">{t.adminUsers.action}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((item) => {
                  const nextRole = item.role === "ADMIN" ? "CUSTOMER" : "ADMIN";
                  const nextRoleLabel =
                    nextRole === "ADMIN" ? t.adminUsers.makeAdmin : t.adminUsers.makeCustomer;

                  return (
                    <tr key={item.id} className="transition hover:bg-slate-50">
                      <td className="px-6 py-4">
                        <div className="font-medium text-slate-900">
                          {formatFullName(item.firstName, item.lastName, t.adminUsers.unnamedUser)}
                        </div>
                        <div className="mt-0.5 text-xs text-slate-500">
                          {item.email || t.adminUsers.noEmail}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        <div>{item.phone || t.adminUsers.noPhone}</div>
                        <div className="mt-0.5 text-xs text-slate-500">
                          {t.adminUsers.language}: {item.preferredLanguage.toUpperCase()}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                          {formatStatusLabel(item.role, locale)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-500">
                        {formatDateTime(item.createdAt, locale)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <form action={updateUserRoleAction}>
                          <input name="targetUserId" type="hidden" value={item.id} />
                          <input name="nextRole" type="hidden" value={nextRole} />
                          <button
                            className={`inline-flex items-center rounded-md px-3 py-2 text-sm font-medium transition ${
                              nextRole === "ADMIN"
                                ? "bg-rose-700 text-white hover:bg-rose-800"
                                : "border border-slate-300 text-slate-700 hover:bg-slate-50"
                            }`}
                            type="submit"
                          >
                            {nextRoleLabel}
                          </button>
                        </form>
                      </td>
                    </tr>
                  );
                })}
                {items.length === 0 ? (
                  <tr>
                    <td className="px-6 py-12 text-center text-sm text-slate-500" colSpan={5}>
                      {t.adminUsers.noUsers}
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AdminShell>
  );
}

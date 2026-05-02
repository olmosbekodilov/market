import Link from "next/link";
import { AdminShell } from "@/components/layout/admin-shell";
import type { AppLocale } from "@/i18n/config";
import { formatDateTime, formatStatusLabel } from "@/i18n/format";
import { getTranslations } from "@/i18n/translations";
import { getLinkRequestList } from "@/server/services/link-request-service";
import type { SharedSiteContent } from "@/server/services/site-content-service";

type AdminLinkRequestsPageProps = {
  locale: AppLocale;
  query?: string;
  statusFilter?: string;
  sharedContent: SharedSiteContent;
};

function matchesBatchQuery(
  batch: Awaited<ReturnType<typeof getLinkRequestList>>["items"][number],
  normalizedQuery: string,
) {
  if (!normalizedQuery) {
    return true;
  }

  const searchableParts = [
    batch.id,
    batch.title,
    batch.status,
    ...batch.items.flatMap((item) => [item.title, item.store, item.categoryKey]),
  ];

  return searchableParts.some((value) => value.toLowerCase().includes(normalizedQuery));
}

export async function AdminLinkRequestsPage({
  locale,
  query = "",
  statusFilter = "",
  sharedContent,
}: AdminLinkRequestsPageProps) {
  const t = getTranslations(locale);
  const { items } = await getLinkRequestList(undefined, locale);
  const normalizedQuery = query.trim().toLowerCase();
  const normalizedStatusFilter = statusFilter.trim().toUpperCase();
  const statusOptions = Array.from(new Set(items.map((batch) => batch.status))).sort();
  const filteredItems = items.filter((batch) => {
    const matchesStatus = !normalizedStatusFilter || batch.status === normalizedStatusFilter;
    return matchesStatus && matchesBatchQuery(batch, normalizedQuery);
  });

  const reviewCount = filteredItems.reduce((sum, batch) => sum + batch.itemsNeedingReviewCount, 0);
  const pendingEstimateCount = filteredItems.filter((batch) =>
    ["SUBMITTED", "IN_REVIEW", "AWAITING_CUSTOMER"].includes(batch.status),
  ).length;
  const chatNeededCount = filteredItems.filter((batch) => batch.itemsNeedingReviewCount > 0).length;
  const hasFilters = Boolean(normalizedQuery || normalizedStatusFilter);

  const summaryCards = [
    { label: t.adminQueue.needsReview, value: String(reviewCount), tone: "text-rose-600" },
    {
      label: t.adminQueue.pendingEstimate,
      value: String(pendingEstimateCount),
      tone: "text-amber-600",
    },
    { label: t.adminQueue.chatNeeded, value: String(chatNeededCount), tone: "text-blue-600" },
    {
      label: t.adminQueue.matchingRequests,
      value: String(filteredItems.length),
      tone: "text-emerald-600",
    },
  ];

  return (
    <AdminShell
      sharedContent={sharedContent}
      title={t.adminQueue.title}
      subtitle={t.adminQueue.description}
      topBar={
        <form action="/admin" className="flex flex-wrap items-center gap-3" method="get">
          <input
            className="h-10 w-56 rounded-md border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-rose-600"
            defaultValue={query}
            name="q"
            placeholder={t.adminQueue.searchPlaceholder}
            type="text"
          />
          <select
            className="h-10 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-rose-600"
            defaultValue={normalizedStatusFilter}
            name="status"
          >
            <option value="">{t.adminQueue.allStatuses}</option>
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {formatStatusLabel(status, locale)}
              </option>
            ))}
          </select>
          <button className="inline-flex h-10 items-center rounded-md bg-slate-900 px-4 text-sm font-medium text-white transition hover:bg-slate-800">
            {t.adminQueue.apply}
          </button>
          {hasFilters ? (
            <Link
              className="inline-flex h-10 items-center rounded-md border border-slate-300 px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              href="/admin"
            >
              {t.adminQueue.reset}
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
            {hasFilters
              ? t.adminQueue.showingFiltered
                  .replace("{filtered}", String(filteredItems.length))
                  .replace("{total}", String(items.length))
              : t.adminQueue.showingAll.replace("{total}", String(items.length))}
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-6 py-3 font-medium">{t.adminQueue.batchSummary}</th>
                  <th className="px-6 py-3 font-medium">{t.adminQueue.items}</th>
                  <th className="px-6 py-3 font-medium">{t.adminQueue.status}</th>
                  <th className="px-6 py-3 font-medium">{t.adminQueue.submitted}</th>
                  <th className="px-6 py-3 text-right font-medium">{t.adminQueue.action}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredItems.map((batch) => {
                  const leadItem = batch.items[0];

                  return (
                    <tr key={batch.id} className="transition hover:bg-slate-50">
                      <td className="px-6 py-4">
                        <div className="font-medium text-slate-900">{batch.id.slice(0, 8).toUpperCase()}</div>
                        <div className="mt-0.5 text-xs text-slate-500">
                          {leadItem?.store ? `${leadItem.store} request` : batch.title}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-slate-900">
                          {batch.totalItems} {t.adminQueue.itemsLabel}
                        </div>
                        {batch.order ? (
                          <div className="mt-0.5 text-xs text-slate-500">
                            {batch.order.referenceCode} • {formatStatusLabel(batch.order.status, locale)}
                            {batch.order.latestPayment
                              ? ` • ${t.adminQueue.paymentPrefix} ${formatStatusLabel(batch.order.latestPayment.status, locale)}`
                              : ""}
                          </div>
                        ) : batch.itemsNeedingReviewCount > 0 ? (
                          <div className="mt-0.5 text-xs text-rose-600">
                            {batch.itemsNeedingReviewCount} {t.adminQueue.requireReview}
                          </div>
                        ) : (
                          <div className="mt-0.5 text-xs text-slate-500">
                            {leadItem?.store || t.adminQueue.knownStorePending}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                          {formatStatusLabel(batch.status, locale)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-500">
                        {formatDateTime(batch.submittedAt, locale)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link
                          className="inline-flex items-center rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                          href={`/admin/request/${batch.id}`}
                        >
                          {t.adminQueue.review}
                        </Link>
                      </td>
                    </tr>
                  );
                })}
                {filteredItems.length === 0 ? (
                  <tr>
                    <td className="px-6 py-12 text-center text-sm text-slate-500" colSpan={5}>
                      {t.adminQueue.noMatches}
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

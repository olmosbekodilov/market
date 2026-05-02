import Link from "next/link";
import { CustomerShell } from "@/components/layout/customer-shell";
import type { AppLocale } from "@/i18n/config";
import { formatDateTime, formatStatusLabel, formatUzsAmount } from "@/i18n/format";
import { getTranslations } from "@/i18n/translations";
import type { AuthUser } from "@/server/services/auth-service";
import {
  getCustomerOrders,
  getLinkRequestList,
} from "@/server/services/link-request-service";
import type { SharedSiteContent } from "@/server/services/site-content-service";

export async function CustomerDashboardPage({
  locale,
  user,
  sharedContent,
}: {
  locale: AppLocale;
  user: AuthUser;
  sharedContent: SharedSiteContent;
}) {
  const t = getTranslations(locale);
  const [{ items }, { items: orders }] = await Promise.all([
    getLinkRequestList(user.id, locale),
    getCustomerOrders(user.id),
  ]);
  const activeBatches = items.slice(0, 3);
  const activeOrders = orders.filter((item) =>
    ["awaiting_payment", "pending", "paid", "purchased", "in_cargo", "arrived"].includes(
      item.status,
    ),
  ).length;
  const pendingEstimates = items.filter((item) =>
    ["SUBMITTED", "IN_REVIEW", "AWAITING_CUSTOMER"].includes(item.status),
  ).length;
  const profileName =
    [user.firstName, user.lastName].filter(Boolean).join(" ").trim() || t.dashboard.welcomeBack.toLowerCase();
  const profileContact =
    user.phone || user.whatsappPhone || user.telegramUsername || t.dashboard.noContact;
  const profileLanguage = user.preferredLanguage?.toUpperCase() || "EN";

  return (
    <CustomerShell sharedContent={sharedContent}>
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="font-display text-3xl font-medium text-stone-900">
              {t.dashboard.welcomeBack}, {profileName}
            </h1>
            <p className="mt-1 text-stone-600">{t.dashboard.overview}</p>
          </div>
          <Link
            className="inline-flex items-center justify-center rounded-md bg-rose-800 px-5 py-3 text-sm font-medium !text-white shadow-sm hover:bg-rose-900 hover:shadow-md"
            href="/request"
          >
            {t.nav.newRequest}
          </Link>
        </div>

        <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <article className="rounded-lg border-none bg-rose-800 p-6 text-rose-50 shadow-sm">
            <div className="text-sm font-medium text-rose-200">{t.dashboard.activeOrders}</div>
            <div className="mt-4 font-display text-4xl">{activeOrders}</div>
            <p className="mt-2 text-sm text-rose-200">{t.dashboard.currentlyInProgress}</p>
          </article>

          <article className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-medium text-stone-500">{t.dashboard.pendingEstimates}</div>
            <div className="mt-4 font-display text-4xl text-stone-900">{pendingEstimates}</div>
            <p className="mt-2 text-sm text-stone-500">{t.dashboard.awaitingConfirmation}</p>
          </article>

          <article className="rounded-lg border border-stone-200 bg-stone-50 p-6 shadow-sm">
            <div className="text-sm font-medium text-stone-900">{t.dashboard.profileDetails}</div>
            <p className="mt-3 text-sm text-stone-600">{user.email}</p>
            <p className="text-sm text-stone-600">{profileContact}</p>
            <p className="text-sm text-stone-500">{t.dashboard.preferredLanguage}: {profileLanguage}</p>
            <Link
              className="mt-5 inline-flex items-center text-sm font-medium text-rose-800 transition hover:text-rose-900"
              href="/profile"
            >
              {t.dashboard.manageProfile}
            </Link>
          </article>
        </div>

        <div className="space-y-8">
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-medium text-stone-900">{t.dashboard.activeRequestsOrders}</h2>
            </div>

            <div className="overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm">
              <div className="divide-y divide-stone-100">
                {activeBatches.length === 0 ? (
                  <div className="p-6 text-sm text-stone-500">
                    {t.dashboard.noRequests}
                  </div>
                ) : (
                  activeBatches.map((batch) => (
                    <Link
                      key={batch.id}
                      className="block p-5 transition hover:bg-stone-50"
                      href={`/request/${batch.id}/status`}
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <div className="mb-1 flex items-center gap-3">
                            <span className="font-medium text-stone-900">
                              {batch.id.slice(0, 8).toUpperCase()}
                            </span>
                            <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700">
                    {formatStatusLabel(batch.status, locale)}
                            </span>
                          </div>
                          <p className="text-sm text-stone-500">
                            {batch.totalItems} items | {formatUzsAmount(batch.grandTotalUzs, locale)} | {t.dashboard.submitted}{" "}
                            {formatDateTime(batch.submittedAt, locale)}
                          </p>
                          {batch.order ? (
                            <p className="mt-1 text-xs text-stone-500">
                      {batch.order.referenceCode} | {formatStatusLabel(batch.order.status, locale)}
                      {batch.order.latestPayment
                        ? ` | Payment ${formatStatusLabel(batch.order.latestPayment.status, locale)}`
                        : ""}
                            </p>
                          ) : null}
                        </div>
                        <div className="text-sm font-medium text-stone-600">{t.dashboard.viewStatus}</div>
                      </div>
                    </Link>
                  ))
                )}
              </div>
            </div>
          </section>

          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-medium text-stone-900">{t.dashboard.orders}</h2>
            </div>

            <div className="overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm">
              <div className="divide-y divide-stone-100">
                {orders.length === 0 ? (
                  <div className="p-6 text-sm text-stone-500">
                    {t.dashboard.noOrders}
                  </div>
                ) : (
                  orders.slice(0, 4).map((order) => (
                    <div
                      key={order.id}
                      className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div>
                        <div className="mb-1 flex items-center gap-3">
                          <span className="font-medium text-stone-900">{order.referenceCode}</span>
                          <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700">
                    {formatStatusLabel(order.status, locale)}
                          </span>
                        </div>
                        <p className="text-sm text-stone-500">
                          {formatUzsAmount(order.totalAmountUzs, locale)} | {t.dashboard.created}{" "}
                          {formatDateTime(order.createdAt, locale)}
                        </p>
                      </div>
                      <Link
                        className="inline-flex items-center rounded-md border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-50"
                        href={order.batchId ? `/order/${order.batchId}` : "/dashboard"}
                      >
                        {t.dashboard.viewOrder}
                      </Link>
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </CustomerShell>
  );
}

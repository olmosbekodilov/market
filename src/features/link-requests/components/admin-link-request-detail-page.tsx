import Link from "next/link";
import { AdminShell } from "@/components/layout/admin-shell";
import { addAdminRequestMessageAction } from "@/features/link-requests/actions/add-admin-request-message";
import { failNotificationDeliveryAction } from "@/features/link-requests/actions/fail-notification-delivery";
import { finalizeRequestBatchForCustomerAction } from "@/features/link-requests/actions/finalize-request-batch-for-customer";
import { saveLinkRequestAdminFieldsAction } from "@/features/link-requests/actions/save-link-request-admin-fields";
import { sendBatchNotificationsAction } from "@/features/link-requests/actions/send-batch-notifications";
import { sendNotificationDeliveryAction } from "@/features/link-requests/actions/send-notification-delivery";
import { updateLinkRequestStatusAction } from "@/features/link-requests/actions/update-link-request-status";
import type { AppLocale } from "@/i18n/config";
import {
  formatDateTime,
  formatSourcePrice,
  formatStatusLabel,
  formatUzsAmount,
} from "@/i18n/format";
import { getTranslations } from "@/i18n/translations";
import type {
  OrderDetailSummary,
  RequestBatchDetailItem,
} from "@/server/services/link-request-service";
import type { SharedSiteContent } from "@/server/services/site-content-service";

const nextStatusMap: Record<string, string | null> = {
  SUBMITTED: "ANALYZING",
  ANALYZING: "ESTIMATED",
  ESTIMATED: "CONFIRMED",
  NEEDS_CHAT: "ADMIN_REVIEW",
  ADMIN_REVIEW: "CONFIRMED",
  CONFIRMED: "PURCHASED",
  REJECTED: null,
  PURCHASED: "IN_CARGO",
  IN_CARGO: "ARRIVED",
  ARRIVED: "DELIVERED",
  DELIVERED: null,
  CANCELLED: null,
};

function formatContactMethod(value: string, locale: AppLocale) {
  const t = getTranslations(locale);

  switch (value) {
    case "TELEGRAM":
      return "Telegram";
    case "WHATSAPP":
      return "WhatsApp";
    case "PHONE":
      return t.adminDetail.phoneCall;
    default:
      return "Email";
  }
}

export function AdminLinkRequestDetailPage({
  item: batch,
  locale,
  order,
  sharedContent,
}: {
  item: RequestBatchDetailItem;
  locale: AppLocale;
  order: OrderDetailSummary["item"];
  sharedContent: SharedSiteContent;
}) {
  const t = getTranslations(locale);
  const customer = batch.customer;
  const customerContact =
    customer?.phone || customer?.whatsappPhone || customer?.telegramUsername || t.adminDetail.noContactDetails;
  const hasPendingAnalysis = batch.items.some((item) =>
    ["SUBMITTED", "ANALYZING"].includes(item.status),
  );
  const subtitle = t.adminDetail.submittedWithItems
    .replace("{date}", formatDateTime(batch.submittedAt, locale))
    .replace("{count}", String(batch.totalItems));

  return (
    <AdminShell
      sharedContent={sharedContent}
      title={batch.id.slice(0, 8).toUpperCase()}
      subtitle={subtitle}
      topBar={
        <Link
          className="inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          href="/admin"
        >
          {t.adminDetail.backToQueue}
        </Link>
      }
    >
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="space-y-6 xl:col-span-2">
            <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
              {t.adminDetail.reviewBanner}
            </div>

            <div className="space-y-4">
              {batch.items.map((item, index) => {
                const nextStatus = nextStatusMap[item.status];

                return (
                  <article
                    key={item.id}
                    className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                      <div className="border-b border-slate-100 bg-slate-50 p-5 lg:border-b-0 lg:border-r">
                        <div className="mb-4 flex items-center justify-between">
                          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                            {t.adminDetail.customerInput} •{" "}
                            {t.adminDetail.itemNumber.replace("{count}", String(index + 1))}
                          </span>
                          <span className="text-xs font-medium text-rose-600">{item.trustLevel}</span>
                        </div>

                        <a
                          className="mb-4 flex items-center gap-2 break-all rounded border border-slate-200 bg-white p-2 text-sm font-medium text-rose-700 hover:underline"
                          href={item.sourceUrl}
                          rel="noreferrer"
                          target="_blank"
                        >
                          {item.sourceUrl}
                        </a>

                        <div className="rounded border border-slate-200 bg-white p-4 text-sm text-slate-600">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <span className="mb-1 block font-medium text-slate-900">{t.adminDetail.quantity}</span>
                              {item.quantity}
                            </div>
                            <div>
                              <span className="mb-1 block font-medium text-slate-900">{t.adminDetail.size}</span>
                              {item.preferredSize || t.adminDetail.notAvailable}
                            </div>
                            <div>
                              <span className="mb-1 block font-medium text-slate-900">{t.adminDetail.color}</span>
                              {item.preferredColor || t.adminDetail.notAvailable}
                            </div>
                            <div>
                              <span className="mb-1 block font-medium text-slate-900">{t.adminDetail.status}</span>
                              {formatStatusLabel(item.status, locale)}
                            </div>
                          </div>
                          {item.itemNote ? (
                            <div className="mt-4">
                              <span className="mb-1 block font-medium text-slate-900">{t.adminDetail.note}</span>
                              <span className="italic">{item.itemNote}</span>
                            </div>
                          ) : null}
                        </div>
                      </div>

                      <div className="bg-white p-5">
                        <div className="mb-4 flex items-center justify-between">
                          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                            {t.adminDetail.adminEstimation}
                          </span>
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                            {formatStatusLabel(item.status, locale)}
                          </span>
                        </div>

                        <form action={saveLinkRequestAdminFieldsAction} className="space-y-4">
                          <input name="itemId" type="hidden" value={item.id} />

                          <div>
                            <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-slate-700">
                              {t.adminDetail.detectedSourcePrice}
                            </label>
                            <input
                              className="h-10 w-full rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-rose-600"
                              defaultValue={item.estimate?.sourcePriceAmount ?? ""}
                              name="quotedTotalUzs"
                              placeholder={formatSourcePrice(
                                item.estimate?.sourceCurrency ?? null,
                                item.estimate?.sourcePriceAmount ?? null,
                                locale,
                              )}
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-slate-700">
                                {t.adminDetail.estimatedWeight}
                              </label>
                              <input
                                className="h-10 w-full rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-rose-600"
                                defaultValue={item.estimatedWeightGrams ?? ""}
                                name="estimatedWeightGrams"
                                placeholder="0"
                              />
                            </div>
                            <div>
                              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-slate-700">
                                {t.adminDetail.currentTotal}
                              </label>
                              <div className="flex h-10 items-center rounded-md border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700">
                                {formatUzsAmount(item.quotedTotalUzs ?? item.estimatedTotalUzs, locale)}
                              </div>
                            </div>
                          </div>

                          <div>
                            <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-slate-700">
                              {t.adminDetail.adminInternalNote}
                            </label>
                            <textarea
                              className="min-h-[88px] w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-rose-600"
                              defaultValue={item.adminNotes ?? ""}
                              name="adminNotes"
                              placeholder={t.adminDetail.adminInternalPlaceholder}
                            />
                          </div>

                          <button
                            className="inline-flex items-center justify-center rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                            type="submit"
                          >
                            {t.adminDetail.saveEstimate}
                          </button>
                        </form>

                        {nextStatus ? (
                          <form action={updateLinkRequestStatusAction} className="mt-4">
                            <input name="itemId" type="hidden" value={item.id} />
                            <input name="nextStatus" type="hidden" value={nextStatus} />
                            <button
                              className="inline-flex items-center justify-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
                              type="submit"
                            >
                              {t.adminDetail.moveTo.replace("{status}", formatStatusLabel(nextStatus, locale))}
                            </button>
                          </form>
                        ) : null}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="space-y-6">
            <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
                {t.adminDetail.customerProfile}
              </h3>
              <div className="rounded border border-slate-200 bg-slate-50 p-4">
                <div className="font-medium text-slate-900">
                  {customer?.fullName || t.adminDetail.conciergeCustomer}
                </div>
                <div className="mt-1 text-sm text-slate-600">
                  {customer?.email || t.adminDetail.noEmailAvailable}
                </div>
                <div className="mt-1 text-sm text-slate-600">{customerContact}</div>
                <div className="mt-3 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                  {t.adminDetail.preferredContact}:{" "}
                  {customer ? formatContactMethod(customer.preferredContact, locale) : t.adminDetail.pending}
                </div>
              </div>

              {customer?.defaultAddress ? (
                <div className="mt-4 rounded border border-slate-200 bg-white p-4 text-sm text-slate-600">
                  <div className="mb-2 font-medium text-slate-900">{t.adminDetail.defaultDeliveryAddress}</div>
                  <div>{customer.defaultAddress.recipientName}</div>
                  <div>{customer.defaultAddress.phone}</div>
                  <div>{customer.defaultAddress.streetLine1}</div>
                  {customer.defaultAddress.streetLine2 ? <div>{customer.defaultAddress.streetLine2}</div> : null}
                  <div>
                    {customer.defaultAddress.city}, {customer.defaultAddress.region}
                  </div>
                  <div>
                    {customer.defaultAddress.country}
                    {customer.defaultAddress.postalCode ? ` • ${customer.defaultAddress.postalCode}` : ""}
                  </div>
                </div>
              ) : null}
            </section>

            <section className="rounded-lg border border-rose-100 bg-rose-50 p-5 shadow-sm">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-rose-900">
                {t.adminDetail.estimateSummary}
              </h3>
              <div className="space-y-3 border-b border-rose-200/60 pb-4 text-sm text-slate-700">
                <div className="flex justify-between">
                  <span>{t.adminDetail.batchTotal}</span>
                  <span className="font-medium">{formatUzsAmount(batch.grandTotalUzs, locale)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.adminDetail.needsReview}</span>
                  <span className="font-medium">{batch.itemsNeedingReviewCount}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.adminDetail.deliveryWindow}</span>
                  <span className="font-medium">
                    {batch.estimatedDeliveryMinDays && batch.estimatedDeliveryMaxDays
                      ? `${batch.estimatedDeliveryMinDays}-${batch.estimatedDeliveryMaxDays} days`
                      : t.adminDetail.pending}
                  </span>
                </div>
              </div>
              <form action={finalizeRequestBatchForCustomerAction}>
                <input name="batchId" type="hidden" value={batch.id} />
                <button
                  className="mt-5 inline-flex w-full items-center justify-center rounded-md bg-rose-700 px-4 py-3 text-sm font-medium text-white transition hover:bg-rose-800 disabled:cursor-not-allowed disabled:opacity-60"
                  disabled={hasPendingAnalysis}
                  type="submit"
                >
                  {hasPendingAnalysis ? t.adminDetail.finishAnalysisFirst : t.adminDetail.finalizeNotify}
                </button>
              </form>
            </section>

            <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
                  {t.adminDetail.orderOperations}
                </h3>
                {order ? (
                  <Link
                    className="text-sm font-medium text-rose-700 transition hover:text-rose-800"
                    href={`/order/${batch.id}`}
                  >
                    {t.adminDetail.openCustomerOrder}
                  </Link>
                ) : null}
              </div>

              {order ? (
                <div className="space-y-4">
                  <div className="rounded border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                    <div className="flex justify-between">
                      <span>{t.adminDetail.reference}</span>
                      <span className="font-medium text-slate-900">{order.referenceCode}</span>
                    </div>
                    <div className="mt-2 flex justify-between">
                      <span>{t.adminDetail.status}</span>
                      <span className="font-medium text-slate-900">{formatStatusLabel(order.status, locale)}</span>
                    </div>
                    <div className="mt-2 flex justify-between">
                      <span>{t.adminDetail.total}</span>
                      <span className="font-medium text-slate-900">
                        {formatUzsAmount(order.totalAmountUzs, locale)}
                      </span>
                    </div>
                    <div className="mt-2 flex justify-between">
                      <span>{t.adminDetail.latestPayment}</span>
                      <span className="font-medium text-slate-900">
                        {order.payments[0] ? formatStatusLabel(order.payments[0].status, locale) : t.adminDetail.notStarted}
                      </span>
                    </div>
                    {order.payments[0]?.paidAt ? (
                      <div className="mt-2 flex justify-between">
                        <span>{t.adminDetail.paidAt}</span>
                        <span className="font-medium text-slate-900">
                          {formatDateTime(order.payments[0].paidAt, locale)}
                        </span>
                      </div>
                    ) : null}
                  </div>

                  <div className="space-y-3">
                    {order.timelineEvents.map((event) => (
                      <div key={event.id} className="rounded-md bg-slate-50 p-3">
                        <div className="text-xs font-medium uppercase tracking-[0.12em] text-slate-400">
                          {event.label} • {formatDateTime(event.createdAt, locale)}
                        </div>
                        {event.note ? (
                          <p className="mt-2 text-sm leading-relaxed text-slate-700">{event.note}</p>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="rounded border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
                  {t.adminDetail.orderCreationHint}
                </div>
              )}
            </section>

            <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
                {t.adminDetail.timelineMessages}
              </h3>
              <div className="space-y-3">
                {batch.messages.length === 0 ? (
                  <p className="text-sm text-slate-500">{t.adminDetail.noMessagesYet}</p>
                ) : (
                  batch.messages.map((message) => (
                    <div key={message.id} className="rounded-md bg-slate-50 p-3">
                      <div className="text-xs font-medium uppercase tracking-[0.12em] text-slate-400">
                        {message.senderType} • {formatDateTime(message.createdAt, locale)}
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">{message.body}</p>
                    </div>
                  ))
                )}
              </div>

              <form action={addAdminRequestMessageAction} className="mt-4 space-y-3">
                <input name="batchId" type="hidden" value={batch.id} />
                <textarea
                  className="min-h-[92px] w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-rose-600"
                  name="body"
                  placeholder={t.adminDetail.messagePlaceholder}
                />
                <button
                  className="inline-flex items-center justify-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
                  type="submit"
                >
                  {t.adminDetail.sendUpdate}
                </button>
              </form>
            </section>

            <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
                {t.adminDetail.notificationQueue}
              </h3>
              {batch.notifications.some((notification) => notification.status !== "SENT") ? (
                <form action={sendBatchNotificationsAction} className="mb-4">
                  <input name="batchId" type="hidden" value={batch.id} />
                  <button
                    className="inline-flex items-center justify-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
                    type="submit"
                  >
                    {t.adminDetail.sendAllPending}
                  </button>
                </form>
              ) : null}

              <div className="space-y-3">
                {batch.notifications.length === 0 ? (
                  <p className="text-sm text-slate-500">{t.adminDetail.noNotifications}</p>
                ) : (
                  batch.notifications.map((notification) => (
                    <div key={notification.id} className="rounded-md bg-slate-50 p-3">
                      <div className="text-xs font-medium uppercase tracking-[0.12em] text-slate-400">
                        {notification.channel} • {notification.eventType} • {formatStatusLabel(notification.status, locale)}
                      </div>
                      <p className="mt-2 text-sm text-slate-700">{notification.target}</p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {notification.messageBody}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {t.adminDetail.queued} {formatDateTime(notification.createdAt, locale)}
                      </p>
                      {notification.sentAt ? (
                        <p className="mt-1 text-xs text-emerald-600">
                          {t.adminDetail.sent} {formatDateTime(notification.sentAt, locale)}
                        </p>
                      ) : null}
                      {notification.failureReason ? (
                        <p className="mt-1 text-xs text-rose-600">
                          {t.adminDetail.failed}: {notification.failureReason}
                        </p>
                      ) : null}
                      <div className="mt-3 flex flex-wrap gap-2">
                        {notification.status !== "SENT" ? (
                          <form action={sendNotificationDeliveryAction}>
                            <input name="notificationId" type="hidden" value={notification.id} />
                            <button
                              className="inline-flex items-center justify-center rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-slate-800"
                              type="submit"
                            >
                              {notification.status === "FAILED"
                                ? t.adminDetail.retrySend
                                : t.adminDetail.sendNow}
                            </button>
                          </form>
                        ) : null}
                        {notification.status !== "FAILED" ? (
                          <form action={failNotificationDeliveryAction} className="flex items-center gap-2">
                            <input name="notificationId" type="hidden" value={notification.id} />
                            <input
                              className="h-8 rounded-md border border-slate-300 px-2 text-xs outline-none focus:border-rose-600"
                              defaultValue={notification.failureReason ?? ""}
                              name="failureReason"
                              placeholder={t.adminDetail.failureReason}
                            />
                            <button
                              className="inline-flex items-center justify-center rounded-md border border-rose-300 px-3 py-1.5 text-xs font-medium text-rose-700 transition hover:bg-rose-50"
                              type="submit"
                            >
                              {t.adminDetail.markFailed}
                            </button>
                          </form>
                        ) : null}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { CustomerShell } from "@/components/layout/customer-shell";
import { Icon } from "@/components/ui/icon";
import { addCustomerRequestMessageAction } from "@/features/link-requests/actions/add-customer-request-message";
import { startOrderPaymentCheckoutAction } from "@/features/payments/actions/start-order-payment-checkout";
import type { AppLocale } from "@/i18n/config";
import { formatDateTime, formatStatusLabel, formatUzsAmount } from "@/i18n/format";
import { getTranslations } from "@/i18n/translations";
import {
  getLinkRequestDetail,
  getOrderDetailByBatchId,
} from "@/server/services/link-request-service";
import type { SharedSiteContent } from "@/server/services/site-content-service";

function getStatusTone(status: string, locale: AppLocale) {
  const t = getTranslations(locale);

  if (status === "CONTACTED") {
    return {
      title: t.customerRequestDetail.orderInFulfilment,
      description: t.customerRequestDetail.orderInFulfilmentDescription,
      badge: t.customerRequestDetail.fulfilmentActive,
      panel: "border-emerald-200 bg-emerald-50 text-emerald-900",
      icon: "inventory_2",
    };
  }

  if (status === "AWAITING_CUSTOMER") {
    return {
      title: t.customerRequestDetail.estimateReady,
      description: t.customerRequestDetail.estimateReadyDescription,
      badge: t.customerRequestDetail.estimateReady,
      panel: "border-emerald-200 bg-emerald-50 text-emerald-900",
      icon: "task_alt",
    };
  }

  if (status === "CONFIRMED") {
    return {
      title: t.customerRequestDetail.awaitingPayment,
      description: t.customerRequestDetail.awaitingPaymentDescription,
      badge: t.customerRequestDetail.paymentRequired,
      panel: "border-rose-200 bg-rose-50 text-rose-900",
      icon: "payments",
    };
  }

  if (status === "IN_REVIEW") {
    return {
      title: t.customerRequestDetail.underReview,
      description: t.customerRequestDetail.underReviewDescription,
      badge: t.customerRequestDetail.needsReview,
      panel: "border-rose-200 bg-rose-50 text-rose-900",
      icon: "manage_search",
    };
  }

  return {
    title: t.customerRequestDetail.requestReceived,
    description: t.customerRequestDetail.requestReceivedDescription,
    badge: t.customerRequestDetail.pendingEstimate,
    panel: "border-amber-200 bg-amber-50 text-amber-900",
    icon: "schedule",
  };
}

export async function CustomerRequestDetailPage({
  batchId,
  locale,
  userId,
  sharedContent,
}: {
  batchId: string;
  locale: AppLocale;
  userId: string;
  sharedContent: SharedSiteContent;
}) {
  const t = getTranslations(locale);
  const [detail, orderDetail] = await Promise.all([
    getLinkRequestDetail(batchId, userId, locale),
    getOrderDetailByBatchId(batchId, userId),
  ]);

  if (!detail.connected || !detail.item) {
    notFound();
  }

  const batch = detail.item;
  const order = orderDetail.connected ? orderDetail.item : null;
  const latestPayment = order?.payments[0] ?? null;
  const needsPayment =
    order &&
    ["awaiting_payment", "pending"].includes(order.status) &&
    latestPayment?.status !== "PAID";
  const statusTone = getStatusTone(batch.status, locale);

  return (
    <CustomerShell sharedContent={sharedContent}>
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm">
              <Link className="text-stone-500 transition hover:text-stone-900" href="/dashboard">
                {t.nav.dashboard}
              </Link>
              <span className="text-stone-400">/</span>
              <span className="font-medium text-stone-900">
                {batch.id.slice(0, 8).toUpperCase()}
              </span>
            </div>
            <h1 className="font-display text-3xl font-medium text-stone-900">
              {statusTone.title}
            </h1>
            <p className="mt-2 text-stone-600">{statusTone.description}</p>
          </div>
          <span className="inline-flex items-center rounded-full bg-stone-100 px-4 py-2 text-sm font-medium text-stone-700">
            {statusTone.badge}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className={`flex gap-4 rounded-lg border p-5 ${statusTone.panel}`}>
              <Icon className="h-6 w-6" name={statusTone.icon as "inventory_2" | "task_alt" | "payments" | "manage_search" | "schedule"} />
              <div>
                <h3 className="font-medium">{statusTone.title}</h3>
                <p className="mt-1 text-sm leading-relaxed opacity-90">
                  {batch.status === "SUBMITTED"
                    ? t.customerRequestDetail.estimateTimingNote
                    : t.customerRequestDetail.conciergeProgressNote}
                </p>
              </div>
            </div>

            <h2 className="mb-4 mt-8 text-lg font-medium text-stone-900">
              {t.requestForm.items} ({batch.totalItems})
            </h2>

            <div className="overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm">
              <div className="divide-y divide-stone-100">
                {batch.items.map((item) => (
                  <div key={item.id} className="flex flex-col gap-5 p-5 sm:flex-row">
                    <div className="flex h-24 w-full items-center justify-center rounded-md border border-stone-200 bg-stone-100 sm:w-24">
                      {item.detectedImageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          alt={item.title}
                          className="h-full w-full rounded-md object-cover"
                          src={item.detectedImageUrl}
                        />
                      ) : (
                        <span className="text-xs text-stone-400">{t.statuses.notDetected}</span>
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="mb-2 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <a
                          className="font-medium text-stone-900 transition hover:text-rose-800"
                          href={item.sourceUrl}
                          rel="noreferrer"
                          target="_blank"
                        >
                          {item.title}
                        </a>
                        <span className="inline-flex rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700">
                          {formatStatusLabel(item.status, locale)}
                        </span>
                      </div>

                      <div className="mb-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-stone-600">
                        <div>
                          <span className="text-stone-400">{t.customerRequestDetail.store}:</span> {item.store}
                        </div>
                        <div>
                          <span className="text-stone-400">{t.customerRequestDetail.qty}:</span> {item.quantity}
                        </div>
                        <div>
                          <span className="text-stone-400">{t.requestForm.size}:</span> {item.preferredSize || t.adminDetail.notAvailable}
                        </div>
                        <div>
                          <span className="text-stone-400">{t.requestForm.color}:</span> {item.preferredColor || t.adminDetail.notAvailable}
                        </div>
                      </div>

                      {item.itemNote ? (
                        <p className="rounded bg-stone-50 p-2 text-xs text-stone-500">
                          <span className="font-medium">{t.adminDetail.note}:</span> {item.itemNote}
                        </p>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 font-medium text-stone-900">{t.customerRequestDetail.summary}</h3>
              <div className="space-y-3 border-b border-stone-100 pb-6 text-sm">
                <div className="flex justify-between text-stone-600">
                  <span>{t.requestForm.items}</span>
                  <span className="font-medium text-stone-900">{batch.totalItems}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>{t.dashboard.submitted}</span>
                  <span className="text-stone-900">{formatDateTime(batch.submittedAt, locale)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>{t.customerRequestDetail.needsReview}</span>
                  <span className="font-medium text-stone-900">{batch.itemsNeedingReviewCount}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>{t.requestForm.grandTotal}</span>
                  <span className="font-medium text-stone-900">
                    {formatUzsAmount(batch.grandTotalUzs, locale)}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex justify-between">
                <span className="font-medium text-stone-900">{t.customerRequestDetail.currentStatus}</span>
                <span className="font-medium text-amber-700">{formatStatusLabel(batch.status, locale)}</span>
              </div>

              {needsPayment ? (
                <form action={startOrderPaymentCheckoutAction} className="mt-5">
                  <input name="batchId" type="hidden" value={batch.id} />
                  <button
              className="inline-flex w-full items-center justify-center rounded-md bg-rose-800 px-4 py-3 text-sm font-medium !text-white hover:bg-rose-900 hover:shadow-md"
                    type="submit"
                  >
                    {t.customerRequestDetail.payNow}
                  </button>
                </form>
              ) : order ? (
                <Link
                  className="mt-5 inline-flex w-full items-center justify-center rounded-md bg-stone-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-stone-800"
                  href={`/order/${batch.id}`}
                >
                  Open Order {order.referenceCode}
                </Link>
              ) : null}
            </div>

            {order ? (
              <div className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
                <h3 className="mb-4 font-medium text-stone-900">{t.customerRequestDetail.paymentStatus}</h3>
                <div className="space-y-3 text-sm text-stone-600">
                  <div className="flex justify-between">
                    <span>{t.customerRequestDetail.order}</span>
                    <span className="font-medium text-stone-900">{order.referenceCode}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t.customerRequestDetail.orderStatus}</span>
                    <span className="font-medium text-stone-900">{formatStatusLabel(order.status, locale)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t.customerRequestDetail.latestPayment}</span>
                    <span className="font-medium text-stone-900">
                      {latestPayment ? formatStatusLabel(latestPayment.status, locale) : t.requestForm.pending}
                    </span>
                  </div>
                  {latestPayment?.paidAt ? (
                    <div className="flex justify-between">
                      <span>{t.customerRequestDetail.paidAt}</span>
                      <span className="font-medium text-stone-900">
                        {formatDateTime(latestPayment.paidAt, locale)}
                      </span>
                    </div>
                  ) : null}
                </div>
              </div>
            ) : null}

            <div className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 font-medium text-stone-900">{t.customerRequestDetail.messagesUpdates}</h3>
              <div className="space-y-3">
                {batch.messages.length === 0 ? (
                  <p className="text-sm text-stone-500">{t.customerRequestDetail.noMessagesYet}</p>
                ) : (
                  batch.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`rounded-md p-3 ${
                        message.senderType === "CUSTOMER"
                          ? "bg-rose-50"
                          : message.senderType === "ADMIN"
                            ? "bg-stone-100"
                            : "bg-amber-50"
                      }`}
                    >
                      <div className="text-xs font-medium uppercase tracking-[0.12em] text-stone-500">
                        {message.senderType} • {formatDateTime(message.createdAt, locale)}
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-stone-700">{message.body}</p>
                    </div>
                  ))
                )}
              </div>

              <form action={addCustomerRequestMessageAction} className="mt-4 space-y-3">
                <input name="batchId" type="hidden" value={batch.id} />
                <textarea
                  className="min-h-[92px] w-full rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-rose-700"
                  name="body"
                  placeholder={t.customerRequestDetail.messagePlaceholder}
                />
                <button
                    className="inline-flex items-center justify-center rounded-md bg-rose-800 px-4 py-2 text-sm font-medium !text-white hover:bg-rose-900 hover:shadow-md"
                  type="submit"
                >
                  {t.customerRequestDetail.sendMessage}
                </button>
              </form>
            </div>

            <div className="rounded-lg border-none bg-stone-900 p-6 text-stone-50 shadow-sm">
              <h3 className="mb-2 flex items-center gap-2 font-medium text-white">
                <Icon className="h-5 w-5 text-rose-400" name="forum" />
                {t.customerRequestDetail.needHelp}
              </h3>
              <p className="mb-4 text-sm text-stone-400">
                {t.customerRequestDetail.needHelpDescription}
              </p>
              <Link
                className="inline-flex w-full items-center justify-center rounded-md border border-stone-700 px-4 py-3 text-sm font-medium text-stone-200 transition hover:bg-stone-800"
                href="/support"
              >
                {t.support.telegram}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </CustomerShell>
  );
}



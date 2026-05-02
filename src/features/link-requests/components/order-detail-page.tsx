import { notFound } from "next/navigation";
import { CustomerShell } from "@/components/layout/customer-shell";
import { startOrderPaymentCheckoutAction } from "@/features/payments/actions/start-order-payment-checkout";
import type { AppLocale } from "@/i18n/config";
import { formatDateTime, formatStatusLabel, formatUzsAmount } from "@/i18n/format";
import { getTranslations } from "@/i18n/translations";
import {
  getLinkRequestDetail,
  getOrderDetailByBatchId,
} from "@/server/services/link-request-service";
import type { SharedSiteContent } from "@/server/services/site-content-service";

export async function OrderDetailPage({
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
  const orderReference = order?.referenceCode ?? t.requestForm.pending;
  const batchCode = batch.id.slice(0, 8).toUpperCase();

  return (
    <CustomerShell sharedContent={sharedContent}>
      <div className="mx-auto max-w-5xl space-y-8">
        <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-display text-3xl font-medium text-stone-900">{t.orderDetail.title}</h1>
            <p className="mt-1 text-stone-600">
              {order
                ? t.orderDetail.orderLinked
                    .replace("{reference}", order.referenceCode)
                    .replace("{batchId}", batchCode)
                : t.orderDetail.batchDossier.replace("{batchId}", batchCode)}
            </p>
          </div>
          <div className="rounded-md bg-stone-100 px-4 py-2 text-sm font-medium text-stone-700">
            {formatStatusLabel(order?.status ?? batch.status, locale)}
          </div>
        </header>

        {needsPayment ? (
          <section className="rounded-xl border border-rose-200 bg-rose-50 p-6 shadow-sm">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-lg font-medium text-rose-900">{t.orderDetail.paymentRequired}</h2>
                <p className="mt-1 text-sm text-rose-800">{t.orderDetail.paymentRequiredDescription}</p>
              </div>
              <form action={startOrderPaymentCheckoutAction}>
                <input name="batchId" type="hidden" value={batch.id} />
                <button
                className="inline-flex items-center justify-center rounded-md bg-rose-800 px-5 py-3 text-sm font-medium !text-white hover:bg-rose-900 hover:shadow-md"
                  type="submit"
                >
                  {t.orderDetail.payNow}
                </button>
              </form>
            </div>
          </section>
        ) : null}

        <section className="grid gap-6 md:grid-cols-4">
          <div className="rounded-xl border border-stone-200 bg-white p-6">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">
              {t.orderDetail.created}
            </div>
            <div className="mt-2 text-lg text-stone-900">
              {formatDateTime(order?.createdAt ?? batch.submittedAt, locale)}
            </div>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white p-6">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">
              {t.requestForm.items}
            </div>
            <div className="mt-2 text-lg text-stone-900">{batch.totalItems}</div>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white p-6">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">
              {t.requestForm.grandTotal}
            </div>
            <div className="mt-2 text-lg text-stone-900">
              {formatUzsAmount(order?.totalAmountUzs ?? batch.grandTotalUzs, locale)}
            </div>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white p-6">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">
              {t.orderDetail.reference}
            </div>
            <div className="mt-2 text-lg text-stone-900">{orderReference}</div>
          </div>
        </section>

        {latestPayment ? (
          <section className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-medium text-stone-900">{t.orderDetail.latestPayment}</h2>
            <div className="grid gap-4 md:grid-cols-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">
                  {t.orderDetail.provider}
                </div>
                <div className="mt-2 text-stone-900">{latestPayment.provider}</div>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">
                  {t.checkout.status}
                </div>
                <div className="mt-2 text-stone-900">{formatStatusLabel(latestPayment.status, locale)}</div>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">
                  {t.orderDetail.amount}
                </div>
                <div className="mt-2 text-stone-900">
                  {formatUzsAmount(latestPayment.amountUzs, locale)}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">
                  {t.orderDetail.paidAt}
                </div>
                <div className="mt-2 text-stone-900">
                  {latestPayment.paidAt ? formatDateTime(latestPayment.paidAt, locale) : t.requestForm.pending}
                </div>
              </div>
            </div>
          </section>
        ) : null}

        <section className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-medium text-stone-900">{t.orderDetail.purchasedItems}</h2>
          <div className="space-y-4">
            {batch.items.map((item) => (
              <article
                key={item.id}
                className="flex flex-col gap-4 rounded-lg border border-stone-200 p-4 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <div className="font-medium text-stone-900">{item.title}</div>
                  <div className="mt-1 text-sm text-stone-500">
                    {item.store} • {t.orderDetail.qty} {item.quantity}
                    {item.preferredColor ? ` • ${item.preferredColor}` : ""}
                  </div>
                </div>
                <div className="text-sm text-stone-600">{formatStatusLabel(item.status, locale)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-medium text-stone-900">{t.orderDetail.orderTimeline}</h2>
          {order?.timelineEvents.length ? (
            <div className="space-y-4">
              {order.timelineEvents.map((event) => (
                <article
                  key={event.id}
                  className="rounded-lg border border-stone-200 bg-stone-50 px-4 py-3"
                >
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div className="font-medium text-stone-900">{event.label}</div>
                    <div className="text-sm text-stone-500">
                      {formatDateTime(event.createdAt, locale)}
                    </div>
                  </div>
                  {event.note ? (
                    <p className="mt-2 text-sm leading-6 text-stone-600">{event.note}</p>
                  ) : null}
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-stone-300 bg-stone-50 p-4 text-sm text-stone-600">
              {t.orderDetail.timelineEmpty}
            </div>
          )}
        </section>
      </div>
    </CustomerShell>
  );
}

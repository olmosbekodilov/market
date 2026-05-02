import { notFound } from "next/navigation";
import { CustomerShell } from "@/components/layout/customer-shell";
import { completeMockPaymentAction } from "@/features/payments/actions/complete-mock-payment";
import { updateMockPaymentStatusAction } from "@/features/payments/actions/update-mock-payment-status";
import type { AppLocale } from "@/i18n/config";
import { formatDateTime, formatStatusLabel, formatUzsAmount } from "@/i18n/format";
import { getTranslations } from "@/i18n/translations";
import { getCheckoutSessionDetail } from "@/server/services/link-request-service";
import type { SharedSiteContent } from "@/server/services/site-content-service";

export async function CheckoutPage({
  paymentId,
  locale,
  userId,
  sharedContent,
}: {
  paymentId: string;
  locale: AppLocale;
  userId: string;
  sharedContent: SharedSiteContent;
}) {
  const t = getTranslations(locale);
  const detail = await getCheckoutSessionDetail(paymentId, userId);

  if (!detail.connected || !detail.item) {
    notFound();
  }

  const payment = detail.item;
  const isPaid = payment.status === "PAID";
  const isClosed = ["FAILED", "EXPIRED", "CANCELED", "REFUNDED"].includes(payment.status);
  const expiresLabel = payment.expiresAt
    ? ` • ${t.checkout.expires} ${formatDateTime(payment.expiresAt, locale)}`
    : "";

  return (
    <CustomerShell sharedContent={sharedContent}>
      <div className="mx-auto max-w-3xl space-y-8">
        <header className="space-y-2">
          <h1 className="font-display text-3xl font-medium text-stone-900">{t.checkout.title}</h1>
          <p className="text-stone-600">
            {t.checkout.description.replace("{reference}", payment.order.referenceCode)}
          </p>
        </header>

        <section className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-stone-200 bg-white p-6">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">
              {t.checkout.provider}
            </div>
            <div className="mt-2 text-lg text-stone-900">{payment.provider}</div>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white p-6">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">
              {t.checkout.amount}
            </div>
            <div className="mt-2 text-lg text-stone-900">
              {formatUzsAmount(payment.amountUzs, locale)}
            </div>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white p-6">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">
              {t.checkout.status}
            </div>
            <div className="mt-2 text-lg text-stone-900">{formatStatusLabel(payment.status, locale)}</div>
          </div>
        </section>

        <section className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-medium text-stone-900">{t.checkout.sessionTitle}</h2>
              <p className="mt-1 text-sm text-stone-600">
                {t.checkout.created} {formatDateTime(payment.createdAt, locale)}
                {expiresLabel}
              </p>
            </div>
            <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700">
              {payment.order.referenceCode}
            </span>
          </div>

          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-amber-900">
            {t.checkout.sandboxNote}
          </div>

          {isPaid ? (
            <div className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
              {t.checkout.paidMessage.replace(
                "{date}",
                payment.paidAt ? formatDateTime(payment.paidAt, locale) : t.checkout.currentSession,
              )}
            </div>
          ) : isClosed ? (
            <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              {t.checkout.closedMessage.replace(
                "{status}",
                formatStatusLabel(payment.status, locale),
              )}
              {payment.failureReason ? ` ${payment.failureReason}` : ""}
            </div>
          ) : (
            <div className="mt-6 space-y-3">
              <form action={completeMockPaymentAction}>
                <input name="paymentId" type="hidden" value={payment.id} />
                <button
                  className="inline-flex items-center justify-center rounded-md bg-rose-800 px-5 py-3 text-sm font-medium !text-white hover:bg-rose-900 hover:shadow-md"
                  type="submit"
                >
                  {t.checkout.payNow.replace("{amount}", formatUzsAmount(payment.amountUzs, locale))}
                </button>
              </form>
              <div className="flex flex-wrap gap-2">
                <form action={updateMockPaymentStatusAction}>
                  <input name="paymentId" type="hidden" value={payment.id} />
                  <input name="nextStatus" type="hidden" value="FAILED" />
                  <button
                    className="inline-flex items-center justify-center rounded-md border border-rose-300 px-4 py-2 text-sm font-medium text-rose-700 transition hover:bg-rose-50"
                    type="submit"
                  >
                    {t.checkout.simulateFailed}
                  </button>
                </form>
                <form action={updateMockPaymentStatusAction}>
                  <input name="paymentId" type="hidden" value={payment.id} />
                  <input name="nextStatus" type="hidden" value="EXPIRED" />
                  <button
                    className="inline-flex items-center justify-center rounded-md border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-50"
                    type="submit"
                  >
                    {t.checkout.simulateExpired}
                  </button>
                </form>
                <form action={updateMockPaymentStatusAction}>
                  <input name="paymentId" type="hidden" value={payment.id} />
                  <input name="nextStatus" type="hidden" value="CANCELED" />
                  <button
                    className="inline-flex items-center justify-center rounded-md border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-50"
                    type="submit"
                  >
                    {t.checkout.simulateCanceled}
                  </button>
                </form>
              </div>
            </div>
          )}
        </section>
      </div>
    </CustomerShell>
  );
}

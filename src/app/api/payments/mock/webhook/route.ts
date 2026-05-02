import { NextResponse } from "next/server";
import {
  confirmPaymentByWebhook,
  updatePaymentByWebhookStatus,
} from "@/server/services/link-request-service";
import {
  normalizeConfiguredWebhookPayload,
  resolveConfiguredWebhookSecret,
} from "@/server/services/payment-provider-service";

export async function POST(request: Request) {
  const configuredSecret = resolveConfiguredWebhookSecret();
  const incomingSecret = request.headers.get("x-payment-webhook-secret");

  if (configuredSecret && incomingSecret !== configuredSecret) {
    return NextResponse.json({ ok: false, error: "Unauthorized webhook request." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const payload = normalizeConfiguredWebhookPayload(body);

  if (!payload) {
    return NextResponse.json(
      { ok: false, error: "paymentId and status are required." },
      { status: 400 },
    );
  }

  const result =
    payload.status === "PAID"
      ? await confirmPaymentByWebhook(payload.paymentId)
      : ["FAILED", "EXPIRED", "CANCELED", "REFUNDED"].includes(payload.status)
        ? await updatePaymentByWebhookStatus(
            payload.paymentId,
            payload.status as "FAILED" | "EXPIRED" | "CANCELED" | "REFUNDED",
          )
        : null;

  if (!result) {
    return NextResponse.json({ ok: false, error: "Unsupported payment status." }, { status: 400 });
  }

  if (!result.persisted) {
    return NextResponse.json({ ok: false, error: "Payment status could not be updated." }, { status: 404 });
  }

  return NextResponse.json({ ok: true, batchId: result.batchId });
}

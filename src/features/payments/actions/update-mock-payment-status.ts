"use server";

import { redirect } from "next/navigation";
import { requireCurrentUser } from "@/server/services/auth-service";
import { updateMockPaymentStatus } from "@/server/services/link-request-service";

const supportedStatuses = new Set(["FAILED", "EXPIRED", "CANCELED", "REFUNDED"]);

export async function updateMockPaymentStatusAction(formData: FormData) {
  const user = await requireCurrentUser();
  const paymentId = formData.get("paymentId");
  const nextStatus = formData.get("nextStatus");

  if (
    typeof paymentId !== "string" ||
    typeof nextStatus !== "string" ||
    !supportedStatuses.has(nextStatus)
  ) {
    return;
  }

  const result = await updateMockPaymentStatus(
    paymentId,
    user.id,
    nextStatus as "FAILED" | "EXPIRED" | "CANCELED" | "REFUNDED",
  );

  if (result.persisted && result.batchId) {
    redirect(`/order/${result.batchId}`);
  }
}

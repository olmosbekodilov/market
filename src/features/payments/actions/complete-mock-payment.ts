"use server";

import { redirect } from "next/navigation";
import { requireCurrentUser } from "@/server/services/auth-service";
import { completeMockPayment } from "@/server/services/link-request-service";

export async function completeMockPaymentAction(formData: FormData) {
  const user = await requireCurrentUser();
  const paymentId = formData.get("paymentId");

  if (typeof paymentId !== "string") {
    return;
  }

  const result = await completeMockPayment(paymentId, user.id);

  if (result.persisted && result.batchId) {
    redirect(`/order/${result.batchId}`);
  }
}

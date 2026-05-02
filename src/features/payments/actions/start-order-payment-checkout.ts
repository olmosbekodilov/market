"use server";

import { requireCurrentUser } from "@/server/services/auth-service";
import { startOrderPaymentCheckout } from "@/server/services/link-request-service";

export async function startOrderPaymentCheckoutAction(formData: FormData) {
  const user = await requireCurrentUser();
  const batchId = formData.get("batchId");

  if (typeof batchId !== "string") {
    return;
  }

  await startOrderPaymentCheckout(batchId, user.id);
}

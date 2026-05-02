"use server";

import { requireCurrentUser } from "@/server/services/auth-service";
import { addCustomerRequestMessage } from "@/server/services/link-request-service";

export async function addCustomerRequestMessageAction(formData: FormData) {
  const user = await requireCurrentUser();
  const batchId = formData.get("batchId");
  const body = formData.get("body");

  if (typeof batchId !== "string" || typeof body !== "string") {
    return;
  }

  await addCustomerRequestMessage(batchId, user.id, body);
}

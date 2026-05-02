"use server";

import { requireAdminUser } from "@/server/services/auth-service";
import { finalizeRequestBatchForCustomer } from "@/server/services/link-request-service";

export async function finalizeRequestBatchForCustomerAction(formData: FormData) {
  await requireAdminUser();
  const batchId = formData.get("batchId");

  if (typeof batchId !== "string") {
    return;
  }

  await finalizeRequestBatchForCustomer(batchId);
}

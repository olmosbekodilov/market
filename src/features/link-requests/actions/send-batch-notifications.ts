"use server";

import { requireAdminUser } from "@/server/services/auth-service";
import { sendBatchNotifications } from "@/server/services/link-request-service";

export async function sendBatchNotificationsAction(formData: FormData) {
  await requireAdminUser();
  const batchId = formData.get("batchId");

  if (typeof batchId !== "string") {
    return;
  }

  await sendBatchNotifications(batchId);
}

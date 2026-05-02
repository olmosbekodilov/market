"use server";

import { requireAdminUser } from "@/server/services/auth-service";
import { failQueuedNotification } from "@/server/services/link-request-service";

export async function failNotificationDeliveryAction(formData: FormData) {
  await requireAdminUser();
  const notificationId = formData.get("notificationId");
  const failureReason = formData.get("failureReason");

  if (typeof notificationId !== "string") {
    return;
  }

  await failQueuedNotification(
    notificationId,
    typeof failureReason === "string" ? failureReason : undefined,
  );
}

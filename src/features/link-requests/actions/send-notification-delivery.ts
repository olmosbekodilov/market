"use server";

import { requireAdminUser } from "@/server/services/auth-service";
import { sendQueuedNotification } from "@/server/services/link-request-service";

export async function sendNotificationDeliveryAction(formData: FormData) {
  await requireAdminUser();
  const notificationId = formData.get("notificationId");

  if (typeof notificationId !== "string") {
    return;
  }

  await sendQueuedNotification(notificationId);
}

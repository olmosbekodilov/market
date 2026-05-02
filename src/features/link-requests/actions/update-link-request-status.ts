"use server";

import { requireAdminUser } from "@/server/services/auth-service";
import { updateLinkRequestStatus } from "@/server/services/link-request-service";

export async function updateLinkRequestStatusAction(formData: FormData) {
  await requireAdminUser();
  const itemId = formData.get("itemId");
  const nextStatus = formData.get("nextStatus");

  if (typeof itemId !== "string" || typeof nextStatus !== "string") {
    return;
  }

  await updateLinkRequestStatus(itemId, nextStatus);
}

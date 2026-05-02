"use server";

import { requireAdminUser } from "@/server/services/auth-service";
import { addAdminRequestMessage } from "@/server/services/link-request-service";

export async function addAdminRequestMessageAction(formData: FormData) {
  await requireAdminUser();
  const batchId = formData.get("batchId");
  const body = formData.get("body");

  if (typeof batchId !== "string" || typeof body !== "string") {
    return;
  }

  await addAdminRequestMessage(batchId, body);
}

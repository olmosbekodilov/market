"use server";

import { requireAdminUser } from "@/server/services/auth-service";
import { saveLinkRequestAdminFields } from "@/server/services/link-request-service";

export async function saveLinkRequestAdminFieldsAction(formData: FormData) {
  await requireAdminUser();
  const itemId = formData.get("itemId");
  const quotedTotalUzs = formData.get("quotedTotalUzs");
  const estimatedWeightGrams = formData.get("estimatedWeightGrams");
  const adminNotes = formData.get("adminNotes");

  if (
    typeof itemId !== "string" ||
    typeof quotedTotalUzs !== "string" ||
    typeof estimatedWeightGrams !== "string" ||
    typeof adminNotes !== "string"
  ) {
    return;
  }

  await saveLinkRequestAdminFields(itemId, {
    quotedTotalUzs,
    estimatedWeightGrams,
    adminNotes,
  });
}

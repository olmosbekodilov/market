"use server";

import { revalidatePath } from "next/cache";
import { requireAdminUser } from "@/server/services/auth-service";
import {
  saveStoreDomainRule,
  type StoreDomainRuleView,
} from "@/server/services/pricing-rule-service";

const allowedTrustLevels = new Set<StoreDomainRuleView["trustLevel"]>([
  "TRUSTED",
  "MARKETPLACE",
  "UNTRUSTED",
]);

export async function saveStoreDomainRuleAction(formData: FormData) {
  await requireAdminUser();

  const previousHostname = formData.get("previousHostname");
  const hostname = formData.get("hostname");
  const trustLevel = formData.get("trustLevel");
  const note = formData.get("note");
  const isActive = formData.get("isActive") === "on";

  if (
    typeof hostname !== "string" ||
    typeof trustLevel !== "string" ||
    !allowedTrustLevels.has(trustLevel as StoreDomainRuleView["trustLevel"])
  ) {
    return;
  }

  await saveStoreDomainRule({
    previousHostname: typeof previousHostname === "string" ? previousHostname : undefined,
    hostname,
    trustLevel: trustLevel as StoreDomainRuleView["trustLevel"],
    note: typeof note === "string" ? note : undefined,
    isActive,
  });

  revalidatePath("/admin/pricing");
}

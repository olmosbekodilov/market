"use server";

import { revalidatePath } from "next/cache";
import { requireAdminUser } from "@/server/services/auth-service";
import { saveCategoryPricingRule } from "@/server/services/pricing-rule-service";

function parseInteger(value: FormDataEntryValue | null) {
  if (typeof value !== "string") {
    return null;
  }

  const parsed = Number(value);
  return Number.isInteger(parsed) ? parsed : null;
}

function parseRate(value: FormDataEntryValue | null) {
  if (typeof value !== "string") {
    return null;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export async function saveCategoryPricingRuleAction(formData: FormData) {
  await requireAdminUser();

  const categoryKey = formData.get("categoryKey");
  const defaultWeightGrams = parseInteger(formData.get("defaultWeightGrams"));
  const cargoPricePerKgUzs = parseInteger(formData.get("cargoPricePerKgUzs"));
  const serviceFeeRate = parseRate(formData.get("serviceFeeRate"));
  const riskRate = parseRate(formData.get("riskRate"));
  const deliveryMinDays = parseInteger(formData.get("deliveryMinDays"));
  const deliveryMaxDays = parseInteger(formData.get("deliveryMaxDays"));

  if (
    typeof categoryKey !== "string" ||
    defaultWeightGrams === null ||
    cargoPricePerKgUzs === null ||
    serviceFeeRate === null ||
    riskRate === null ||
    deliveryMinDays === null ||
    deliveryMaxDays === null
  ) {
    return;
  }

  await saveCategoryPricingRule({
    categoryKey: categoryKey as Parameters<typeof saveCategoryPricingRule>[0]["categoryKey"],
    defaultWeightGrams,
    cargoPricePerKgUzs,
    serviceFeeRate,
    riskRate,
    deliveryMinDays,
    deliveryMaxDays,
  });

  revalidatePath("/admin/pricing");
}

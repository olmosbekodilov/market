import type { ZodIssue } from "zod";
import type { RequestCategoryKey } from "@/features/link-requests/constants";
import { requestBatchFormSchema } from "@/features/link-requests/schema/request-link-schema";
import {
  initialLinkRequestFormState,
  type LinkRequestFormState,
  type RequestBatchFormValues,
} from "@/features/link-requests/types";
import type { AppLocale } from "@/i18n/config";
import { getTranslations } from "@/i18n/translations";
import { formatGrandTotalLabel, submitRequestBatchRecord } from "@/server/services/link-request-service";

function buildFieldErrors(issues: ZodIssue[]) {
  return issues.reduce<Record<string, string[]>>((errors, issue) => {
    const key = issue.path
      .map((segment) => (typeof segment === "symbol" ? String(segment) : segment))
      .join(".");

    if (!errors[key]) {
      errors[key] = [];
    }

    errors[key].push(issue.message);
    return errors;
  }, {});
}

export async function submitLinkRequestPayload(
  payload: RequestBatchFormValues,
  options?: {
    submissionKey?: string;
    locale?: AppLocale;
    userId?: string;
  },
): Promise<LinkRequestFormState> {
  const locale = options?.locale ?? "en";
  const t = getTranslations(locale);
  const result = requestBatchFormSchema.safeParse(payload);

  if (!result.success) {
    return {
      status: "error",
      message: "Please fix the highlighted details so we can prepare an estimate for every item.",
      fieldErrors: buildFieldErrors(result.error.issues),
      values: {
        items: payload.items ?? initialLinkRequestFormState.values.items,
        batchNote: payload.batchNote ?? "",
      },
    };
  }

  const submission = await submitRequestBatchRecord({
    submissionKey: options?.submissionKey,
    userId: options?.userId,
    batchNote: result.data.batchNote || undefined,
    items: result.data.items.map((item) => ({
      sourceUrl: item.productUrl,
      productName: item.productName || undefined,
      storeName: item.storeName || undefined,
      categoryKey: item.category as RequestCategoryKey,
      quantity: item.quantity,
      preferredSize: item.size || undefined,
      preferredColor: item.color || undefined,
      notes: item.notes || undefined,
    })),
  });

  return {
    status: "success",
    message: submission.persisted
      ? submission.analysisState === "pending"
        ? t.requestFeedback.pendingMessage
        : submission.reviewItems > 0 || submission.routedToChatItems > 0
          ? t.requestFeedback.partialMessage
          : t.requestFeedback.completedMessage
      : "The request structure is ready, but a database connection is still needed before batches can persist.",
    fieldErrors: {},
    values: result.data,
    summary: {
      batchId: submission.batchId,
      totalItems: result.data.items.length,
      grandTotalLabel: submission.persisted
        ? formatGrandTotalLabel(submission.grandTotalUzs, submission.analysisState, locale)
        : "Database setup needed",
      reviewItems: submission.reviewItems,
      routedToChatItems: submission.routedToChatItems,
      pendingItems: submission.pendingItems,
      estimatedItems: submission.estimatedItems,
      analysisState: submission.analysisState,
    },
  };
}

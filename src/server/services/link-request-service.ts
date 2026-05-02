import { createHash } from "node:crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import type { ContactChannel } from "@prisma/client";
import {
  requestItemStatuses,
  requestItemStatusTransitions,
  type RequestItemStatus,
} from "@/features/link-requests/constants.server";
import { type RequestCategoryKey } from "@/features/link-requests/constants";
import type { LinkRequestFormState } from "@/features/link-requests/types";
import type { AppLocale } from "@/i18n/config";
import { formatUzsAmount } from "@/i18n/format";
import { getTranslations } from "@/i18n/translations";
import { getDbClient } from "@/server/db/client";
import {
  createNotificationDeliveryRecord,
  createRequestMessageRecord,
  createOrReuseOrderPayment,
  createRequestBatch,
  finalizeRequestBatchForCustomerRecord,
  finalizeRequestBatchAnalysis,
  findRequestBatchBySubmissionKey,
  getNotificationDeliveryById,
  getPaymentById,
  getOrderByBatchId,
  getRequestBatchById,
  getRequestItemById,
  listOrdersByUser,
  markPaymentAsSucceeded,
  markNotificationDeliveryFailedRecord,
  markNotificationDeliverySentRecord,
  listRequestBatches,
  recordOrderMilestoneForItemStatus,
  refreshRequestBatchSummary,
  updatePaymentStatusRecord,
  updateRequestItemAdminFieldsRecord,
  updateRequestItemStatusRecord,
} from "@/server/repositories/link-request-repository";
import { getCategoryPricingProfile } from "@/server/services/pricing-rule-service";
import { analyzeProductLink, toDecimalOrNull } from "@/server/services/product-link-analyzer";
import {
  getConfiguredPaymentProvider,
  resolveCheckoutSession,
} from "@/server/services/payment-provider-service";
import { buildRequestEstimate } from "@/server/services/request-estimate-service";

const analysisPendingStatuses = new Set<RequestItemStatus>(["SUBMITTED", "ANALYZING"]);

export type SubmitRequestBatchInput = {
  userId?: string;
  submissionKey?: string;
  title?: string;
  batchNote?: string;
  items: Array<{
    sourceUrl: string;
    productName?: string;
    storeName?: string;
    categoryKey: RequestCategoryKey;
    quantity: number;
    preferredSize?: string;
    preferredColor?: string;
    notes?: string;
  }>;
};

export type RequestBatchSubmissionResult = {
  persisted: boolean;
  batchId?: string;
  grandTotalUzs: number | null;
  reviewItems: number;
  routedToChatItems: number;
  pendingItems: number;
  estimatedItems: number;
  analysisState: "pending" | "complete";
};

export type RequestBatchListItem = {
  id: string;
  title: string;
  status: string;
  totalItems: number;
  grandTotalUzs: number | null;
  itemsNeedingReviewCount: number;
  estimatedDeliveryMinDays: number | null;
  estimatedDeliveryMaxDays: number | null;
  submittedAt: Date;
  order: {
    id: string;
    referenceCode: string;
    status: string;
    totalAmountUzs: number | null;
    latestPayment: {
      id: string;
      status: string;
      paidAt: Date | null;
    } | null;
  } | null;
  items: Array<{
    id: string;
    title: string;
    store: string;
    categoryKey: string;
    quantity: number;
    status: string;
    confidence: string;
    trustLevel: string;
    estimatedTotalUzs: number | null;
  }>;
};

export type RequestBatchListResult = {
  connected: boolean;
  items: RequestBatchListItem[];
};

export type RequestBatchDetailItem = {
  id: string;
  userId: string | null;
  customer: {
    id: string;
    fullName: string;
    email: string | null;
    phone: string | null;
    telegramUsername: string | null;
    whatsappPhone: string | null;
    preferredLanguage: string;
    preferredContact: string;
    defaultAddress: {
      recipientName: string;
      phone: string;
      country: string;
      region: string;
      city: string;
      streetLine1: string;
      streetLine2: string | null;
      postalCode: string | null;
    } | null;
  } | null;
  title: string;
  batchNote: string | null;
  status: string;
  totalItems: number;
  grandTotalUzs: number | null;
  itemsNeedingReviewCount: number;
  estimatedDeliveryMinDays: number | null;
  estimatedDeliveryMaxDays: number | null;
  submittedAt: Date;
  items: Array<{
    id: string;
    sourceUrl: string;
    title: string;
    store: string;
    categoryKey: string;
    quantity: number;
    preferredSize: string | null;
    preferredColor: string | null;
    itemNote: string | null;
    detectedImageUrl: string | null;
    trustLevel: string;
    confidence: string;
    status: string;
    estimatedWeightGrams: number | null;
    estimatedTotalUzs: number | null;
    quotedTotalUzs: number | null;
    adminNotes: string | null;
    lastAnalyzedAt: Date | null;
    estimate: {
      sourceCurrency: string | null;
      sourcePriceAmount: number | null;
      exchangeRateToUzs: string | null;
      basePriceUzs: number | null;
      cargoFeeUzs: number | null;
      serviceFeeUzs: number | null;
      riskBufferUzs: number | null;
      finalTotalUzs: number | null;
      estimatedWeightGrams: number | null;
      confidence: string;
      deliveryMinDays: number | null;
      deliveryMaxDays: number | null;
      pricingNote: string | null;
    } | null;
  }>;
  messages: Array<{
    id: string;
    itemId: string | null;
    senderType: string;
    body: string;
    createdAt: Date;
  }>;
  notifications: Array<{
    id: string;
    channel: string;
    target: string;
    eventType: string;
    status: string;
    messageBody: string;
    failureReason: string | null;
    sentAt: Date | null;
    createdAt: Date;
  }>;
};

export type RequestBatchDetailResult = {
  connected: boolean;
  item: RequestBatchDetailItem | null;
};

export type OrderDetailSummary = {
  connected: boolean;
  item: {
    id: string;
    referenceCode: string;
    status: string;
    totalAmountUzs: number | null;
    paymentConfirmedAt: Date | null;
    purchasedAt: Date | null;
    deliveredAt: Date | null;
    createdAt: Date;
    payments: Array<{
      id: string;
      provider: string;
      status: string;
      amountUzs: number;
      currency: string;
      paidAt: Date | null;
      expiresAt: Date | null;
      failureReason: string | null;
      createdAt: Date;
    }>;
    timelineEvents: Array<{
      id: string;
      label: string;
      note: string | null;
      createdAt: Date;
    }>;
  } | null;
};

function getRequestFallbackCopy(locale: AppLocale = "en") {
  const t = getTranslations(locale);

  return {
    pendingTitle: t.dashboard.awaitingConfirmation,
    pendingStore: t.statuses.notDetected,
    conciergeCustomer: t.adminDetail.conciergeCustomer,
  };
}

export type CheckoutSessionDetail = {
  connected: boolean;
  item: {
    id: string;
    provider: string;
    status: string;
    amountUzs: number;
    currency: string;
    paidAt: Date | null;
    expiresAt: Date | null;
    failureReason: string | null;
    createdAt: Date;
    order: {
      id: string;
      batchId: string | null;
      referenceCode: string;
      status: string;
      totalAmountUzs: number | null;
    };
  } | null;
};

export type CustomerOrderListResult = {
  connected: boolean;
  items: Array<{
    id: string;
    batchId: string | null;
    referenceCode: string;
    status: string;
    totalAmountUzs: number | null;
    createdAt: Date;
    deliveredAt: Date | null;
  }>;
};

function formatBatchTitle(itemCount: number) {
  return itemCount === 1 ? "1-item sourcing request" : `${itemCount}-item sourcing request`;
}

async function enqueueBatchNotification(
  batch: RequestBatchDetailItem,
  input: {
    orderId?: string | null;
    eventType: string;
    messageBody: string;
  },
) {
  const db = getDbClient();

  if (!db || !batch.customer) {
    return;
  }

  const preferredContact = batch.customer.preferredContact as ContactChannel;
  const target =
    (preferredContact === "WHATSAPP" ? batch.customer.whatsappPhone : null) ||
    (preferredContact === "TELEGRAM" ? batch.customer.telegramUsername : null) ||
    (preferredContact === "PHONE" ? batch.customer.phone : null) ||
    batch.customer.email;

  if (!target) {
    return;
  }

  return createNotificationDeliveryRecord(db, {
    userId: batch.userId,
    batchId: batch.id,
    orderId: input.orderId ?? null,
    channel: preferredContact,
    target,
    eventType: input.eventType,
    messageBody: input.messageBody,
  });
}

async function attemptNotificationDelivery(notification: {
  channel: string;
  target: string;
  eventType: string;
  messageBody: string;
}) {
  if (!notification.target.trim()) {
    return { ok: false as const, reason: "Missing notification target." };
  }

  const mode = process.env.NOTIFICATION_DELIVERY_MODE ?? "mock";
  const webhookUrl = process.env.NOTIFICATION_WEBHOOK_URL;

  if (mode === "disabled") {
    return { ok: false as const, reason: "Notification delivery is disabled." };
  }

  if (webhookUrl) {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        channel: notification.channel,
        target: notification.target,
        eventType: notification.eventType,
        messageBody: notification.messageBody,
      }),
    });

    if (!response.ok) {
      return {
        ok: false as const,
        reason: `Provider webhook returned ${response.status}.`,
      };
    }

    return { ok: true as const };
  }

  return { ok: true as const };
}

function revalidateBatchSurfaces(batchId: string) {
  revalidatePath("/admin");
  revalidatePath(`/admin/request/${batchId}`);
  revalidatePath("/admin/pricing");
  revalidatePath("/admin/requests");
  revalidatePath(`/admin/requests/${batchId}`);
  revalidatePath("/dashboard");
  revalidatePath(`/request/${batchId}/status`);
  revalidatePath(`/requests/${batchId}`);
  revalidatePath(`/order/${batchId}`);
}

function formatGrandTotalLabel(
  value: number | null,
  analysisState: "pending" | "complete",
  locale: AppLocale = "en",
) {
  const t = getTranslations(locale);

  if (analysisState === "pending") {
    return t.requestFeedback.pendingMessage;
  }

  if (value === null) {
    return t.requestFeedback.pendingGrandTotal;
  }

  return formatUzsAmount(value, locale);
}

function normalizeSourceUrl(sourceUrl: string) {
  try {
    const url = new URL(sourceUrl);
    url.hash = "";
    url.hostname = url.hostname.toLowerCase();
    url.searchParams.sort();

    const normalizedPath = url.pathname.endsWith("/")
      ? url.pathname.slice(0, -1)
      : url.pathname;

    return `${url.origin.toLowerCase()}${normalizedPath}${url.search}`;
  } catch {
    return sourceUrl.trim();
  }
}

function buildRequestFingerprint(input: SubmitRequestBatchInput) {
  const normalizedPayload = {
    batchNote: input.batchNote?.trim() ?? "",
    items: input.items.map((item) => ({
      sourceUrl: normalizeSourceUrl(item.sourceUrl),
      productName: item.productName?.trim() ?? "",
      storeName: item.storeName?.trim() ?? "",
      categoryKey: item.categoryKey,
      quantity: item.quantity,
      preferredSize: item.preferredSize?.trim() ?? "",
      preferredColor: item.preferredColor?.trim() ?? "",
      notes: item.notes?.trim() ?? "",
    })),
  };

  return createHash("sha256").update(JSON.stringify(normalizedPayload)).digest("hex");
}

function summarizeBatchForCustomer(detail: RequestBatchDetailItem): RequestBatchSubmissionResult {
  const pendingItems = detail.items.filter((item) =>
    analysisPendingStatuses.has(item.status as RequestItemStatus),
  ).length;
  const reviewItems = detail.items.filter(
    (item) => item.status === "NEEDS_CHAT" || item.status === "ADMIN_REVIEW",
  ).length;
  const analysisState: "pending" | "complete" = pendingItems > 0 ? "pending" : "complete";
  const estimatedItems = detail.items.filter((item) => item.estimatedTotalUzs !== null).length;

  return {
    persisted: true,
    batchId: detail.id,
    grandTotalUzs: analysisState === "complete" ? detail.grandTotalUzs : null,
    reviewItems,
    routedToChatItems: detail.items.filter((item) => item.status === "NEEDS_CHAT").length,
    pendingItems,
    estimatedItems,
    analysisState,
  };
}

function toFormState(
  detail: RequestBatchDetailItem,
  values: LinkRequestFormState["values"],
  locale: AppLocale = "en",
): LinkRequestFormState {
  const t = getTranslations(locale);
  const summary = summarizeBatchForCustomer(detail);

  return {
    status: "success",
    message:
      summary.analysisState === "pending"
        ? t.requestFeedback.pendingMessage
        : summary.reviewItems > 0
          ? t.requestFeedback.partialMessage
          : t.requestFeedback.completedMessage,
    fieldErrors: {},
    values,
    summary: {
      batchId: summary.batchId,
      totalItems: detail.totalItems,
      grandTotalLabel: formatGrandTotalLabel(summary.grandTotalUzs, summary.analysisState, locale),
      reviewItems: summary.reviewItems,
      routedToChatItems: summary.routedToChatItems,
      pendingItems: summary.pendingItems,
      estimatedItems: summary.estimatedItems,
      analysisState: summary.analysisState,
    },
  };
}

async function processRequestBatchAnalysis(batchId: string) {
  const db = getDbClient();

  if (!db) {
    return;
  }

  const detail = await getLinkRequestDetail(batchId);

  if (!detail.connected || !detail.item) {
    return;
  }

  const analyzedItems = await Promise.all(
    detail.item.items.map(async (item) => {
      const analysis = await analyzeProductLink(item.sourceUrl);
      const pricingProfile = await getCategoryPricingProfile(
        item.categoryKey as RequestCategoryKey,
      );
      const estimate = buildRequestEstimate({
        categoryKey: item.categoryKey as RequestCategoryKey,
        quantity: item.quantity,
        sourcePrice: {
          currency: analysis.sourceCurrency,
          amount: analysis.sourcePriceAmount,
        },
        pricingProfile,
      });
      const hasAutoEstimate = estimate.finalTotalUzs !== null;
      const needsChat = analysis.trustLevel === "UNTRUSTED" || !hasAutoEstimate;

      return {
        id: item.id,
        detectedStoreName: analysis.storeName || item.store,
        detectedProductName: analysis.productName || item.title,
        detectedImageUrl: analysis.imageUrl ?? undefined,
        trustLevel: analysis.trustLevel,
        confidence: analysis.confidence,
        status: needsChat ? "NEEDS_CHAT" : "ESTIMATED",
        estimatedWeightGrams: estimate.estimatedWeightGrams,
        estimatedTotalUzs: estimate.finalTotalUzs,
        lastAnalyzedAt: new Date(),
        estimate: {
          sourceCurrency: analysis.sourceCurrency ?? undefined,
          sourcePriceAmount: toDecimalOrNull(analysis.sourcePriceAmount),
          exchangeRateToUzs: estimate.exchangeRateToUzs,
          basePriceUzs: estimate.basePriceUzs,
          cargoFeeUzs: estimate.cargoFeeUzs,
          serviceFeeUzs: estimate.serviceFeeUzs,
          riskBufferUzs: estimate.riskBufferUzs,
          finalTotalUzs: estimate.finalTotalUzs,
          estimatedWeightGrams: estimate.estimatedWeightGrams,
          confidence: analysis.confidence,
          deliveryMinDays: estimate.deliveryMinDays,
          deliveryMaxDays: estimate.deliveryMaxDays,
          pricingNote: `${analysis.pricingNote} ${estimate.pricingNote}`.trim() || undefined,
        },
        systemMessage: needsChat
          ? analysis.trustLevel === "UNTRUSTED"
            ? "We could not trust this link as an official product page. Please share an official store link in chat if you have one, and our team will verify the item."
            : "We reached the page, but could not confidently extract the live product price. Please continue in chat and our team will confirm the item quickly."
          : null,
      } as const;
    }),
  );

  const allItemsEstimated = analyzedItems.every((item) => item.estimatedTotalUzs !== null);
  const grandTotalUzs = allItemsEstimated
    ? analyzedItems.reduce((sum, item) => sum + (item.estimatedTotalUzs ?? 0), 0)
    : null;
  const reviewItems = analyzedItems.filter((item) => item.status === "NEEDS_CHAT").length;
  const estimatedDeliveryMinDays = analyzedItems.length
    ? Math.min(...analyzedItems.map((item) => item.estimate.deliveryMinDays ?? 999))
    : null;
  const estimatedDeliveryMaxDays = analyzedItems.length
    ? Math.max(...analyzedItems.map((item) => item.estimate.deliveryMaxDays ?? 0))
    : null;

  await finalizeRequestBatchAnalysis(db, {
    batchId,
    batchStatus: "IN_REVIEW",
    grandTotalUzs,
    itemsNeedingReviewCount: reviewItems,
    estimatedDeliveryMinDays,
    estimatedDeliveryMaxDays,
    items: analyzedItems.map((item) => ({
      id: item.id,
      detectedStoreName: item.detectedStoreName,
      detectedProductName: item.detectedProductName,
      detectedImageUrl: item.detectedImageUrl,
      trustLevel: item.trustLevel,
      confidence: item.confidence,
      status: item.status,
      estimatedWeightGrams: item.estimatedWeightGrams,
      estimatedTotalUzs: item.estimatedTotalUzs,
      lastAnalyzedAt: item.lastAnalyzedAt,
      estimate: item.estimate,
    })),
    systemMessages: analyzedItems.flatMap((item) =>
      item.systemMessage
        ? [
            {
              itemId: item.id,
              body: item.systemMessage,
            },
          ]
        : [],
    ),
  });

  revalidateBatchSurfaces(batchId);
}

function scheduleRequestBatchAnalysis(batchId: string) {
  setTimeout(() => {
    void processRequestBatchAnalysis(batchId).catch((error) => {
      console.error("request batch analysis failed", error);
    });
  }, 0);
}

export async function submitRequestBatchRecord(
  input: SubmitRequestBatchInput,
): Promise<RequestBatchSubmissionResult> {
  const db = getDbClient();

  if (!db) {
    return {
      persisted: false,
      grandTotalUzs: null,
      reviewItems: input.items.length,
      routedToChatItems: 0,
      pendingItems: input.items.length,
      estimatedItems: 0,
      analysisState: "pending",
    };
  }

  if (input.submissionKey) {
    const existingBatch = await findRequestBatchBySubmissionKey(db, input.submissionKey);

    if (existingBatch) {
      const existingDetail = await getLinkRequestDetail(existingBatch.id);

      if (existingDetail.connected && existingDetail.item) {
        return summarizeBatchForCustomer(existingDetail.item);
      }
    }
  }

  let batch;

  try {
    batch = await createRequestBatch(db, {
      userId: input.userId,
      submissionKey: input.submissionKey,
      requestFingerprint: buildRequestFingerprint(input),
      title: input.title || formatBatchTitle(input.items.length),
      batchNote: input.batchNote,
      batchStatus: "SUBMITTED",
      grandTotalUzs: null,
      itemsNeedingReviewCount: 0,
      estimatedDeliveryMinDays: null,
      estimatedDeliveryMaxDays: null,
      items: input.items.map((item) => ({
        sourceUrl: item.sourceUrl,
        requestedProductName: item.productName,
        requestedStoreName: item.storeName,
        categoryKey: item.categoryKey,
        quantity: item.quantity,
        preferredSize: item.preferredSize,
        preferredColor: item.preferredColor,
        itemNote: item.notes,
        trustLevel: "UNKNOWN",
        confidence: "UNKNOWN",
        status: "ANALYZING",
      })),
    });
  } catch (error) {
    if (
      input.submissionKey &&
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      const existingBatch = await findRequestBatchBySubmissionKey(db, input.submissionKey);

      if (existingBatch) {
        const existingDetail = await getLinkRequestDetail(existingBatch.id);

        if (existingDetail.connected && existingDetail.item) {
          return summarizeBatchForCustomer(existingDetail.item);
        }
      }
    }

    throw error;
  }

  scheduleRequestBatchAnalysis(batch.id);

  return {
    persisted: true,
    batchId: batch.id,
    grandTotalUzs: null,
    reviewItems: 0,
    routedToChatItems: 0,
    pendingItems: input.items.length,
    estimatedItems: 0,
    analysisState: "pending",
  };
}

export async function getRequestBatchCustomerState(
  batchId: string,
  values: LinkRequestFormState["values"],
  locale: AppLocale = "en",
): Promise<LinkRequestFormState | null> {
  const detail = await getLinkRequestDetail(batchId);

  if (!detail.connected || !detail.item) {
    return null;
  }

  return toFormState(detail.item, values, locale);
}

export async function getLinkRequestList(
  userId?: string,
  locale: AppLocale = "en",
): Promise<RequestBatchListResult> {
  const db = getDbClient();
  const fallbackCopy = getRequestFallbackCopy(locale);

  if (!db) {
    return {
      connected: false,
      items: [],
    };
  }

  try {
    const items = await listRequestBatches(db, userId);

    return {
      connected: true,
      items: items.map((batch) => ({
        id: batch.id,
        title: batch.title ?? formatBatchTitle(batch.totalItems),
        status: batch.status,
        totalItems: batch.totalItems,
        grandTotalUzs: batch.grandTotalUzs,
        itemsNeedingReviewCount: batch.itemsNeedingReviewCount,
        estimatedDeliveryMinDays: batch.estimatedDeliveryMinDays,
        estimatedDeliveryMaxDays: batch.estimatedDeliveryMaxDays,
        submittedAt: batch.submittedAt,
        order: batch.orders[0]
          ? {
              id: batch.orders[0].id,
              referenceCode: batch.orders[0].referenceCode,
              status: batch.orders[0].status,
              totalAmountUzs: batch.orders[0].totalAmountUzs,
              latestPayment: batch.orders[0].payments[0]
                ? {
                    id: batch.orders[0].payments[0].id,
                    status: batch.orders[0].payments[0].status,
                    paidAt: batch.orders[0].payments[0].paidAt,
                  }
                : null,
            }
          : null,
        items: batch.items.map((item) => ({
          id: item.id,
          title:
            item.detectedProductName ??
            item.requestedProductName ??
            fallbackCopy.pendingTitle,
          store: item.detectedStoreName ?? item.requestedStoreName ?? fallbackCopy.pendingStore,
          categoryKey: item.categoryKey,
          quantity: item.quantity,
          status: item.status,
          confidence: item.confidence,
          trustLevel: item.trustLevel,
          estimatedTotalUzs: item.estimatedTotalUzs,
        })),
      })),
    };
  } catch {
    return {
      connected: false,
      items: [],
    };
  }
}

export async function getLinkRequestDetail(
  batchId: string,
  userId?: string,
  locale: AppLocale = "en",
): Promise<RequestBatchDetailResult> {
  const db = getDbClient();
  const fallbackCopy = getRequestFallbackCopy(locale);

  if (!db) {
    return {
      connected: false,
      item: null,
    };
  }

  try {
    const batch = await getRequestBatchById(db, batchId, userId);

    if (!batch) {
      return {
        connected: true,
        item: null,
      };
    }

    return {
      connected: true,
      item: {
        id: batch.id,
        userId: batch.userId,
        customer: batch.user
          ? {
              id: batch.user.id,
              fullName:
                [batch.user.firstName, batch.user.lastName].filter(Boolean).join(" ").trim() ||
                fallbackCopy.conciergeCustomer,
              email: batch.user.email,
              phone: batch.user.phone,
              telegramUsername: batch.user.telegramUsername,
              whatsappPhone: batch.user.whatsappPhone,
              preferredLanguage: batch.user.preferredLanguage,
              preferredContact: batch.user.preferredContact,
              defaultAddress: batch.user.addresses[0] ?? null,
            }
          : null,
        title: batch.title ?? formatBatchTitle(batch.totalItems),
        batchNote: batch.batchNote,
        status: batch.status,
        totalItems: batch.totalItems,
        grandTotalUzs: batch.grandTotalUzs,
        itemsNeedingReviewCount: batch.itemsNeedingReviewCount,
        estimatedDeliveryMinDays: batch.estimatedDeliveryMinDays,
        estimatedDeliveryMaxDays: batch.estimatedDeliveryMaxDays,
        submittedAt: batch.submittedAt,
        items: batch.items.map((item) => ({
          id: item.id,
          sourceUrl: item.sourceUrl,
          title:
            item.detectedProductName ??
            item.requestedProductName ??
            fallbackCopy.pendingTitle,
          store: item.detectedStoreName ?? item.requestedStoreName ?? fallbackCopy.pendingStore,
          categoryKey: item.categoryKey,
          quantity: item.quantity,
          preferredSize: item.preferredSize,
          preferredColor: item.preferredColor,
          itemNote: item.itemNote,
          detectedImageUrl: item.detectedImageUrl,
          trustLevel: item.trustLevel,
          confidence: item.confidence,
          status: item.status,
          estimatedWeightGrams: item.estimatedWeightGrams,
          estimatedTotalUzs: item.estimatedTotalUzs,
          quotedTotalUzs: item.quotedTotalUzs,
          adminNotes: item.adminNotes,
          lastAnalyzedAt: item.lastAnalyzedAt,
          estimate: item.estimate
            ? {
                sourceCurrency: item.estimate.sourceCurrency,
                sourcePriceAmount: item.estimate.sourcePriceAmount
                  ? Number(item.estimate.sourcePriceAmount)
                  : null,
                exchangeRateToUzs: item.estimate.exchangeRateToUzs?.toString() ?? null,
                basePriceUzs: item.estimate.basePriceUzs,
                cargoFeeUzs: item.estimate.cargoFeeUzs,
                serviceFeeUzs: item.estimate.serviceFeeUzs,
                riskBufferUzs: item.estimate.riskBufferUzs,
                finalTotalUzs: item.estimate.finalTotalUzs,
                estimatedWeightGrams: item.estimate.estimatedWeightGrams,
                confidence: item.estimate.confidence,
                deliveryMinDays: item.estimate.deliveryMinDays,
                deliveryMaxDays: item.estimate.deliveryMaxDays,
                pricingNote: item.estimate.pricingNote,
              }
            : null,
        })),
        messages: batch.messages,
        notifications: batch.notifications.map((notification) => ({
          id: notification.id,
          channel: notification.channel,
          target: notification.target,
          eventType: notification.eventType,
          status: notification.status,
          messageBody: notification.messageBody,
          failureReason: notification.failureReason,
          sentAt: notification.sentAt,
          createdAt: notification.createdAt,
        })),
      },
    };
  } catch {
    return {
      connected: false,
      item: null,
    };
  }
}

export async function getOrderDetailByBatchId(
  batchId: string,
  userId?: string,
): Promise<OrderDetailSummary> {
  const db = getDbClient();

  if (!db) {
    return {
      connected: false,
      item: null,
    };
  }

  try {
    const order = await getOrderByBatchId(db, batchId, userId);

    if (!order) {
      return {
        connected: true,
        item: null,
      };
    }

    return {
      connected: true,
      item: order,
    };
  } catch {
    return {
      connected: false,
      item: null,
    };
  }
}

export async function getCustomerOrders(userId: string): Promise<CustomerOrderListResult> {
  const db = getDbClient();

  if (!db) {
    return {
      connected: false,
      items: [],
    };
  }

  try {
    const orders = await listOrdersByUser(db, userId);

    return {
      connected: true,
      items: orders,
    };
  } catch {
    return {
      connected: false,
      items: [],
    };
  }
}

export async function getCheckoutSessionDetail(
  paymentId: string,
  userId: string,
): Promise<CheckoutSessionDetail> {
  const db = getDbClient();

  if (!db) {
    return { connected: false, item: null };
  }

  try {
    const payment = await getPaymentById(db, paymentId, userId);

    if (!payment) {
      return { connected: true, item: null };
    }

    return {
      connected: true,
      item: payment,
    };
  } catch {
    return { connected: false, item: null };
  }
}

export async function startOrderPaymentCheckout(batchId: string, userId: string) {
  const db = getDbClient();

  if (!db) {
    throw new Error("Database connection is unavailable.");
  }

  const order = await getOrderByBatchId(db, batchId, userId);

  if (!order || order.totalAmountUzs === null) {
    throw new Error("Order is not ready for payment.");
  }

  const payment = await createOrReuseOrderPayment(db, {
    orderId: order.id,
    amountUzs: order.totalAmountUzs,
    provider: getConfiguredPaymentProvider(),
  });

  revalidateBatchSurfaces(batchId);
  const provider = getConfiguredPaymentProvider();
  const session = resolveCheckoutSession(provider, {
    paymentId: payment.id,
  });

  if (session.mode === "redirect") {
    redirect(session.url);
  }

  redirect(`/checkout/${payment.id}`);
}

export async function completeMockPayment(paymentId: string, userId: string) {
  const db = getDbClient();

  if (!db) {
    return { persisted: false as const, batchId: null };
  }

  const payment = await getPaymentById(db, paymentId, userId);

  if (!payment) {
    return { persisted: false as const, batchId: null };
  }

  const result = await markPaymentAsSucceeded(db, paymentId);

  if (!result) {
    return { persisted: false as const, batchId: null };
  }

  if (result.batchId) {
    revalidateBatchSurfaces(result.batchId);
  }

  return { persisted: true as const, batchId: result.batchId };
}

export async function updateMockPaymentStatus(
  paymentId: string,
  userId: string,
  nextStatus: "FAILED" | "EXPIRED" | "CANCELED" | "REFUNDED",
) {
  const db = getDbClient();

  if (!db) {
    return { persisted: false as const, batchId: null };
  }

  const payment = await getPaymentById(db, paymentId, userId);

  if (!payment) {
    return { persisted: false as const, batchId: null };
  }

  const reasonMap = {
    FAILED: "The sandbox provider reported that the payment attempt failed.",
    EXPIRED: "The sandbox checkout session expired before confirmation.",
    CANCELED: "The sandbox checkout was canceled before payment confirmation.",
    REFUNDED: "The sandbox provider marked the payment as refunded.",
  } as const;

  const result = await updatePaymentStatusRecord(db, paymentId, nextStatus, reasonMap[nextStatus]);

  if (!result) {
    return { persisted: false as const, batchId: null };
  }

  if (result.batchId) {
    revalidateBatchSurfaces(result.batchId);
  }

  return { persisted: true as const, batchId: result.batchId };
}

export async function confirmPaymentByWebhook(paymentId: string) {
  const db = getDbClient();

  if (!db) {
    return { persisted: false as const, batchId: null };
  }

  const result = await markPaymentAsSucceeded(db, paymentId);

  if (!result) {
    return { persisted: false as const, batchId: null };
  }

  if (result.batchId) {
    const detail = await getLinkRequestDetail(result.batchId);
    const order = await getOrderDetailByBatchId(result.batchId);

    if (detail.connected && detail.item) {
      const queued = await enqueueBatchNotification(detail.item, {
        orderId: order.connected ? order.item?.id ?? null : null,
        eventType: "PAYMENT_CONFIRMED",
        messageBody:
          "We received your payment successfully. Your order is now moving into purchase and shipping operations.",
      });

      if (queued?.id) {
        await sendQueuedNotification(queued.id);
      }
    }

    revalidateBatchSurfaces(result.batchId);
  }

  return { persisted: true as const, batchId: result.batchId };
}

export async function updatePaymentByWebhookStatus(
  paymentId: string,
  status: "FAILED" | "EXPIRED" | "CANCELED" | "REFUNDED",
) {
  const db = getDbClient();

  if (!db) {
    return { persisted: false as const, batchId: null };
  }

  const reasonMap = {
    FAILED: "The payment provider reported a failed payment attempt.",
    EXPIRED: "The payment provider reported that the checkout session expired.",
    CANCELED: "The payment provider reported that the customer canceled the payment.",
    REFUNDED: "The payment provider reported that the payment was refunded.",
  } as const;

  const result = await updatePaymentStatusRecord(db, paymentId, status, reasonMap[status]);

  if (!result) {
    return { persisted: false as const, batchId: null };
  }

  if (result.batchId) {
    revalidateBatchSurfaces(result.batchId);
  }

  return { persisted: true as const, batchId: result.batchId };
}

export async function updateLinkRequestStatus(itemId: string, nextStatus: string) {
  const parsedNextStatus = nextStatus as RequestItemStatus;

  if (!requestItemStatuses.includes(parsedNextStatus)) {
    throw new Error("Unsupported request item status.");
  }

  const db = getDbClient();

  if (!db) {
    return {
      persisted: false,
    };
  }

  try {
    const current = await getRequestItemById(db, itemId);

    if (!current) {
      throw new Error("Request item not found.");
    }

    const allowedTransitions = requestItemStatusTransitions[
      current.status as RequestItemStatus
    ] as readonly RequestItemStatus[];

    if (!allowedTransitions.includes(parsedNextStatus)) {
      throw new Error("Invalid item status transition.");
    }

    const updated = await updateRequestItemStatusRecord(db, itemId, parsedNextStatus);
    const itemTitle =
      current.detectedProductName ??
      current.requestedProductName ??
      "The item";

    await recordOrderMilestoneForItemStatus(db, {
      batchId: updated.batchId,
      itemTitle,
      status: parsedNextStatus,
    });
    await refreshRequestBatchSummary(db, updated.batchId);
    revalidateBatchSurfaces(updated.batchId);

    return {
      persisted: true,
    };
  } catch {
    return {
      persisted: false,
    };
  }
}

export async function saveLinkRequestAdminFields(
  itemId: string,
  input: {
    quotedTotalUzs: string;
    estimatedWeightGrams: string;
    adminNotes: string;
  },
) {
  const db = getDbClient();

  if (!db) {
    return {
      persisted: false,
    };
  }

  const parsedQuotedTotal =
    input.quotedTotalUzs.trim() === "" ? null : Number(input.quotedTotalUzs.trim());
  const parsedWeight =
    input.estimatedWeightGrams.trim() === "" ? null : Number(input.estimatedWeightGrams.trim());

  if (
    (parsedQuotedTotal !== null &&
      (!Number.isInteger(parsedQuotedTotal) || parsedQuotedTotal < 0)) ||
    (parsedWeight !== null && (!Number.isInteger(parsedWeight) || parsedWeight <= 0))
  ) {
    return {
      persisted: false,
    };
  }

  try {
    const updated = await updateRequestItemAdminFieldsRecord(db, itemId, {
      quotedTotalUzs: parsedQuotedTotal,
      estimatedWeightGrams: parsedWeight,
      adminNotes: input.adminNotes.trim() || null,
    });
    await refreshRequestBatchSummary(db, updated.batchId);
    revalidateBatchSurfaces(updated.batchId);

    return {
      persisted: true,
    };
  } catch {
    return {
      persisted: false,
    };
  }
}

export async function addCustomerRequestMessage(batchId: string, userId: string, body: string) {
  const db = getDbClient();

  if (!db) {
    return { persisted: false };
  }

  const trimmedBody = body.trim();

  if (!trimmedBody) {
    return { persisted: false };
  }

  const batch = await getRequestBatchById(db, batchId, userId);

  if (!batch) {
    return { persisted: false };
  }

  await createRequestMessageRecord(db, {
    batchId,
    senderType: "CUSTOMER",
    body: trimmedBody,
  });

  revalidateBatchSurfaces(batchId);

  return { persisted: true };
}

export async function addAdminRequestMessage(batchId: string, body: string) {
  const db = getDbClient();

  if (!db) {
    return { persisted: false };
  }

  const trimmedBody = body.trim();

  if (!trimmedBody) {
    return { persisted: false };
  }

  const batch = await getRequestBatchById(db, batchId);

  if (!batch) {
    return { persisted: false };
  }

  await createRequestMessageRecord(db, {
    batchId,
    senderType: "ADMIN",
    body: trimmedBody,
  });

  revalidateBatchSurfaces(batchId);

  return { persisted: true };
}

export async function finalizeRequestBatchForCustomer(batchId: string) {
  const db = getDbClient();

  if (!db) {
    return { persisted: false as const, reason: "db_unavailable" as const };
  }

  const result = await finalizeRequestBatchForCustomerRecord(db, batchId);

  if (!result) {
    return { persisted: false as const, reason: "not_found" as const };
  }

  if (!result.ok) {
    return { persisted: false as const, reason: "analysis_pending" as const };
  }

  const detail = await getLinkRequestDetail(batchId);
  const order = await getOrderDetailByBatchId(batchId);

  if (detail.connected && detail.item) {
    const queued = await enqueueBatchNotification(detail.item, {
      orderId: order.connected ? order.item?.id ?? null : null,
      eventType: "REQUEST_FINALIZED",
      messageBody:
        "Your Atelier Eight request has been finalized. Please review the confirmed total and continue to payment when ready.",
    });

    if (queued?.id) {
      await sendQueuedNotification(queued.id);
    }
  }

  await refreshRequestBatchSummary(db, batchId);
  revalidateBatchSurfaces(batchId);

  return { persisted: true as const };
}

export async function sendQueuedNotification(notificationId: string) {
  const db = getDbClient();

  if (!db) {
    return { persisted: false as const, reason: "db_unavailable" as const };
  }

  const notification = await getNotificationDeliveryById(db, notificationId);

  if (!notification) {
    return { persisted: false as const, reason: "not_found" as const };
  }

  if (notification.status === "SENT") {
    return { persisted: true as const, batchId: notification.batchId };
  }

  const deliveryResult = await attemptNotificationDelivery(notification);

  if (!deliveryResult.ok) {
    return failQueuedNotification(notificationId, deliveryResult.reason);
  }

  const updated = await markNotificationDeliverySentRecord(db, notificationId);

  if (updated.batchId) {
    await createRequestMessageRecord(db, {
      batchId: updated.batchId,
      senderType: "SYSTEM",
      body: `Notification sent via ${notification.channel} for ${notification.eventType}.`,
    });
    revalidateBatchSurfaces(updated.batchId);
  }

  return { persisted: true as const, batchId: updated.batchId };
}

export async function failQueuedNotification(notificationId: string, reason?: string) {
  const db = getDbClient();

  if (!db) {
    return { persisted: false as const, reason: "db_unavailable" as const };
  }

  const notification = await getNotificationDeliveryById(db, notificationId);

  if (!notification) {
    return { persisted: false as const, reason: "not_found" as const };
  }

  const failureReason = reason?.trim() || "Delivery requires manual follow-up.";
  const updated = await markNotificationDeliveryFailedRecord(db, notificationId, failureReason);

  if (updated.batchId) {
    await createRequestMessageRecord(db, {
      batchId: updated.batchId,
      senderType: "SYSTEM",
      body: `Notification delivery failed for ${notification.eventType}. Reason: ${failureReason}`,
    });
    revalidateBatchSurfaces(updated.batchId);
  }

  return { persisted: true as const, batchId: updated.batchId };
}

export async function sendBatchNotifications(batchId: string) {
  const detail = await getLinkRequestDetail(batchId);

  if (!detail.connected || !detail.item) {
    return { persisted: false as const, reason: "not_found" as const };
  }

  const deliverableNotifications = detail.item.notifications.filter(
    (notification) => notification.status !== "SENT",
  );

  for (const notification of deliverableNotifications) {
    await sendQueuedNotification(notification.id);
  }

  return {
    persisted: true as const,
    deliveredCount: deliverableNotifications.length,
  };
}

export { formatGrandTotalLabel };

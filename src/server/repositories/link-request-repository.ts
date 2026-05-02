import type {
  ContactChannel,
  EstimateConfidence,
  LinkTrustLevel,
  PaymentProvider,
  Prisma,
  PrismaClient,
  RequestBatchStatus,
  RequestItemStatus,
} from "@prisma/client";

type DbClient = PrismaClient | Prisma.TransactionClient;

const reviewStatuses: RequestItemStatus[] = ["NEEDS_CHAT", "ADMIN_REVIEW"];
const pendingStatuses: RequestItemStatus[] = ["SUBMITTED", "ANALYZING"];
const awaitingCustomerStatuses: RequestItemStatus[] = ["ESTIMATED"];
const confirmedStatuses: RequestItemStatus[] = ["CONFIRMED"];
const fulfilmentStatuses: RequestItemStatus[] = ["PURCHASED", "IN_CARGO", "ARRIVED", "DELIVERED"];
const closedStatuses: RequestItemStatus[] = ["REJECTED", "CANCELLED"];

function buildOrderReferenceCode(batchId: string) {
  return `AE-${batchId.slice(0, 8).toUpperCase()}`;
}

function getOrderMilestoneForItemStatus(status: RequestItemStatus) {
  switch (status) {
    case "PURCHASED":
      return {
        orderStatus: "purchased",
        label: "Item purchased",
      };
    case "IN_CARGO":
      return {
        orderStatus: "in_cargo",
        label: "Package moved to cargo",
      };
    case "ARRIVED":
      return {
        orderStatus: "arrived",
        label: "Shipment arrived",
      };
    case "DELIVERED":
      return {
        orderStatus: "delivered",
        label: "Order delivered",
      };
    default:
      return null;
  }
}

function deriveBatchStatusFromItems(
  statuses: RequestItemStatus[],
): RequestBatchStatus {
  if (statuses.length === 0) {
    return "SUBMITTED";
  }

  if (statuses.every((status) => closedStatuses.includes(status))) {
    return "CANCELLED";
  }

  if (statuses.some((status) => fulfilmentStatuses.includes(status))) {
    return "CONTACTED";
  }

  if (statuses.some((status) => reviewStatuses.includes(status))) {
    return "IN_REVIEW";
  }

  if (statuses.some((status) => pendingStatuses.includes(status))) {
    return "SUBMITTED";
  }

  if (statuses.every((status) => confirmedStatuses.includes(status) || closedStatuses.includes(status))) {
    return "CONFIRMED";
  }

  if (
    statuses.every(
      (status) =>
        awaitingCustomerStatuses.includes(status) ||
        confirmedStatuses.includes(status) ||
        closedStatuses.includes(status),
    )
  ) {
    return "AWAITING_CUSTOMER";
  }

  return "IN_REVIEW";
}

export type CreateRequestBatchInput = {
  userId?: string;
  submissionKey?: string;
  requestFingerprint?: string;
  title?: string;
  batchNote?: string;
  preferredContactChannel?: ContactChannel;
  batchStatus?: RequestBatchStatus;
  grandTotalUzs?: number | null;
  itemsNeedingReviewCount: number;
  estimatedDeliveryMinDays?: number | null;
  estimatedDeliveryMaxDays?: number | null;
  items: Array<{
    sourceUrl: string;
    requestedProductName?: string;
    requestedStoreName?: string;
    categoryKey: string;
    quantity: number;
    preferredSize?: string;
    preferredColor?: string;
    itemNote?: string;
    detectedStoreName?: string;
    detectedProductName?: string;
    detectedImageUrl?: string;
    trustLevel: LinkTrustLevel;
    confidence: EstimateConfidence;
    status: RequestItemStatus;
    estimatedWeightGrams?: number | null;
    estimatedTotalUzs?: number | null;
    adminNotes?: string | null;
    lastAnalyzedAt?: Date | null;
    estimate?: {
      sourceCurrency?: string | null;
      sourcePriceAmount?: Prisma.Decimal | null;
      exchangeRateToUzs?: Prisma.Decimal | null;
      basePriceUzs?: number | null;
      cargoFeeUzs?: number | null;
      serviceFeeUzs?: number | null;
      riskBufferUzs?: number | null;
      finalTotalUzs?: number | null;
      estimatedWeightGrams?: number | null;
      confidence: EstimateConfidence;
      deliveryMinDays?: number | null;
      deliveryMaxDays?: number | null;
      pricingNote?: string | null;
    };
  }>;
};

export type FinalizeRequestBatchAnalysisInput = {
  batchId: string;
  batchStatus: RequestBatchStatus;
  grandTotalUzs: number | null;
  itemsNeedingReviewCount: number;
  estimatedDeliveryMinDays: number | null;
  estimatedDeliveryMaxDays: number | null;
  items: Array<{
    id: string;
    detectedStoreName?: string;
    detectedProductName?: string;
    detectedImageUrl?: string;
    trustLevel: LinkTrustLevel;
    confidence: EstimateConfidence;
    status: RequestItemStatus;
    estimatedWeightGrams?: number | null;
    estimatedTotalUzs?: number | null;
    lastAnalyzedAt: Date;
    estimate: {
      sourceCurrency?: string | null;
      sourcePriceAmount?: Prisma.Decimal | null;
      exchangeRateToUzs?: Prisma.Decimal | null;
      basePriceUzs?: number | null;
      cargoFeeUzs?: number | null;
      serviceFeeUzs?: number | null;
      riskBufferUzs?: number | null;
      finalTotalUzs?: number | null;
      estimatedWeightGrams?: number | null;
      confidence: EstimateConfidence;
      deliveryMinDays?: number | null;
      deliveryMaxDays?: number | null;
      pricingNote?: string | null;
    };
  }>;
  systemMessages: Array<{
    itemId: string;
    body: string;
  }>;
};

export async function findRequestBatchBySubmissionKey(db: DbClient, submissionKey: string) {
  return db.requestBatch.findUnique({
    where: {
      submissionKey,
    },
    select: {
      id: true,
    },
  });
}

export async function createRequestBatch(db: PrismaClient, input: CreateRequestBatchInput) {
  return db.$transaction(async (tx) => {
    const batch = await tx.requestBatch.create({
      data: {
        submissionKey: input.submissionKey,
        userId: input.userId,
        requestFingerprint: input.requestFingerprint,
        title: input.title,
        batchNote: input.batchNote,
        preferredContactChannel: input.preferredContactChannel,
        status: input.batchStatus ?? "SUBMITTED",
        totalItems: input.items.length,
        grandTotalUzs: input.grandTotalUzs,
        itemsNeedingReviewCount: input.itemsNeedingReviewCount,
        estimatedDeliveryMinDays: input.estimatedDeliveryMinDays,
        estimatedDeliveryMaxDays: input.estimatedDeliveryMaxDays,
        items: {
          create: input.items.map((item) => ({
            sourceUrl: item.sourceUrl,
            requestedProductName: item.requestedProductName,
            requestedStoreName: item.requestedStoreName,
            categoryKey: item.categoryKey,
            quantity: item.quantity,
            preferredSize: item.preferredSize,
            preferredColor: item.preferredColor,
            itemNote: item.itemNote,
            detectedStoreName: item.detectedStoreName,
            detectedProductName: item.detectedProductName,
            detectedImageUrl: item.detectedImageUrl,
            trustLevel: item.trustLevel,
            confidence: item.confidence,
            status: item.status,
            estimatedWeightGrams: item.estimatedWeightGrams,
            estimatedTotalUzs: item.estimatedTotalUzs,
            adminNotes: item.adminNotes,
            lastAnalyzedAt: item.lastAnalyzedAt,
            estimate: item.estimate
              ? {
                  create: item.estimate,
                }
              : undefined,
          })),
        },
      },
      include: {
        items: {
          select: {
            id: true,
          },
        },
      },
    });

    return batch;
  });
}

export async function finalizeRequestBatchAnalysis(
  db: PrismaClient,
  input: FinalizeRequestBatchAnalysisInput,
) {
  return db.$transaction(async (tx) => {
    const batchStatus = deriveBatchStatusFromItems(input.items.map((item) => item.status));

    for (const item of input.items) {
      await tx.requestItem.update({
        where: {
          id: item.id,
        },
        data: {
          detectedStoreName: item.detectedStoreName,
          detectedProductName: item.detectedProductName,
          detectedImageUrl: item.detectedImageUrl,
          trustLevel: item.trustLevel,
          confidence: item.confidence,
          status: item.status,
          estimatedWeightGrams: item.estimatedWeightGrams,
          estimatedTotalUzs: item.estimatedTotalUzs,
          lastAnalyzedAt: item.lastAnalyzedAt,
          estimate: {
            upsert: {
              create: item.estimate,
              update: item.estimate,
            },
          },
        },
      });
    }

    await tx.requestMessage.deleteMany({
      where: {
        batchId: input.batchId,
        senderType: "SYSTEM",
      },
    });

    if (input.systemMessages.length) {
      await tx.requestMessage.createMany({
        data: input.systemMessages.map((message) => ({
          batchId: input.batchId,
          itemId: message.itemId,
          senderType: "SYSTEM",
          body: message.body,
        })),
      });
    }

    return tx.requestBatch.update({
      where: {
        id: input.batchId,
      },
      data: {
        status: batchStatus,
        grandTotalUzs: input.grandTotalUzs,
        itemsNeedingReviewCount: input.itemsNeedingReviewCount,
        estimatedDeliveryMinDays: input.estimatedDeliveryMinDays,
        estimatedDeliveryMaxDays: input.estimatedDeliveryMaxDays,
      },
      select: {
        id: true,
      },
    });
  });
}

export async function listRequestBatches(db: DbClient, userId?: string) {
  return db.requestBatch.findMany({
    where: userId ? { userId } : undefined,
    orderBy: [{ submittedAt: "desc" }],
    select: {
      id: true,
      title: true,
      status: true,
      totalItems: true,
      grandTotalUzs: true,
      itemsNeedingReviewCount: true,
      estimatedDeliveryMinDays: true,
      estimatedDeliveryMaxDays: true,
      submittedAt: true,
      items: {
        select: {
          id: true,
          categoryKey: true,
          quantity: true,
          status: true,
          confidence: true,
          trustLevel: true,
          estimatedTotalUzs: true,
          requestedProductName: true,
          detectedProductName: true,
          requestedStoreName: true,
          detectedStoreName: true,
        },
      },
      orders: {
        orderBy: [{ createdAt: "desc" }],
        take: 1,
        select: {
          id: true,
          referenceCode: true,
          status: true,
          totalAmountUzs: true,
          payments: {
            orderBy: [{ createdAt: "desc" }],
            take: 1,
            select: {
              id: true,
              status: true,
              paidAt: true,
            },
          },
        },
      },
    },
  });
}

export async function getRequestBatchById(db: DbClient, batchId: string, userId?: string) {
  return db.requestBatch.findFirst({
    where: {
      id: batchId,
      ...(userId ? { userId } : {}),
    },
    select: {
      id: true,
      userId: true,
      submissionKey: true,
      requestFingerprint: true,
      title: true,
      batchNote: true,
      status: true,
      totalItems: true,
      grandTotalUzs: true,
      itemsNeedingReviewCount: true,
      estimatedDeliveryMinDays: true,
      estimatedDeliveryMaxDays: true,
      submittedAt: true,
      user: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          phone: true,
          telegramUsername: true,
          whatsappPhone: true,
          preferredLanguage: true,
          preferredContact: true,
          addresses: {
            where: { isDefault: true },
            orderBy: { updatedAt: "desc" },
            take: 1,
            select: {
              recipientName: true,
              phone: true,
              country: true,
              region: true,
              city: true,
              streetLine1: true,
              streetLine2: true,
              postalCode: true,
            },
          },
        },
      },
      items: {
        orderBy: [{ createdAt: "asc" }],
        select: {
          id: true,
          sourceUrl: true,
          requestedProductName: true,
          requestedStoreName: true,
          categoryKey: true,
          quantity: true,
          preferredSize: true,
          preferredColor: true,
          itemNote: true,
          detectedStoreName: true,
          detectedProductName: true,
          detectedImageUrl: true,
          trustLevel: true,
          confidence: true,
          status: true,
          estimatedWeightGrams: true,
          estimatedTotalUzs: true,
          quotedTotalUzs: true,
          adminNotes: true,
          lastAnalyzedAt: true,
          estimate: {
            select: {
              sourceCurrency: true,
              sourcePriceAmount: true,
              exchangeRateToUzs: true,
              basePriceUzs: true,
              cargoFeeUzs: true,
              serviceFeeUzs: true,
              riskBufferUzs: true,
              finalTotalUzs: true,
              estimatedWeightGrams: true,
              confidence: true,
              deliveryMinDays: true,
              deliveryMaxDays: true,
              pricingNote: true,
            },
          },
        },
      },
      messages: {
        orderBy: [{ createdAt: "asc" }],
        select: {
          id: true,
          itemId: true,
          senderType: true,
          body: true,
          createdAt: true,
        },
      },
      notifications: {
        orderBy: [{ createdAt: "desc" }],
        select: {
          id: true,
          channel: true,
          target: true,
          eventType: true,
          messageBody: true,
          status: true,
          failureReason: true,
          sentAt: true,
          createdAt: true,
        },
      },
    },
  });
}

export type UpdateRequestItemAdminFieldsInput = {
  quotedTotalUzs: number | null;
  estimatedWeightGrams: number | null;
  adminNotes: string | null;
};

export async function updateRequestItemAdminFieldsRecord(
  db: DbClient,
  itemId: string,
  input: UpdateRequestItemAdminFieldsInput,
) {
  return db.requestItem.update({
    where: {
      id: itemId,
    },
    data: {
      quotedTotalUzs: input.quotedTotalUzs,
      estimatedWeightGrams: input.estimatedWeightGrams,
      adminNotes: input.adminNotes,
    },
    select: {
      id: true,
      batchId: true,
      quotedTotalUzs: true,
      estimatedWeightGrams: true,
      adminNotes: true,
    },
  });
}

export async function updateRequestItemStatusRecord(
  db: DbClient,
  itemId: string,
  status: RequestItemStatus,
) {
  return db.requestItem.update({
    where: {
      id: itemId,
    },
    data: {
      status,
    },
    select: {
      id: true,
      batchId: true,
      status: true,
    },
  });
}

export async function getRequestItemById(db: DbClient, itemId: string) {
  return db.requestItem.findUnique({
    where: {
      id: itemId,
    },
    select: {
      id: true,
      batchId: true,
      status: true,
      requestedProductName: true,
      detectedProductName: true,
    },
  });
}

export async function refreshRequestBatchSummary(db: PrismaClient, batchId: string) {
  return db.$transaction(async (tx) => {
    const batch = await tx.requestBatch.findUnique({
      where: {
        id: batchId,
      },
      select: {
        id: true,
        items: {
          select: {
            status: true,
            estimatedTotalUzs: true,
            quotedTotalUzs: true,
            estimate: {
              select: {
                deliveryMinDays: true,
                deliveryMaxDays: true,
              },
            },
          },
        },
      },
    });

    if (!batch) {
      return null;
    }

    const itemsNeedingReviewCount = batch.items.filter((item) =>
      reviewStatuses.includes(item.status),
    ).length;

    const hasPendingItems = batch.items.some((item) => pendingStatuses.includes(item.status));
    const effectiveTotals = batch.items.map(
      (item): number | null => item.quotedTotalUzs ?? item.estimatedTotalUzs,
    );
    const hasIncompleteTotals = effectiveTotals.some((value) => value === null);

    const grandTotalUzs =
      hasPendingItems || hasIncompleteTotals
        ? null
        : (effectiveTotals as number[]).reduce((sum, value) => sum + value, 0);
    const batchStatus = deriveBatchStatusFromItems(batch.items.map((item) => item.status));

    const deliveryMins = batch.items
      .map((item) => item.estimate?.deliveryMinDays)
      .filter((value): value is number => value !== null && value !== undefined);
    const deliveryMaxes = batch.items
      .map((item) => item.estimate?.deliveryMaxDays)
      .filter((value): value is number => value !== null && value !== undefined);

    return tx.requestBatch.update({
      where: {
        id: batchId,
      },
      data: {
        status: batchStatus,
        grandTotalUzs,
        itemsNeedingReviewCount,
        estimatedDeliveryMinDays: deliveryMins.length ? Math.min(...deliveryMins) : null,
        estimatedDeliveryMaxDays: deliveryMaxes.length ? Math.max(...deliveryMaxes) : null,
      },
      select: {
        id: true,
        grandTotalUzs: true,
        itemsNeedingReviewCount: true,
        estimatedDeliveryMinDays: true,
        estimatedDeliveryMaxDays: true,
      },
    });
  });
}

export async function createRequestMessageRecord(
  db: DbClient,
  input: {
    batchId: string;
    itemId?: string | null;
    senderType: "CUSTOMER" | "ADMIN" | "SYSTEM";
    body: string;
  },
) {
  const message = await db.requestMessage.create({
    data: {
      batchId: input.batchId,
      itemId: input.itemId ?? null,
      senderType: input.senderType,
      body: input.body,
    },
    select: {
      id: true,
      batchId: true,
      senderType: true,
      createdAt: true,
    },
  });

  await db.requestBatch.update({
    where: {
      id: input.batchId,
    },
    data: {
      lastCustomerMessageAt: input.senderType === "CUSTOMER" ? message.createdAt : undefined,
      lastAdminMessageAt: input.senderType === "ADMIN" ? message.createdAt : undefined,
    },
  });

  return message;
}

export async function createNotificationDeliveryRecord(
  db: DbClient,
  input: {
    userId?: string | null;
    batchId?: string | null;
    orderId?: string | null;
    channel: ContactChannel;
    target: string;
    eventType: string;
    messageBody: string;
  },
) {
  return db.notificationDelivery.create({
    data: {
      userId: input.userId ?? null,
      batchId: input.batchId ?? null,
      orderId: input.orderId ?? null,
      channel: input.channel,
      target: input.target,
      eventType: input.eventType,
      messageBody: input.messageBody,
    },
    select: {
      id: true,
      channel: true,
      target: true,
      eventType: true,
      status: true,
      createdAt: true,
    },
  });
}

export async function getNotificationDeliveryById(db: DbClient, notificationId: string) {
  return db.notificationDelivery.findUnique({
    where: {
      id: notificationId,
    },
    select: {
      id: true,
      batchId: true,
      orderId: true,
      channel: true,
      target: true,
      eventType: true,
      messageBody: true,
      status: true,
      failureReason: true,
      sentAt: true,
      createdAt: true,
    },
  });
}

export async function markNotificationDeliverySentRecord(
  db: DbClient,
  notificationId: string,
) {
  return db.notificationDelivery.update({
    where: {
      id: notificationId,
    },
    data: {
      status: "SENT",
      sentAt: new Date(),
      failureReason: null,
    },
    select: {
      id: true,
      batchId: true,
      orderId: true,
      status: true,
      sentAt: true,
    },
  });
}

export async function markNotificationDeliveryFailedRecord(
  db: DbClient,
  notificationId: string,
  failureReason: string,
) {
  return db.notificationDelivery.update({
    where: {
      id: notificationId,
    },
    data: {
      status: "FAILED",
      sentAt: null,
      failureReason,
    },
    select: {
      id: true,
      batchId: true,
      orderId: true,
      status: true,
      failureReason: true,
    },
  });
}

export async function finalizeRequestBatchForCustomerRecord(
  db: PrismaClient,
  batchId: string,
) {
  return db.$transaction(async (tx) => {
    const batch = await tx.requestBatch.findUnique({
      where: { id: batchId },
      select: {
        id: true,
        items: {
          select: {
            id: true,
            status: true,
          },
        },
      },
    });

    if (!batch) {
      return null;
    }

    const blockedStatuses: RequestItemStatus[] = ["SUBMITTED", "ANALYZING"];
    const hasBlockedItems = batch.items.some((item) => blockedStatuses.includes(item.status));

    if (hasBlockedItems) {
      return { ok: false as const, batchId };
    }

    const confirmableStatuses: RequestItemStatus[] = ["ESTIMATED", "NEEDS_CHAT", "ADMIN_REVIEW"];
    const itemIds = batch.items
      .filter((item) => confirmableStatuses.includes(item.status))
      .map((item) => item.id);

    if (itemIds.length) {
      await tx.requestItem.updateMany({
        where: {
          id: {
            in: itemIds,
          },
        },
        data: {
          status: "CONFIRMED",
        },
      });
    }

    await tx.requestMessage.create({
      data: {
        batchId,
        senderType: "SYSTEM",
        body: "Your request has been reviewed and finalized by our concierge team. We will contact you shortly with the confirmed next steps.",
      },
    });

    const refreshedBatch = await tx.requestBatch.findUnique({
      where: { id: batchId },
      select: {
        id: true,
        userId: true,
        grandTotalUzs: true,
        status: true,
      },
    });

    if (refreshedBatch) {
      const order = await tx.order.upsert({
        where: { batchId },
        update: {
          userId: refreshedBatch.userId,
          totalAmountUzs: refreshedBatch.grandTotalUzs,
          status: refreshedBatch.status === "CONFIRMED" ? "awaiting_payment" : "pending",
        },
        create: {
          userId: refreshedBatch.userId,
          batchId,
          referenceCode: buildOrderReferenceCode(batchId),
          totalAmountUzs: refreshedBatch.grandTotalUzs,
          status: refreshedBatch.status === "CONFIRMED" ? "awaiting_payment" : "pending",
        },
        select: {
          id: true,
        },
      });

      const existingTimelineCount = await tx.orderTimelineEvent.count({
        where: { orderId: order.id },
      });

      if (existingTimelineCount === 0) {
        await tx.orderTimelineEvent.createMany({
          data: [
            {
              orderId: order.id,
              label: "Order created",
              note: "A concierge order record was created after batch finalization.",
            },
            {
              orderId: order.id,
              label: "Customer notified",
              note: "The customer has been notified that the request was finalized and is ready for the next step.",
            },
          ],
        });
      }
    }

    return { ok: true as const, batchId };
  });
}

export async function getOrderByBatchId(db: DbClient, batchId: string, userId?: string) {
  return db.order.findFirst({
    where: {
      batchId,
      ...(userId ? { userId } : {}),
    },
    select: {
      id: true,
      referenceCode: true,
      status: true,
      totalAmountUzs: true,
      paymentConfirmedAt: true,
      purchasedAt: true,
      deliveredAt: true,
      createdAt: true,
      payments: {
        orderBy: [{ createdAt: "desc" }],
        select: {
          id: true,
          provider: true,
          status: true,
          amountUzs: true,
          currency: true,
          paidAt: true,
          expiresAt: true,
          failureReason: true,
          createdAt: true,
        },
      },
      timelineEvents: {
        orderBy: [{ createdAt: "asc" }],
        select: {
          id: true,
          label: true,
          note: true,
          createdAt: true,
        },
      },
    },
  });
}

export async function recordOrderMilestoneForItemStatus(
  db: DbClient,
  input: {
    batchId: string;
    itemTitle: string;
    status: RequestItemStatus;
  },
) {
  const milestone = getOrderMilestoneForItemStatus(input.status);

  if (!milestone) {
    return null;
  }

  const order = await db.order.findFirst({
    where: { batchId: input.batchId },
    select: { id: true },
  });

  if (!order) {
    return null;
  }

  await db.order.update({
    where: { id: order.id },
    data: {
      status: milestone.orderStatus,
      purchasedAt: input.status === "PURCHASED" ? new Date() : undefined,
      deliveredAt: input.status === "DELIVERED" ? new Date() : undefined,
    },
  });

  return db.orderTimelineEvent.create({
    data: {
      orderId: order.id,
      label: milestone.label,
      note: `${input.itemTitle} moved to ${input.status.toLowerCase().replaceAll("_", " ")}.`,
    },
    select: {
      id: true,
    },
  });
}

export async function listOrdersByUser(db: DbClient, userId: string) {
  return db.order.findMany({
    where: { userId },
    orderBy: [{ createdAt: "desc" }],
    select: {
      id: true,
      batchId: true,
      referenceCode: true,
      status: true,
      totalAmountUzs: true,
      createdAt: true,
      deliveredAt: true,
    },
  });
}

export async function createOrReuseOrderPayment(db: PrismaClient, input: {
  orderId: string;
  amountUzs: number;
  provider?: PaymentProvider;
}) {
  return db.$transaction(async (tx) => {
    const existing = await tx.payment.findFirst({
      where: {
        orderId: input.orderId,
        status: {
          in: ["CREATED", "PENDING"],
        },
      },
      orderBy: [{ createdAt: "desc" }],
      select: {
        id: true,
        order: {
          select: {
            batchId: true,
          },
        },
      },
    });

    if (existing) {
      return {
        id: existing.id,
        batchId: existing.order.batchId,
      };
    }

    const created = await tx.payment.create({
      data: {
        orderId: input.orderId,
        provider: input.provider ?? "MOCK",
        status: "PENDING",
        amountUzs: input.amountUzs,
        expiresAt: new Date(Date.now() + 1000 * 60 * 30),
      },
      select: {
        id: true,
        order: {
          select: {
            batchId: true,
          },
        },
      },
    });

    await tx.orderTimelineEvent.create({
      data: {
        orderId: input.orderId,
        label: "Checkout started",
        note: "The customer opened a checkout session and can now complete payment.",
      },
    });

    return {
      id: created.id,
      batchId: created.order.batchId,
    };
  });
}

export async function getPaymentById(db: DbClient, paymentId: string, userId?: string) {
  return db.payment.findFirst({
    where: {
      id: paymentId,
      ...(userId ? { order: { userId } } : {}),
    },
    select: {
      id: true,
      provider: true,
      status: true,
      amountUzs: true,
      currency: true,
      paidAt: true,
      expiresAt: true,
      failureReason: true,
      createdAt: true,
      order: {
        select: {
          id: true,
          batchId: true,
          referenceCode: true,
          status: true,
          totalAmountUzs: true,
        },
      },
    },
  });
}

export async function markPaymentAsSucceeded(db: PrismaClient, paymentId: string) {
  return db.$transaction(async (tx) => {
    const payment = await tx.payment.findUnique({
      where: { id: paymentId },
      select: {
        id: true,
        status: true,
        orderId: true,
        order: {
          select: {
            id: true,
            batchId: true,
          },
        },
      },
    });

    if (!payment) {
      return null;
    }

    if (payment.status === "PAID") {
      return {
        paymentId: payment.id,
        batchId: payment.order.batchId,
      };
    }

    const now = new Date();

    await tx.payment.update({
      where: { id: paymentId },
      data: {
        status: "PAID",
        paidAt: now,
      },
    });

    await tx.order.update({
      where: { id: payment.orderId },
      data: {
        status: "paid",
        paymentConfirmedAt: now,
      },
    });

    if (payment.order.batchId) {
      await tx.requestBatch.update({
        where: { id: payment.order.batchId },
        data: {
          status: "CONTACTED",
        },
      });

      await tx.requestMessage.create({
        data: {
          batchId: payment.order.batchId,
          senderType: "SYSTEM",
          body: "Payment was confirmed automatically. Our concierge team is now moving your order into purchase and shipping operations.",
        },
      });
    }

    await tx.orderTimelineEvent.create({
      data: {
        orderId: payment.orderId,
        label: "Payment confirmed",
        note: "The payment provider confirmed the customer payment automatically.",
      },
    });

    return {
      paymentId: payment.id,
      batchId: payment.order.batchId,
    };
  });
}

export async function updatePaymentStatusRecord(
  db: PrismaClient,
  paymentId: string,
  nextStatus: "FAILED" | "EXPIRED" | "CANCELED" | "REFUNDED",
  reason?: string,
) {
  return db.$transaction(async (tx) => {
    const payment = await tx.payment.findUnique({
      where: { id: paymentId },
      select: {
        id: true,
        status: true,
        orderId: true,
        order: {
          select: {
            id: true,
            batchId: true,
          },
        },
      },
    });

    if (!payment) {
      return null;
    }

    if (payment.status === nextStatus) {
      return {
        paymentId: payment.id,
        batchId: payment.order.batchId,
      };
    }

    const noteReason = reason?.trim() || null;

    await tx.payment.update({
      where: { id: paymentId },
      data: {
        status: nextStatus,
        paidAt: nextStatus === "REFUNDED" ? payment.status === "PAID" ? new Date() : null : null,
        failureReason: noteReason,
      },
    });

    if (nextStatus !== "REFUNDED") {
      await tx.order.update({
        where: { id: payment.orderId },
        data: {
          status: "awaiting_payment",
          paymentConfirmedAt: null,
        },
      });
    } else {
      await tx.order.update({
        where: { id: payment.orderId },
        data: {
          status: "refunded",
        },
      });
    }

    if (payment.order.batchId) {
      await tx.requestBatch.update({
        where: { id: payment.order.batchId },
        data: {
          status: nextStatus === "REFUNDED" ? "CONFIRMED" : "CONFIRMED",
        },
      });

      await tx.requestMessage.create({
        data: {
          batchId: payment.order.batchId,
          senderType: "SYSTEM",
          body:
            nextStatus === "REFUNDED"
              ? "Payment was refunded. The order is now waiting for further payment or admin action."
              : `Payment session moved to ${nextStatus.toLowerCase()}. The customer can retry checkout when ready.`,
        },
      });
    }

    await tx.orderTimelineEvent.create({
      data: {
        orderId: payment.orderId,
        label:
          nextStatus === "REFUNDED"
            ? "Payment refunded"
            : nextStatus === "EXPIRED"
              ? "Payment expired"
              : nextStatus === "FAILED"
                ? "Payment failed"
                : "Payment canceled",
        note:
          noteReason ||
          (nextStatus === "REFUNDED"
            ? "The payment provider confirmed a refund."
            : "The checkout session changed state before confirmation."),
      },
    });

    return {
      paymentId: payment.id,
      batchId: payment.order.batchId,
    };
  });
}

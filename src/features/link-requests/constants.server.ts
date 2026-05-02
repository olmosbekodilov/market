export const requestBatchStatuses = [
  "DRAFT",
  "SUBMITTED",
  "IN_REVIEW",
  "AWAITING_CUSTOMER",
  "CONFIRMED",
  "CONTACTED",
  "CANCELLED",
] as const;

export const requestItemStatuses = [
  "SUBMITTED",
  "ANALYZING",
  "ESTIMATED",
  "NEEDS_CHAT",
  "ADMIN_REVIEW",
  "CONFIRMED",
  "REJECTED",
  "PURCHASED",
  "IN_CARGO",
  "ARRIVED",
  "DELIVERED",
  "CANCELLED",
] as const;

export const requestItemStatusTransitions = {
  SUBMITTED: ["ANALYZING", "ESTIMATED", "NEEDS_CHAT", "ADMIN_REVIEW", "CANCELLED"],
  ANALYZING: ["ESTIMATED", "NEEDS_CHAT", "ADMIN_REVIEW", "CANCELLED"],
  ESTIMATED: ["ADMIN_REVIEW", "CONFIRMED", "NEEDS_CHAT", "CANCELLED"],
  NEEDS_CHAT: ["ADMIN_REVIEW", "CONFIRMED", "CANCELLED"],
  ADMIN_REVIEW: ["CONFIRMED", "REJECTED", "NEEDS_CHAT", "CANCELLED"],
  CONFIRMED: ["PURCHASED", "CANCELLED"],
  REJECTED: [],
  PURCHASED: ["IN_CARGO"],
  IN_CARGO: ["ARRIVED"],
  ARRIVED: ["DELIVERED"],
  DELIVERED: [],
  CANCELLED: [],
} as const;

export type RequestItemStatus = (typeof requestItemStatuses)[number];

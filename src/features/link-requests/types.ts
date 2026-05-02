import type { z } from "zod";
import type {
  requestBatchFormItemSchema,
  requestBatchFormSchema,
} from "@/features/link-requests/schema/request-link-schema";

export type RequestBatchFormItemValues = z.input<typeof requestBatchFormItemSchema>;
export type RequestBatchFormValues = z.input<typeof requestBatchFormSchema>;

export type LinkRequestFormState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors: Record<string, string[] | undefined>;
  values: RequestBatchFormValues;
  summary?: {
    batchId?: string;
    totalItems: number;
    grandTotalLabel: string;
    reviewItems: number;
    routedToChatItems: number;
    pendingItems?: number;
    estimatedItems?: number;
    analysisState?: "pending" | "complete";
  };
};

export const createEmptyRequestItem = (): RequestBatchFormItemValues => ({
  productUrl: "",
  productName: "",
  storeName: "",
  category: "fashion",
  quantity: 1,
  size: "",
  color: "",
  notes: "",
});

export const initialLinkRequestFormState: LinkRequestFormState = {
  status: "idle",
  message: "",
  fieldErrors: {},
  values: {
    items: [createEmptyRequestItem()],
    batchNote: "",
  },
};

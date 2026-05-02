import { z } from "zod";
import { requestLinkCategories } from "@/features/link-requests/constants";

const categoryValues = requestLinkCategories.map((category) => category.value);

export const requestBatchFormItemSchema = z.object({
  productUrl: z
    .url("Enter a valid product URL.")
    .refine((value) => value.startsWith("https://"), "Use a secure https:// product link."),
  productName: z
    .string()
    .trim()
    .max(120, "Keep the product name within 120 characters.")
    .optional()
    .or(z.literal("")),
  storeName: z
    .string()
    .trim()
    .max(80, "Keep the store name within 80 characters.")
    .optional()
    .or(z.literal("")),
  category: z.enum(categoryValues as [string, ...string[]], {
    error: "Choose a valid category.",
  }),
  quantity: z
    .number({
      error: "Enter a valid quantity.",
    })
    .int("Quantity must be a whole number.")
    .min(1, "Quantity must be at least 1.")
    .max(20, "For larger bulk orders, let our team handle it directly."),
  size: z
    .string()
    .trim()
    .max(40, "Size details should stay short and clear.")
    .optional()
    .or(z.literal("")),
  color: z
    .string()
    .trim()
    .max(40, "Color or shade details should stay short and clear.")
    .optional()
    .or(z.literal("")),
  notes: z
    .string()
    .trim()
    .max(280, "Keep item notes within 280 characters.")
    .optional()
    .or(z.literal("")),
});

export const requestBatchFormSchema = z.object({
  items: z
    .array(requestBatchFormItemSchema)
    .min(1, "Add at least one product link.")
    .max(8, "Start with up to 8 items per request."),
  batchNote: z
    .string()
    .trim()
    .max(600, "Keep the general note within 600 characters.")
    .optional()
    .or(z.literal("")),
});

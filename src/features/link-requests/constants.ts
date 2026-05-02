import type { AppLocale } from "@/i18n/config";

export const requestLinkCategories = [
  { value: "fashion", label: "Fashion" },
  { value: "beauty", label: "Beauty" },
  { value: "bags-and-shoes", label: "Bags & Shoes" },
  { value: "mom-and-kids", label: "Mom & Kids" },
  { value: "home-and-lifestyle", label: "Home & Lifestyle" },
  { value: "electronics", label: "Electronics" },
  { value: "wellness", label: "Wellness" },
  { value: "other", label: "Other" },
] as const;

export type RequestCategoryKey = (typeof requestLinkCategories)[number]["value"];

export type CategoryPricingProfile = {
  defaultWeightGrams: number;
  cargoPricePerKgUzs: number;
  serviceFeeRate: number;
  riskRate: number;
  deliveryMinDays: number;
  deliveryMaxDays: number;
};

export const defaultCategoryProfiles: Record<RequestCategoryKey, CategoryPricingProfile> = {
  fashion: {
    defaultWeightGrams: 700,
    cargoPricePerKgUzs: 154000,
    serviceFeeRate: 0.08,
    riskRate: 0.03,
    deliveryMinDays: 9,
    deliveryMaxDays: 16,
  },
  beauty: {
    defaultWeightGrams: 450,
    cargoPricePerKgUzs: 178000,
    serviceFeeRate: 0.09,
    riskRate: 0.04,
    deliveryMinDays: 10,
    deliveryMaxDays: 18,
  },
  "bags-and-shoes": {
    defaultWeightGrams: 1350,
    cargoPricePerKgUzs: 162000,
    serviceFeeRate: 0.085,
    riskRate: 0.035,
    deliveryMinDays: 10,
    deliveryMaxDays: 18,
  },
  "mom-and-kids": {
    defaultWeightGrams: 900,
    cargoPricePerKgUzs: 150000,
    serviceFeeRate: 0.08,
    riskRate: 0.03,
    deliveryMinDays: 9,
    deliveryMaxDays: 17,
  },
  "home-and-lifestyle": {
    defaultWeightGrams: 1800,
    cargoPricePerKgUzs: 169000,
    serviceFeeRate: 0.08,
    riskRate: 0.04,
    deliveryMinDays: 11,
    deliveryMaxDays: 19,
  },
  electronics: {
    defaultWeightGrams: 1600,
    cargoPricePerKgUzs: 196000,
    serviceFeeRate: 0.09,
    riskRate: 0.05,
    deliveryMinDays: 12,
    deliveryMaxDays: 22,
  },
  wellness: {
    defaultWeightGrams: 600,
    cargoPricePerKgUzs: 170000,
    serviceFeeRate: 0.09,
    riskRate: 0.045,
    deliveryMinDays: 10,
    deliveryMaxDays: 18,
  },
  other: {
    defaultWeightGrams: 1000,
    cargoPricePerKgUzs: 165000,
    serviceFeeRate: 0.085,
    riskRate: 0.04,
    deliveryMinDays: 10,
    deliveryMaxDays: 19,
  },
};

export const categoryProfiles = defaultCategoryProfiles;

export const categoryLabelMap = Object.fromEntries(
  requestLinkCategories.map((category) => [category.value, category.label]),
) as Record<RequestCategoryKey, string>;

const categoryLabelTranslations: Record<AppLocale, Record<RequestCategoryKey, string>> = {
  en: categoryLabelMap,
  ru: {
    fashion: "Мода",
    beauty: "Красота",
    "bags-and-shoes": "Сумки и обувь",
    "mom-and-kids": "Мама и дети",
    "home-and-lifestyle": "Дом и стиль жизни",
    electronics: "Электроника",
    wellness: "Здоровье и уход",
    other: "Другое",
  },
  uz: {
    fashion: "Moda",
    beauty: "Go'zallik",
    "bags-and-shoes": "Sumka va oyoq kiyim",
    "mom-and-kids": "Ona va bolalar",
    "home-and-lifestyle": "Uy va turmush tarzi",
    electronics: "Elektronika",
    wellness: "Sog'liq va parvarish",
    other: "Boshqa",
  },
};

export function getCategoryLabel(category: RequestCategoryKey, locale: AppLocale) {
  return categoryLabelTranslations[locale][category];
}

export function getLocalizedRequestLinkCategories(locale: AppLocale) {
  return requestLinkCategories.map((category) => ({
    ...category,
    label: getCategoryLabel(category.value, locale),
  }));
}

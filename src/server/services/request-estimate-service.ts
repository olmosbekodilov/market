import { Prisma } from "@prisma/client";
import {
  categoryProfiles,
  type CategoryPricingProfile,
} from "@/features/link-requests/constants";

const currencyRatesToUzs: Record<string, number> = {
  USD: 12850,
  EUR: 13950,
  GBP: 16350,
};

type CategoryKey = keyof typeof categoryProfiles;

export type PriceExtraction = {
  currency: string | null;
  amount: number | null;
};

export type RequestEstimateInput = {
  categoryKey: CategoryKey;
  quantity: number;
  sourcePrice: PriceExtraction;
  pricingProfile?: CategoryPricingProfile;
};

export type RequestEstimateResult = {
  estimatedWeightGrams: number;
  basePriceUzs: number | null;
  cargoFeeUzs: number | null;
  serviceFeeUzs: number | null;
  riskBufferUzs: number | null;
  finalTotalUzs: number | null;
  exchangeRateToUzs: Prisma.Decimal | null;
  deliveryMinDays: number;
  deliveryMaxDays: number;
  pricingNote: string;
};

function roundToInteger(value: number) {
  return Math.round(value);
}

export function buildRequestEstimate({
  categoryKey,
  quantity,
  sourcePrice,
  pricingProfile,
}: RequestEstimateInput): RequestEstimateResult {
  const profile = pricingProfile ?? categoryProfiles[categoryKey] ?? categoryProfiles.other;
  const estimatedWeightGrams = profile.defaultWeightGrams * quantity;
  const deliveryMinDays = profile.deliveryMinDays;
  const deliveryMaxDays = profile.deliveryMaxDays;

  if (!sourcePrice.amount || !sourcePrice.currency) {
    return {
      estimatedWeightGrams,
      basePriceUzs: null,
      cargoFeeUzs: null,
      serviceFeeUzs: null,
      riskBufferUzs: null,
      finalTotalUzs: null,
      exchangeRateToUzs: null,
      deliveryMinDays,
      deliveryMaxDays,
      pricingNote:
        "We could not read a reliable live product price yet, so this item should move into fast admin confirmation or chat.",
    };
  }

  const normalizedCurrency = sourcePrice.currency.toUpperCase();
  const exchangeRate = currencyRatesToUzs[normalizedCurrency] ?? currencyRatesToUzs.USD;
  const basePriceUzs = roundToInteger(sourcePrice.amount * exchangeRate * quantity);
  const chargeableWeightKg = Math.max(estimatedWeightGrams / 1000, 0.25);
  const cargoFeeUzs = roundToInteger(chargeableWeightKg * profile.cargoPricePerKgUzs);
  const serviceFeeUzs = roundToInteger(basePriceUzs * profile.serviceFeeRate);
  const riskBufferUzs = roundToInteger(basePriceUzs * profile.riskRate);
  const finalTotalUzs = basePriceUzs + cargoFeeUzs + serviceFeeUzs + riskBufferUzs;

  return {
    estimatedWeightGrams,
    basePriceUzs,
    cargoFeeUzs,
    serviceFeeUzs,
    riskBufferUzs,
    finalTotalUzs,
    exchangeRateToUzs: new Prisma.Decimal(exchangeRate),
    deliveryMinDays,
    deliveryMaxDays,
    pricingNote:
      "This is an automated landed-price estimate based on detected product price, category cargo defaults, and a service/risk margin.",
  };
}

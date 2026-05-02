import { type AppLocale, localeFormatMap } from "@/i18n/config";
import { getTranslations } from "@/i18n/translations";

const localizedStatusLabels: Record<AppLocale, Record<string, string>> = {
  en: {
    SUBMITTED: "Submitted",
    ANALYZING: "Analyzing",
    ESTIMATED: "Estimated",
    NEEDS_CHAT: "Needs Chat",
    ADMIN_REVIEW: "Admin Review",
    CONFIRMED: "Confirmed",
    REJECTED: "Rejected",
    PURCHASED: "Purchased",
    IN_CARGO: "In Cargo",
    ARRIVED: "Arrived",
    DELIVERED: "Delivered",
    CANCELLED: "Cancelled",
    IN_REVIEW: "In Review",
    AWAITING_CUSTOMER: "Awaiting Customer",
    CONTACTED: "Contacted",
    PENDING: "Pending",
    AWAITING_PAYMENT: "Awaiting Payment",
    PAID: "Paid",
    FAILED: "Failed",
    EXPIRED: "Expired",
    CANCELED: "Canceled",
    REFUNDED: "Refunded",
    SENT: "Sent",
    QUEUED: "Queued",
    ADMIN: "Admin",
    CUSTOMER: "Customer",
  },
  ru: {
    SUBMITTED: "\u041e\u0442\u043f\u0440\u0430\u0432\u043b\u0435\u043d",
    ANALYZING: "\u0410\u043d\u0430\u043b\u0438\u0437",
    ESTIMATED: "\u041e\u0446\u0435\u043d\u0435\u043d",
    NEEDS_CHAT: "\u041d\u0443\u0436\u0435\u043d \u0447\u0430\u0442",
    ADMIN_REVIEW: "Admin review",
    CONFIRMED: "\u041f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043d",
    REJECTED: "\u041e\u0442\u043a\u043b\u043e\u043d\u0435\u043d",
    PURCHASED: "\u0412\u044b\u043a\u0443\u043f\u043b\u0435\u043d",
    IN_CARGO: "\u0412 cargo",
    ARRIVED: "\u041f\u0440\u0438\u0431\u044b\u043b",
    DELIVERED: "\u0414\u043e\u0441\u0442\u0430\u0432\u043b\u0435\u043d",
    CANCELLED: "\u041e\u0442\u043c\u0435\u043d\u0435\u043d",
    IN_REVIEW: "\u041d\u0430 review",
    AWAITING_CUSTOMER: "\u041e\u0436\u0438\u0434\u0430\u0435\u0442 customer",
    CONTACTED: "\u0421\u0432\u044f\u0437\u044c \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u0430",
    PENDING: "\u041e\u0436\u0438\u0434\u0430\u0435\u0442",
    AWAITING_PAYMENT: "\u041e\u0436\u0438\u0434\u0430\u0435\u0442 \u043e\u043f\u043b\u0430\u0442\u0443",
    PAID: "\u041e\u043f\u043b\u0430\u0447\u0435\u043d",
    FAILED: "\u041d\u0435\u0443\u0434\u0430\u0447\u043d\u043e",
    EXPIRED: "\u0418\u0441\u0442\u0451\u043a",
    CANCELED: "\u041e\u0442\u043c\u0435\u043d\u0451\u043d",
    REFUNDED: "\u0412\u043e\u0437\u0432\u0440\u0430\u0449\u0451\u043d",
    SENT: "\u041e\u0442\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u043e",
    QUEUED: "\u0412 \u043e\u0447\u0435\u0440\u0435\u0434\u0438",
    ADMIN: "Admin",
    CUSTOMER: "Customer",
  },
  uz: {
    SUBMITTED: "Yuborilgan",
    ANALYZING: "Analiz qilinmoqda",
    ESTIMATED: "Estimate qilingan",
    NEEDS_CHAT: "Chat kerak",
    ADMIN_REVIEW: "Admin review",
    CONFIRMED: "Tasdiqlangan",
    REJECTED: "Rad etilgan",
    PURCHASED: "Xarid qilingan",
    IN_CARGO: "Cargo'da",
    ARRIVED: "Yetib kelgan",
    DELIVERED: "Yetkazilgan",
    CANCELLED: "Bekor qilingan",
    IN_REVIEW: "Reviewda",
    AWAITING_CUSTOMER: "Customer kutilmoqda",
    CONTACTED: "Bog'langan",
    PENDING: "Kutilmoqda",
    AWAITING_PAYMENT: "Tolov kutilmoqda",
    PAID: "Tolangan",
    FAILED: "Xato bo'lgan",
    EXPIRED: "Muddati tugagan",
    CANCELED: "Bekor qilingan",
    REFUNDED: "Qaytarilgan",
    SENT: "Yuborilgan",
    QUEUED: "Navbatda",
    ADMIN: "Admin",
    CUSTOMER: "Customer",
  },
};

export function getIntlLocale(locale: AppLocale) {
  return localeFormatMap[locale];
}

export function formatUzsAmount(amount: number | null, locale: AppLocale) {
  if (amount === null) {
    return getTranslations(locale).statuses.pendingConfirmation;
  }

  return `${new Intl.NumberFormat(getIntlLocale(locale)).format(amount)} UZS`;
}

export function formatDateTime(value: Date, locale: AppLocale) {
  return value.toLocaleString(getIntlLocale(locale), {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function formatSourcePrice(
  sourceCurrency: string | null,
  sourcePriceAmount: number | null,
  locale: AppLocale,
) {
  if (!sourceCurrency || sourcePriceAmount === null) {
    return getTranslations(locale).statuses.notDetected;
  }

  return `${new Intl.NumberFormat(getIntlLocale(locale), {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(sourcePriceAmount)} ${sourceCurrency}`;
}

export function formatStatusLabel(status: string, locale: AppLocale = "en") {
  const normalized = status.toUpperCase();
  const localized = localizedStatusLabels[locale]?.[normalized];

  if (localized) {
    return localized;
  }

  return status.toLowerCase().replaceAll("_", " ");
}

export function formatConfidenceLabel(value: string) {
  return value.toLowerCase();
}

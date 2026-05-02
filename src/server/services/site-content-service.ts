import type { Prisma } from "@prisma/client";
import { managedContentKeys } from "@/features/content/content-keys";
import type { AppLocale } from "@/i18n/config";
import { appLocales } from "@/i18n/config";
import { getTranslations } from "@/i18n/translations";
import { getDbClient } from "@/server/db/client";

const {
  sharedLocale: SHARED_LOCALE,
  sharedContentKey,
  homeContentKey,
  supportContentKey,
  requestContentKey,
} = managedContentKeys;

export type SharedSiteContent = {
  brandName: string;
  adminBrandName: string;
  brandTagline: string;
  footerDescription: string;
  footerServiceTitle: string;
  footerAccountTitle: string;
  footerLegalTitle: string;
  logoImageUrl: string;
  supportPhone: string;
  telegramUrl: string;
  whatsappUrl: string;
  footerTermsUrl: string;
  footerPrivacyUrl: string;
  footerShippingGuideUrl: string;
};

export type HomeMarketingContent = {
  heroTitle: string;
  heroDescription: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  heroImageUrl: string;
  processTitle: string;
  processDescription: string;
  processStep1Title: string;
  processStep1Text: string;
  processStep2Title: string;
  processStep2Text: string;
  processStep3Title: string;
  processStep3Text: string;
  processStep4Title: string;
  processStep4Text: string;
  trustTitle: string;
  trustDescription: string;
  trustCard1Title: string;
  trustCard1Text: string;
  trustCard2Title: string;
  trustCard2Text: string;
  trustCard3Title: string;
  trustCard3Text: string;
};

export type SupportMarketingContent = {
  title: string;
  description: string;
  chatTitle: string;
  chatDescription: string;
  callTitle: string;
  callDescription: string;
  officeLabel: string;
  linksTitle: string;
  linksDescription: string;
  officialStoresTitle: string;
  officialStore1: string;
  officialStore2: string;
  officialStore3: string;
  officialStore4: string;
  unofficialStoresTitle: string;
  unofficialStore1: string;
  unofficialStore2: string;
  unofficialStore3: string;
  paymentTitle: string;
  paymentFaq1Title: string;
  paymentFaq1Text: string;
  paymentFaq2Title: string;
  paymentFaq2Text: string;
  paymentFaq3Title: string;
  paymentFaq3Text: string;
  supportImageUrl: string;
};

export type RequestMarketingContent = {
  title: string;
  description: string;
  trustTitle: string;
  trustDescription: string;
};

export type ManagedSiteContent = {
  shared: SharedSiteContent;
  home: HomeMarketingContent;
  support: SupportMarketingContent;
  request: RequestMarketingContent;
};

export type ManagedSiteContentEditorState = {
  shared: SharedSiteContent;
  localized: Record<
    AppLocale,
    {
      home: HomeMarketingContent;
      support: SupportMarketingContent;
      request: RequestMarketingContent;
    }
  >;
};

function mergeRecord<T extends Record<string, unknown>>(defaults: T, stored: unknown): T {
  if (!stored || typeof stored !== "object" || Array.isArray(stored)) {
    return defaults;
  }

  const merged = { ...defaults };

  for (const key of Object.keys(defaults) as Array<keyof T>) {
    const value = (stored as Record<string, unknown>)[key as string];

    if (typeof defaults[key] === "string" && typeof value === "string") {
      merged[key] = value as T[keyof T];
    }
  }

  return merged;
}

function getSharedDefaults(): SharedSiteContent {
  return {
    brandName: "Atelier Eight",
    adminBrandName: "Atelier Admin",
    brandTagline: "Premium cross-border shopping concierge for Uzbekistan.",
    footerDescription: "Premium cross-border shopping concierge for Uzbekistan.",
    footerServiceTitle: "Service",
    footerAccountTitle: "Account",
    footerLegalTitle: "Legal",
    logoImageUrl: "",
    supportPhone: "+998 71 200 88 88",
    telegramUrl: "https://t.me/",
    whatsappUrl: "https://wa.me/",
    footerTermsUrl: "#",
    footerPrivacyUrl: "#",
    footerShippingGuideUrl: "#",
  };
}

function getHomeDefaults(locale: AppLocale): HomeMarketingContent {
  const t = getTranslations(locale);

  return {
    heroTitle: t.home.heroTitle,
    heroDescription: t.home.heroDescription,
    primaryCtaLabel: t.home.primaryCta,
    secondaryCtaLabel: t.home.secondaryCta,
    heroImageUrl: "",
    processTitle: t.home.processTitle,
    processDescription: t.home.processDescription,
    processStep1Title: t.home.processSteps[0]?.title ?? "",
    processStep1Text: t.home.processSteps[0]?.text ?? "",
    processStep2Title: t.home.processSteps[1]?.title ?? "",
    processStep2Text: t.home.processSteps[1]?.text ?? "",
    processStep3Title: t.home.processSteps[2]?.title ?? "",
    processStep3Text: t.home.processSteps[2]?.text ?? "",
    processStep4Title: t.home.processSteps[3]?.title ?? "",
    processStep4Text: t.home.processSteps[3]?.text ?? "",
    trustTitle: t.home.trustTitle,
    trustDescription: t.home.trustDescription,
    trustCard1Title: t.home.trustCards[0]?.title ?? "",
    trustCard1Text: t.home.trustCards[0]?.text ?? "",
    trustCard2Title: t.home.trustCards[1]?.title ?? "",
    trustCard2Text: t.home.trustCards[1]?.text ?? "",
    trustCard3Title: t.home.trustCards[2]?.title ?? "",
    trustCard3Text: t.home.trustCards[2]?.text ?? "",
  };
}

function getSupportDefaults(locale: AppLocale): SupportMarketingContent {
  const t = getTranslations(locale);

  return {
    title: t.support.title,
    description: t.support.description,
    chatTitle: t.support.chatTitle,
    chatDescription: t.support.chatDescription,
    callTitle: t.support.callTitle,
    callDescription: t.support.callDescription,
    officeLabel: t.support.officeLabel,
    linksTitle: t.support.linksTitle,
    linksDescription: t.support.linksDescription,
    officialStoresTitle: t.support.officialStoresTitle,
    officialStore1: t.support.officialStores[0] ?? "",
    officialStore2: t.support.officialStores[1] ?? "",
    officialStore3: t.support.officialStores[2] ?? "",
    officialStore4: t.support.officialStores[3] ?? "",
    unofficialStoresTitle: t.support.unofficialStoresTitle,
    unofficialStore1: t.support.unofficialStores[0] ?? "",
    unofficialStore2: t.support.unofficialStores[1] ?? "",
    unofficialStore3: t.support.unofficialStores[2] ?? "",
    paymentTitle: t.support.paymentTitle,
    paymentFaq1Title: t.support.paymentFaqs[0]?.title ?? "",
    paymentFaq1Text: t.support.paymentFaqs[0]?.text ?? "",
    paymentFaq2Title: t.support.paymentFaqs[1]?.title ?? "",
    paymentFaq2Text: t.support.paymentFaqs[1]?.text ?? "",
    paymentFaq3Title: t.support.paymentFaqs[2]?.title ?? "",
    paymentFaq3Text: t.support.paymentFaqs[2]?.text ?? "",
    supportImageUrl: "",
  };
}

function getRequestDefaults(locale: AppLocale): RequestMarketingContent {
  const t = getTranslations(locale);

  return {
    title: t.requestPage.title,
    description: t.requestPage.description,
    trustTitle: t.requestPage.trustTitle,
    trustDescription: t.requestPage.trustDescription,
  };
}

async function getContentEntry(contentKey: string, locale: string) {
  const db = getDbClient();

  if (!db) {
    return null;
  }

  try {
    return await db.contentEntry.findUnique({
      where: {
        contentKey_locale: {
          contentKey,
          locale,
        },
      },
    });
  } catch {
    return null;
  }
}

export async function getManagedSiteContent(locale: AppLocale): Promise<ManagedSiteContent> {
  const [sharedEntry, homeEntry, supportEntry, requestEntry] = await Promise.all([
    getContentEntry(sharedContentKey, SHARED_LOCALE),
    getContentEntry(homeContentKey, locale),
    getContentEntry(supportContentKey, locale),
    getContentEntry(requestContentKey, locale),
  ]);

  return {
    shared: mergeRecord(getSharedDefaults(), sharedEntry?.data),
    home: mergeRecord(getHomeDefaults(locale), homeEntry?.data),
    support: mergeRecord(getSupportDefaults(locale), supportEntry?.data),
    request: mergeRecord(getRequestDefaults(locale), requestEntry?.data),
  };
}

export async function getManagedSiteContentEditorState(): Promise<ManagedSiteContentEditorState> {
  const [sharedEntry, ...localizedEntries] = await Promise.all([
    getContentEntry(sharedContentKey, SHARED_LOCALE),
    ...appLocales.flatMap((locale) => [
      getContentEntry(homeContentKey, locale),
      getContentEntry(supportContentKey, locale),
      getContentEntry(requestContentKey, locale),
    ]),
  ]);

  const shared = mergeRecord(getSharedDefaults(), sharedEntry?.data);
  const localized = {} as ManagedSiteContentEditorState["localized"];

  for (const locale of appLocales) {
    const homeEntry = localizedEntries.find(
      (entry) => entry?.contentKey === homeContentKey && entry.locale === locale,
    );
    const supportEntry = localizedEntries.find(
      (entry) => entry?.contentKey === supportContentKey && entry.locale === locale,
    );
    const requestEntry = localizedEntries.find(
      (entry) => entry?.contentKey === requestContentKey && entry.locale === locale,
    );

    localized[locale] = {
      home: mergeRecord(getHomeDefaults(locale), homeEntry?.data),
      support: mergeRecord(getSupportDefaults(locale), supportEntry?.data),
      request: mergeRecord(getRequestDefaults(locale), requestEntry?.data),
    };
  }

  return { shared, localized };
}

export async function saveManagedContentSection(input: {
  contentKey: string;
  locale: string;
  data: Prisma.InputJsonValue;
}) {
  const db = getDbClient();

  if (!db) {
    return { ok: false as const, message: "Database connection is unavailable." };
  }

  try {
    await db.contentEntry.upsert({
      where: {
        contentKey_locale: {
          contentKey: input.contentKey,
          locale: input.locale,
        },
      },
      update: {
        data: input.data,
      },
      create: {
        contentKey: input.contentKey,
        locale: input.locale,
        data: input.data,
      },
    });
  } catch {
    return { ok: false as const, message: "Unable to save content right now." };
  }

  return { ok: true as const };
}

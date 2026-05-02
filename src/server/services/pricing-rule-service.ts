import { Prisma } from "@prisma/client";
import {
  categoryLabelMap,
  defaultCategoryProfiles,
  requestLinkCategories,
  type CategoryPricingProfile,
  type RequestCategoryKey,
} from "@/features/link-requests/constants";
import { getDbClient } from "@/server/db/client";

export type CategoryPricingRuleView = CategoryPricingProfile & {
  categoryKey: RequestCategoryKey;
  label: string;
  isActive: boolean;
};

export type StoreDomainRuleView = {
  hostname: string;
  trustLevel: "TRUSTED" | "MARKETPLACE" | "UNTRUSTED";
  note: string | null;
  isActive: boolean;
};

const defaultStoreDomainRules: StoreDomainRuleView[] = [
  {
    hostname: "amazon.com",
    trustLevel: "MARKETPLACE",
    note: "Large marketplace; allow estimates but keep a closer review path.",
    isActive: true,
  },
  {
    hostname: "amazon.co.uk",
    trustLevel: "MARKETPLACE",
    note: "Large marketplace; allow estimates but keep a closer review path.",
    isActive: true,
  },
  {
    hostname: "ebay.com",
    trustLevel: "MARKETPLACE",
    note: "Marketplace inventory should never be treated the same as official store stock.",
    isActive: true,
  },
  {
    hostname: "etsy.com",
    trustLevel: "MARKETPLACE",
    note: "Handmade/reseller marketplace; treat quotes carefully.",
    isActive: true,
  },
  {
    hostname: "stockx.com",
    trustLevel: "MARKETPLACE",
    note: "Marketplace authentication helps, but pricing should still be monitored.",
    isActive: true,
  },
  {
    hostname: "instagram.com",
    trustLevel: "UNTRUSTED",
    note: "Social source; ask for an official store link first.",
    isActive: true,
  },
  {
    hostname: "facebook.com",
    trustLevel: "UNTRUSTED",
    note: "Social source; route into review or chat.",
    isActive: true,
  },
  {
    hostname: "t.me",
    trustLevel: "UNTRUSTED",
    note: "Telegram links should not auto-estimate as official products.",
    isActive: true,
  },
  {
    hostname: "pinterest.com",
    trustLevel: "UNTRUSTED",
    note: "Discovery link only; ask for the real store product page.",
    isActive: true,
  },
];

function toRuleView(
  categoryKey: RequestCategoryKey,
  profile: CategoryPricingProfile,
  isActive = true,
): CategoryPricingRuleView {
  return {
    categoryKey,
    label: categoryLabelMap[categoryKey],
    isActive,
    ...profile,
  };
}

async function ensureCategoryPricingRules() {
  const db = getDbClient();

  if (!db) {
    return null;
  }

  const count = await db.categoryPricingRule.count();

  if (count === requestLinkCategories.length) {
    return db;
  }

  for (const category of requestLinkCategories) {
    const profile = defaultCategoryProfiles[category.value];

    await db.categoryPricingRule.upsert({
      where: { categoryKey: category.value },
      update: {},
      create: {
        categoryKey: category.value,
        defaultWeightGrams: profile.defaultWeightGrams,
        cargoPricePerKgUzs: profile.cargoPricePerKgUzs,
        serviceFeeRate: new Prisma.Decimal(profile.serviceFeeRate),
        riskRate: new Prisma.Decimal(profile.riskRate),
        deliveryMinDays: profile.deliveryMinDays,
        deliveryMaxDays: profile.deliveryMaxDays,
      },
    });
  }

  return db;
}

function normalizeHostname(hostname: string) {
  return hostname.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "");
}

async function ensureStoreDomainRules() {
  const db = getDbClient();

  if (!db) {
    return null;
  }

  const count = await db.storeDomainRule.count();

  if (count >= defaultStoreDomainRules.length) {
    return db;
  }

  for (const rule of defaultStoreDomainRules) {
    await db.storeDomainRule.upsert({
      where: { hostname: rule.hostname },
      update: {},
      create: {
        hostname: rule.hostname,
        trustLevel: rule.trustLevel,
        note: rule.note,
        isActive: rule.isActive,
      },
    });
  }

  return db;
}

export async function getCategoryPricingRules(): Promise<CategoryPricingRuleView[]> {
  const db = await ensureCategoryPricingRules();

  if (!db) {
    return requestLinkCategories.map((category) =>
      toRuleView(category.value, defaultCategoryProfiles[category.value]),
    );
  }

  const rules = await db.categoryPricingRule.findMany({
    orderBy: { categoryKey: "asc" },
  });

  return requestLinkCategories.map((category) => {
    const rule = rules.find((entry) => entry.categoryKey === category.value);

    if (!rule) {
      return toRuleView(category.value, defaultCategoryProfiles[category.value]);
    }

    return toRuleView(
      category.value,
      {
        defaultWeightGrams: rule.defaultWeightGrams,
        cargoPricePerKgUzs: rule.cargoPricePerKgUzs,
        serviceFeeRate: Number(rule.serviceFeeRate),
        riskRate: Number(rule.riskRate),
        deliveryMinDays: rule.deliveryMinDays,
        deliveryMaxDays: rule.deliveryMaxDays,
      },
      rule.isActive,
    );
  });
}

export async function getCategoryPricingProfile(
  categoryKey: RequestCategoryKey,
): Promise<CategoryPricingProfile> {
  const db = await ensureCategoryPricingRules();

  if (!db) {
    return defaultCategoryProfiles[categoryKey] ?? defaultCategoryProfiles.other;
  }

  const rule = await db.categoryPricingRule.findUnique({
    where: { categoryKey },
  });

  if (!rule) {
    return defaultCategoryProfiles[categoryKey] ?? defaultCategoryProfiles.other;
  }

  return {
    defaultWeightGrams: rule.defaultWeightGrams,
    cargoPricePerKgUzs: rule.cargoPricePerKgUzs,
    serviceFeeRate: Number(rule.serviceFeeRate),
    riskRate: Number(rule.riskRate),
    deliveryMinDays: rule.deliveryMinDays,
    deliveryMaxDays: rule.deliveryMaxDays,
  };
}

export async function saveCategoryPricingRule(input: {
  categoryKey: RequestCategoryKey;
  defaultWeightGrams: number;
  cargoPricePerKgUzs: number;
  serviceFeeRate: number;
  riskRate: number;
  deliveryMinDays: number;
  deliveryMaxDays: number;
}) {
  const db = await ensureCategoryPricingRules();

  if (!db) {
    return { persisted: false as const };
  }

  await db.categoryPricingRule.upsert({
    where: { categoryKey: input.categoryKey },
    update: {
      defaultWeightGrams: input.defaultWeightGrams,
      cargoPricePerKgUzs: input.cargoPricePerKgUzs,
      serviceFeeRate: new Prisma.Decimal(input.serviceFeeRate),
      riskRate: new Prisma.Decimal(input.riskRate),
      deliveryMinDays: input.deliveryMinDays,
      deliveryMaxDays: input.deliveryMaxDays,
      isActive: true,
    },
    create: {
      categoryKey: input.categoryKey,
      defaultWeightGrams: input.defaultWeightGrams,
      cargoPricePerKgUzs: input.cargoPricePerKgUzs,
      serviceFeeRate: new Prisma.Decimal(input.serviceFeeRate),
      riskRate: new Prisma.Decimal(input.riskRate),
      deliveryMinDays: input.deliveryMinDays,
      deliveryMaxDays: input.deliveryMaxDays,
      isActive: true,
    },
  });

  return { persisted: true as const };
}

export async function getStoreDomainRules(): Promise<StoreDomainRuleView[]> {
  const db = await ensureStoreDomainRules();

  if (!db) {
    return defaultStoreDomainRules;
  }

  const rules = await db.storeDomainRule.findMany({
    orderBy: { hostname: "asc" },
  });

  return rules.map((rule) => ({
    hostname: rule.hostname,
    trustLevel: rule.trustLevel as StoreDomainRuleView["trustLevel"],
    note: rule.note,
    isActive: rule.isActive,
  }));
}

export async function getStoreDomainTrustLevel(hostname: string) {
  const db = await ensureStoreDomainRules();
  const normalizedHostname = normalizeHostname(hostname);

  if (!db) {
    const fallbackRule = defaultStoreDomainRules.find(
      (rule) => normalizeHostname(rule.hostname) === normalizedHostname,
    );

    return fallbackRule?.trustLevel ?? null;
  }

  const exactRule = await db.storeDomainRule.findUnique({
    where: { hostname: normalizedHostname },
  });

  if (exactRule?.isActive) {
    return exactRule.trustLevel as StoreDomainRuleView["trustLevel"];
  }

  const wwwRule = await db.storeDomainRule.findUnique({
    where: { hostname: `www.${normalizedHostname}` },
  });

  if (wwwRule?.isActive) {
    return wwwRule.trustLevel as StoreDomainRuleView["trustLevel"];
  }

  return null;
}

export async function saveStoreDomainRule(input: {
  previousHostname?: string;
  hostname: string;
  trustLevel: StoreDomainRuleView["trustLevel"];
  note?: string;
  isActive: boolean;
}) {
  const db = await ensureStoreDomainRules();

  if (!db) {
    return { persisted: false as const };
  }

  const normalizedHostname = normalizeHostname(input.hostname);
  const previousHostname = input.previousHostname
    ? normalizeHostname(input.previousHostname)
    : normalizedHostname;

  if (!normalizedHostname) {
    return { persisted: false as const };
  }

  await db.$transaction(async (tx) => {
    if (previousHostname !== normalizedHostname) {
      await tx.storeDomainRule.deleteMany({
        where: { hostname: previousHostname },
      });
    }

    await tx.storeDomainRule.upsert({
      where: { hostname: normalizedHostname },
      update: {
        trustLevel: input.trustLevel,
        note: input.note?.trim() || null,
        isActive: input.isActive,
      },
      create: {
        hostname: normalizedHostname,
        trustLevel: input.trustLevel,
        note: input.note?.trim() || null,
        isActive: input.isActive,
      },
    });
  });

  return { persisted: true as const };
}

import { Prisma } from "@prisma/client";
import { getStoreDomainTrustLevel } from "@/server/services/pricing-rule-service";

type LinkTrustLevel = "UNKNOWN" | "TRUSTED" | "MARKETPLACE" | "UNTRUSTED";
type EstimateConfidence = "UNKNOWN" | "LOW" | "MEDIUM" | "HIGH";

export type ProductLinkAnalysis = {
  hostname: string;
  storeName: string;
  productName: string | null;
  imageUrl: string | null;
  sourceCurrency: string | null;
  sourcePriceAmount: number | null;
  trustLevel: LinkTrustLevel;
  confidence: EstimateConfidence;
  pricingNote: string;
};

function toStoreName(hostname: string) {
  return hostname
    .replace(/^www\./, "")
    .split(".")
    .slice(0, -1)
    .join(" ")
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function decodeHtmlEntities(value: string) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function matchMetaContent(html: string, selectors: string[]) {
  for (const selector of selectors) {
    const pattern = new RegExp(
      `<meta[^>]+${selector}[^>]+content=["']([^"']+)["'][^>]*>`,
      "i",
    );
    const match = html.match(pattern);

    if (match?.[1]) {
      return decodeHtmlEntities(match[1].trim());
    }
  }

  return null;
}

function extractTitleTag(html: string) {
  const match = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  return match?.[1] ? decodeHtmlEntities(match[1].trim()) : null;
}

function extractScriptJsonById(html: string, scriptId: string) {
  const pattern = new RegExp(
    `<script[^>]+id=["']${scriptId}["'][^>]*>([\\s\\S]*?)<\\/script>`,
    "i",
  );
  const match = html.match(pattern);

  if (!match?.[1]) {
    return null;
  }

  try {
    return JSON.parse(match[1]);
  } catch {
    return null;
  }
}

function parseMaybeNumber(value: string | null) {
  if (!value) {
    return null;
  }

  const cleaned = value.replace(/[^0-9.,]/g, "").replace(/,/g, "");
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
}

function parseJsonLdBlocks(html: string) {
  const matches = html.matchAll(
    /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
  );
  const payloads: unknown[] = [];

  for (const match of matches) {
    const raw = match[1]?.trim();

    if (!raw) {
      continue;
    }

    try {
      payloads.push(JSON.parse(raw));
    } catch {
      continue;
    }
  }

  return payloads.flatMap((payload) => (Array.isArray(payload) ? payload : [payload]));
}

function findJsonLdProduct(blocks: unknown[]) {
  for (const block of blocks) {
    if (!block || typeof block !== "object") {
      continue;
    }

    const typedBlock = block as {
      "@type"?: string | string[];
      name?: string;
      image?: string | string[];
      offers?: { price?: string | number; priceCurrency?: string } | Array<{ price?: string | number; priceCurrency?: string }>;
    };
    const typeValue = typedBlock["@type"];
    const types = Array.isArray(typeValue) ? typeValue : [typeValue];

    if (types.filter(Boolean).includes("Product")) {
      return typedBlock;
    }
  }

  return null;
}

function extractNikeProductData(html: string) {
  const nextData = extractScriptJsonById(html, "__NEXT_DATA__") as
    | {
      props?: {
        pageProps?: {
          selectedProduct?: {
            prices?: {
              currency?: string;
              currentPrice?: number;
              price?: number;
            };
            productInfo?: {
              fullTitle?: string;
            };
          };
        };
      };
    }
    | null;

  const pageProps = nextData?.props?.pageProps;
  const selectedProduct = pageProps?.selectedProduct;
  const currency = selectedProduct?.prices?.currency ?? null;
  const amount = selectedProduct?.prices?.currentPrice ?? selectedProduct?.prices?.price ?? null;
  const title = selectedProduct?.productInfo?.fullTitle ?? null;

  return {
    title,
    currency,
    amount,
  };
}

async function classifyTrustLevel(hostname: string): Promise<LinkTrustLevel> {
  const storedTrustLevel = await getStoreDomainTrustLevel(hostname);

  if (storedTrustLevel) {
    return storedTrustLevel;
  }

  return hostname ? "TRUSTED" : "UNKNOWN";
}

export async function analyzeProductLink(sourceUrl: string): Promise<ProductLinkAnalysis> {
  const url = new URL(sourceUrl);
  const hostname = url.hostname.toLowerCase();
  const trustLevel = await classifyTrustLevel(hostname);
  const storeName = toStoreName(hostname);

  if (trustLevel === "UNTRUSTED") {
    return {
      hostname,
      storeName,
      productName: null,
      imageUrl: null,
      sourceCurrency: null,
      sourcePriceAmount: null,
      trustLevel,
      confidence: "LOW",
      pricingNote:
        "This looks like a social or unofficial link. Ask the customer for an official product page or move the item into chat immediately.",
    };
  }

  try {
    const response = await fetch(sourceUrl, {
      headers: {
        "user-agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36",
        "accept-language": "en-US,en;q=0.9",
      },
      signal: AbortSignal.timeout(8000),
      redirect: "follow",
    });

    if (!response.ok) {
      throw new Error(`Upstream responded with ${response.status}.`);
    }

    const html = await response.text();
    const jsonLdBlocks = parseJsonLdBlocks(html);
    const productJsonLd = findJsonLdProduct(jsonLdBlocks);
    const offers = Array.isArray(productJsonLd?.offers)
      ? productJsonLd?.offers[0]
      : productJsonLd?.offers;
    const productName =
      productJsonLd?.name ??
      matchMetaContent(html, [
        'property="og:title"',
        'name="twitter:title"',
        'itemprop="name"',
      ]) ??
      extractTitleTag(html);
    const imageUrl =
      (Array.isArray(productJsonLd?.image)
        ? productJsonLd.image[0]
        : productJsonLd?.image) ??
      matchMetaContent(html, ['property="og:image"', 'name="twitter:image"']);
    const sourceCurrency =
      offers?.priceCurrency ??
      matchMetaContent(html, [
        'property="product:price:currency"',
        'itemprop="priceCurrency"',
      ]);
    const sourcePriceAmount =
      parseMaybeNumber(
        typeof offers?.price === "number" ? String(offers.price) : offers?.price ?? null,
      ) ??
      parseMaybeNumber(
        matchMetaContent(html, ['property="product:price:amount"', 'itemprop="price"']),
      );
    const nikeProductData =
      hostname.endsWith("nike.com") && (!sourcePriceAmount || !sourceCurrency)
        ? extractNikeProductData(html)
        : null;
    const resolvedProductName = nikeProductData?.title ?? productName;
    const resolvedSourceCurrency =
      nikeProductData?.currency?.toUpperCase() ?? sourceCurrency?.toUpperCase() ?? null;
    const resolvedSourcePriceAmount =
      nikeProductData?.amount ?? sourcePriceAmount ?? null;

    const confidence: EstimateConfidence = resolvedSourcePriceAmount
      ? trustLevel === "TRUSTED"
        ? "HIGH"
        : "MEDIUM"
      : trustLevel === "TRUSTED"
        ? "MEDIUM"
        : "LOW";

    return {
      hostname,
      storeName,
      productName: resolvedProductName,
      imageUrl,
      sourceCurrency: resolvedSourceCurrency,
      sourcePriceAmount: resolvedSourcePriceAmount,
      trustLevel,
      confidence,
      pricingNote: resolvedSourcePriceAmount
        ? nikeProductData
          ? "Detected product details from Nike page data embedded in __NEXT_DATA__."
          : "Detected product details from public page metadata."
        : "The page was reachable, but the live product price could not be confidently extracted.",
    };
  } catch (error) {
    return {
      hostname,
      storeName,
      productName: null,
      imageUrl: null,
      sourceCurrency: null,
      sourcePriceAmount: null,
      trustLevel,
      confidence: trustLevel === "TRUSTED" ? "LOW" : "UNKNOWN",
      pricingNote:
        error instanceof Error
          ? error.message
          : "We could not reach this page automatically, so it should move into admin review.",
    };
  }
}

export function toDecimalOrNull(value: number | null) {
  return value === null ? null : new Prisma.Decimal(value);
}

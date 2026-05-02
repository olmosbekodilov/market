import type { PaymentProvider } from "@prisma/client";

export type InternalPaymentStatus =
  | "PAID"
  | "FAILED"
  | "EXPIRED"
  | "CANCELED"
  | "REFUNDED";

type CheckoutSessionInput = {
  paymentId: string;
};

type CheckoutSessionResolution =
  | {
      mode: "local";
    }
  | {
      mode: "redirect";
      url: string;
    };

export type PaymentWebhookPayload = {
  paymentId: string;
  status: InternalPaymentStatus;
};

type PaymentProviderAdapter = {
  provider: PaymentProvider;
  resolveCheckoutSession(input: CheckoutSessionInput): CheckoutSessionResolution;
  getWebhookSecret(): string | null;
  normalizeWebhookPayload(body: unknown): PaymentWebhookPayload | null;
};

function applyPaymentTemplate(template: string, paymentId: string) {
  return template.replaceAll("{paymentId}", paymentId);
}

function normalizeStatus(value: unknown): InternalPaymentStatus | null {
  if (typeof value !== "string") {
    return null;
  }

  const normalized = value.toUpperCase();

  if (["PAID", "FAILED", "EXPIRED", "CANCELED", "REFUNDED"].includes(normalized)) {
    return normalized as InternalPaymentStatus;
  }

  return null;
}

const mockAdapter: PaymentProviderAdapter = {
  provider: "MOCK",
  resolveCheckoutSession() {
    return { mode: "local" };
  },
  getWebhookSecret() {
    return process.env.PAYMENT_WEBHOOK_SECRET ?? null;
  },
  normalizeWebhookPayload(body) {
    if (!body || typeof body !== "object") {
      return null;
    }

    const payload = body as { paymentId?: unknown; status?: unknown };
    const status = normalizeStatus(payload.status);

    if (typeof payload.paymentId !== "string" || !status) {
      return null;
    }

    return {
      paymentId: payload.paymentId,
      status,
    };
  },
};

const paymeAdapter: PaymentProviderAdapter = {
  provider: "PAYME",
  resolveCheckoutSession(input) {
    const template = process.env.PAYME_SANDBOX_CHECKOUT_URL;
    return template
      ? { mode: "redirect", url: applyPaymentTemplate(template, input.paymentId) }
      : { mode: "local" };
  },
  getWebhookSecret() {
    return process.env.PAYME_WEBHOOK_SECRET ?? process.env.PAYMENT_WEBHOOK_SECRET ?? null;
  },
  normalizeWebhookPayload(body) {
    if (!body || typeof body !== "object") {
      return null;
    }

    const payload = body as {
      paymentId?: unknown;
      status?: unknown;
      internalStatus?: unknown;
    };
    const status = normalizeStatus(payload.internalStatus ?? payload.status);

    if (typeof payload.paymentId !== "string" || !status) {
      return null;
    }

    return {
      paymentId: payload.paymentId,
      status,
    };
  },
};

const clickAdapter: PaymentProviderAdapter = {
  provider: "CLICK",
  resolveCheckoutSession(input) {
    const template = process.env.CLICK_SANDBOX_CHECKOUT_URL;
    return template
      ? { mode: "redirect", url: applyPaymentTemplate(template, input.paymentId) }
      : { mode: "local" };
  },
  getWebhookSecret() {
    return process.env.CLICK_WEBHOOK_SECRET ?? process.env.PAYMENT_WEBHOOK_SECRET ?? null;
  },
  normalizeWebhookPayload(body) {
    if (!body || typeof body !== "object") {
      return null;
    }

    const payload = body as {
      paymentId?: unknown;
      status?: unknown;
      internalStatus?: unknown;
    };
    const status = normalizeStatus(payload.internalStatus ?? payload.status);

    if (typeof payload.paymentId !== "string" || !status) {
      return null;
    }

    return {
      paymentId: payload.paymentId,
      status,
    };
  },
};

const adapters: Record<PaymentProvider, PaymentProviderAdapter> = {
  MOCK: mockAdapter,
  PAYME: paymeAdapter,
  CLICK: clickAdapter,
};

export function getConfiguredPaymentProvider(): PaymentProvider {
  const configured = (process.env.PAYMENT_PROVIDER ?? "MOCK").toUpperCase();

  if (configured === "PAYME") {
    return "PAYME";
  }

  if (configured === "CLICK") {
    return "CLICK";
  }

  return "MOCK";
}

export function getPaymentProviderAdapter(provider: PaymentProvider) {
  return adapters[provider];
}

export function resolveCheckoutSession(
  provider: PaymentProvider,
  input: CheckoutSessionInput,
): CheckoutSessionResolution {
  return getPaymentProviderAdapter(provider).resolveCheckoutSession(input);
}

export function resolveConfiguredWebhookSecret() {
  return getPaymentProviderAdapter(getConfiguredPaymentProvider()).getWebhookSecret();
}

export function normalizeConfiguredWebhookPayload(body: unknown): PaymentWebhookPayload | null {
  return getPaymentProviderAdapter(getConfiguredPaymentProvider()).normalizeWebhookPayload(body);
}

export function getPaymentProviderSetupSummary() {
  return {
    activeProvider: getConfiguredPaymentProvider(),
    paymeConfigured: Boolean(process.env.PAYME_SANDBOX_CHECKOUT_URL),
    clickConfigured: Boolean(process.env.CLICK_SANDBOX_CHECKOUT_URL),
  };
}

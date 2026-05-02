import type { Metadata } from "next";
import { CheckoutPage } from "@/features/payments/components/checkout-page";
import { getCurrentLocale } from "@/i18n/server";
import { getTranslations } from "@/i18n/translations";
import { requireCurrentUser } from "@/server/services/auth-service";
import { getManagedSiteContent } from "@/server/services/site-content-service";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getCurrentLocale();
  const t = getTranslations(locale);

  return {
    title: t.checkout.title,
    description: t.checkout.sandboxNote,
  };
}

export default async function CheckoutRoute({
  params,
}: {
  params: Promise<{ paymentId: string }>;
}) {
  const [{ paymentId }, locale, user] = await Promise.all([
    params,
    getCurrentLocale(),
    requireCurrentUser(),
  ]);
  const content = await getManagedSiteContent(locale);

  return (
    <CheckoutPage
      locale={locale}
      paymentId={paymentId}
      sharedContent={content.shared}
      userId={user.id}
    />
  );
}

"use server";

import { revalidatePath } from "next/cache";
import { managedContentKeys } from "@/features/content/content-keys";
import { requireAdminUser } from "@/server/services/auth-service";
import { saveManagedContentSection } from "@/server/services/site-content-service";

function readString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function saveManagedContentSectionAction(formData: FormData) {
  await requireAdminUser();

  const sectionKey = readString(formData, "sectionKey");
  const locale = readString(formData, "locale");

  if (!sectionKey || !locale) {
    return;
  }

  if (sectionKey === managedContentKeys.sharedContentKey && locale === managedContentKeys.sharedLocale) {
    await saveManagedContentSection({
      contentKey: sectionKey,
      locale,
      data: {
        brandName: readString(formData, "brandName"),
        adminBrandName: readString(formData, "adminBrandName"),
        brandTagline: readString(formData, "brandTagline"),
        footerDescription: readString(formData, "footerDescription"),
        footerServiceTitle: readString(formData, "footerServiceTitle"),
        footerAccountTitle: readString(formData, "footerAccountTitle"),
        footerLegalTitle: readString(formData, "footerLegalTitle"),
        logoImageUrl: readString(formData, "logoImageUrl"),
        supportPhone: readString(formData, "supportPhone"),
        telegramUrl: readString(formData, "telegramUrl"),
        whatsappUrl: readString(formData, "whatsappUrl"),
        footerTermsUrl: readString(formData, "footerTermsUrl"),
        footerPrivacyUrl: readString(formData, "footerPrivacyUrl"),
        footerShippingGuideUrl: readString(formData, "footerShippingGuideUrl"),
      },
    });
  }

  if (sectionKey === managedContentKeys.homeContentKey) {
    await saveManagedContentSection({
      contentKey: sectionKey,
      locale,
      data: {
        heroTitle: readString(formData, "heroTitle"),
        heroDescription: readString(formData, "heroDescription"),
        primaryCtaLabel: readString(formData, "primaryCtaLabel"),
        secondaryCtaLabel: readString(formData, "secondaryCtaLabel"),
        heroImageUrl: readString(formData, "heroImageUrl"),
        processTitle: readString(formData, "processTitle"),
        processDescription: readString(formData, "processDescription"),
        processStep1Title: readString(formData, "processStep1Title"),
        processStep1Text: readString(formData, "processStep1Text"),
        processStep2Title: readString(formData, "processStep2Title"),
        processStep2Text: readString(formData, "processStep2Text"),
        processStep3Title: readString(formData, "processStep3Title"),
        processStep3Text: readString(formData, "processStep3Text"),
        processStep4Title: readString(formData, "processStep4Title"),
        processStep4Text: readString(formData, "processStep4Text"),
        trustTitle: readString(formData, "trustTitle"),
        trustDescription: readString(formData, "trustDescription"),
        trustCard1Title: readString(formData, "trustCard1Title"),
        trustCard1Text: readString(formData, "trustCard1Text"),
        trustCard2Title: readString(formData, "trustCard2Title"),
        trustCard2Text: readString(formData, "trustCard2Text"),
        trustCard3Title: readString(formData, "trustCard3Title"),
        trustCard3Text: readString(formData, "trustCard3Text"),
      },
    });
  }

  if (sectionKey === managedContentKeys.supportContentKey) {
    await saveManagedContentSection({
      contentKey: sectionKey,
      locale,
      data: {
        title: readString(formData, "title"),
        description: readString(formData, "description"),
        chatTitle: readString(formData, "chatTitle"),
        chatDescription: readString(formData, "chatDescription"),
        callTitle: readString(formData, "callTitle"),
        callDescription: readString(formData, "callDescription"),
        officeLabel: readString(formData, "officeLabel"),
        linksTitle: readString(formData, "linksTitle"),
        linksDescription: readString(formData, "linksDescription"),
        officialStoresTitle: readString(formData, "officialStoresTitle"),
        officialStore1: readString(formData, "officialStore1"),
        officialStore2: readString(formData, "officialStore2"),
        officialStore3: readString(formData, "officialStore3"),
        officialStore4: readString(formData, "officialStore4"),
        unofficialStoresTitle: readString(formData, "unofficialStoresTitle"),
        unofficialStore1: readString(formData, "unofficialStore1"),
        unofficialStore2: readString(formData, "unofficialStore2"),
        unofficialStore3: readString(formData, "unofficialStore3"),
        paymentTitle: readString(formData, "paymentTitle"),
        paymentFaq1Title: readString(formData, "paymentFaq1Title"),
        paymentFaq1Text: readString(formData, "paymentFaq1Text"),
        paymentFaq2Title: readString(formData, "paymentFaq2Title"),
        paymentFaq2Text: readString(formData, "paymentFaq2Text"),
        paymentFaq3Title: readString(formData, "paymentFaq3Title"),
        paymentFaq3Text: readString(formData, "paymentFaq3Text"),
        supportImageUrl: readString(formData, "supportImageUrl"),
      },
    });
  }

  if (sectionKey === managedContentKeys.requestContentKey) {
    await saveManagedContentSection({
      contentKey: sectionKey,
      locale,
      data: {
        title: readString(formData, "title"),
        description: readString(formData, "description"),
        trustTitle: readString(formData, "trustTitle"),
        trustDescription: readString(formData, "trustDescription"),
      },
    });
  }

  revalidatePath("/");
  revalidatePath("/support");
  revalidatePath("/request");
  revalidatePath("/sign-in");
  revalidatePath("/sign-up");
  revalidatePath("/admin/content");
}

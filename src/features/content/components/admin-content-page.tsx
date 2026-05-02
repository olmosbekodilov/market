"use client";

import { useState } from "react";
import { AdminShell } from "@/components/layout/admin-shell";
import { saveManagedContentSectionAction } from "@/features/content/actions/save-managed-content-section";
import { managedContentKeys } from "@/features/content/content-keys";
import { localeLabels, type AppLocale, appLocales } from "@/i18n/config";
import { getTranslations } from "@/i18n/translations";
import type { ManagedSiteContentEditorState } from "@/server/services/site-content-service";

type AdminContentPageProps = {
  locale: AppLocale;
  content: ManagedSiteContentEditorState;
};

type ContentSection = "shared" | "home" | "support" | "request";

function Field({
  label,
  name,
  defaultValue,
  multiline = false,
}: {
  label: string;
  name: string;
  defaultValue: string;
  multiline?: boolean;
}) {
  return (
    <label className="space-y-2">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      {multiline ? (
        <textarea
          className="min-h-28 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-rose-600"
          defaultValue={defaultValue}
          name={name}
        />
      ) : (
        <input
          className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-rose-600"
          defaultValue={defaultValue}
          name={name}
          type="text"
        />
      )}
    </label>
  );
}

function TabButton({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      className={`rounded-md px-4 py-2 text-sm font-medium transition ${
        active
          ? "bg-slate-900 text-white"
          : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
      }`}
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  );
}

export function AdminContentPage({ locale, content }: AdminContentPageProps) {
  const t = getTranslations(locale);
  const [activeSection, setActiveSection] = useState<ContentSection>("shared");
  const [activeLocale, setActiveLocale] = useState<AppLocale>(locale);
  const localized = content.localized[activeLocale];

  const sectionLabels: Record<ContentSection, string> = {
    shared: t.adminContent.sharedSettings,
    home: t.adminContent.homeSection,
    support: t.adminContent.supportSection,
    request: t.adminContent.requestSection,
  };

  return (
    <AdminShell
      sharedContent={content.shared}
      subtitle={t.adminContent.description}
      title={t.adminContent.title}
    >
      <div className="mx-auto max-w-6xl space-y-8">
        <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:p-6">
          <div className="flex flex-wrap gap-3">
            {(Object.keys(sectionLabels) as ContentSection[]).map((section) => (
              <TabButton
                key={section}
                active={activeSection === section}
                label={sectionLabels[section]}
                onClick={() => setActiveSection(section)}
              />
            ))}
          </div>

          {activeSection !== "shared" ? (
            <div className="mt-4 flex flex-wrap gap-3 border-t border-slate-200 pt-4">
              {appLocales.map((entryLocale) => (
                <TabButton
                  key={entryLocale}
                  active={activeLocale === entryLocale}
                  label={localeLabels[entryLocale]}
                  onClick={() => setActiveLocale(entryLocale)}
                />
              ))}
            </div>
          ) : null}
        </section>

        {activeSection === "shared" ? (
          <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <div className="mb-6">
              <h2 className="text-lg font-medium text-slate-900">{t.adminContent.sharedSettings}</h2>
              <p className="mt-2 text-sm text-slate-500">{t.adminContent.sharedHelp}</p>
            </div>

            <form action={saveManagedContentSectionAction} className="grid gap-4 md:grid-cols-2">
              <input name="sectionKey" type="hidden" value={managedContentKeys.sharedContentKey} />
              <input name="locale" type="hidden" value={managedContentKeys.sharedLocale} />
              <Field defaultValue={content.shared.brandName} label={t.adminContent.brandName} name="brandName" />
              <Field
                defaultValue={content.shared.adminBrandName}
                label={t.adminContent.adminBrandName}
                name="adminBrandName"
              />
              <Field
                defaultValue={content.shared.brandTagline}
                label={t.adminContent.brandTagline}
                name="brandTagline"
                multiline
              />
              <Field
                defaultValue={content.shared.footerDescription}
                label={t.adminContent.footerDescription}
                name="footerDescription"
                multiline
              />
              <Field
                defaultValue={content.shared.footerServiceTitle}
                label={t.adminContent.footerServiceTitle}
                name="footerServiceTitle"
              />
              <Field
                defaultValue={content.shared.footerAccountTitle}
                label={t.adminContent.footerAccountTitle}
                name="footerAccountTitle"
              />
              <Field
                defaultValue={content.shared.footerLegalTitle}
                label={t.adminContent.footerLegalTitle}
                name="footerLegalTitle"
              />
              <Field
                defaultValue={content.shared.logoImageUrl}
                label={t.adminContent.logoImageUrl}
                name="logoImageUrl"
              />
              <Field
                defaultValue={content.shared.supportPhone}
                label={t.adminContent.supportPhone}
                name="supportPhone"
              />
              <Field
                defaultValue={content.shared.telegramUrl}
                label={t.adminContent.telegramUrl}
                name="telegramUrl"
              />
              <Field
                defaultValue={content.shared.whatsappUrl}
                label={t.adminContent.whatsappUrl}
                name="whatsappUrl"
              />
              <Field
                defaultValue={content.shared.footerTermsUrl}
                label={t.adminContent.footerTermsUrl}
                name="footerTermsUrl"
              />
              <Field
                defaultValue={content.shared.footerPrivacyUrl}
                label={t.adminContent.footerPrivacyUrl}
                name="footerPrivacyUrl"
              />
              <Field
                defaultValue={content.shared.footerShippingGuideUrl}
                label={t.adminContent.footerShippingGuideUrl}
                name="footerShippingGuideUrl"
              />
              <div className="md:col-span-2">
                <button className="inline-flex h-11 items-center rounded-md bg-slate-900 px-5 text-sm font-medium text-white transition hover:bg-slate-800">
                  {t.adminContent.saveSection}
                </button>
              </div>
            </form>
          </section>
        ) : null}

        {activeSection === "home" ? (
          <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                {t.adminContent.localeLabel}
              </p>
              <h2 className="mt-2 text-xl font-medium text-slate-900">{localeLabels[activeLocale]}</h2>
            </div>

            <form action={saveManagedContentSectionAction} className="space-y-4 rounded-lg border border-slate-200 p-5">
              <input name="sectionKey" type="hidden" value={managedContentKeys.homeContentKey} />
              <input name="locale" type="hidden" value={activeLocale} />
              <Field defaultValue={localized.home.heroTitle} label={t.adminContent.heroTitle} name="heroTitle" multiline />
              <Field
                defaultValue={localized.home.heroDescription}
                label={t.adminContent.heroDescription}
                name="heroDescription"
                multiline
              />
              <Field
                defaultValue={localized.home.primaryCtaLabel}
                label={t.adminContent.primaryCtaLabel}
                name="primaryCtaLabel"
              />
              <Field
                defaultValue={localized.home.secondaryCtaLabel}
                label={t.adminContent.secondaryCtaLabel}
                name="secondaryCtaLabel"
              />
              <Field
                defaultValue={localized.home.heroImageUrl}
                label={t.adminContent.heroImageUrl}
                name="heroImageUrl"
              />
              <Field defaultValue={localized.home.processTitle} label={t.adminContent.processTitle} name="processTitle" />
              <Field
                defaultValue={localized.home.processDescription}
                label={t.adminContent.processDescription}
                name="processDescription"
                multiline
              />
              <Field defaultValue={localized.home.processStep1Title} label={t.adminContent.processStep1Title} name="processStep1Title" />
              <Field defaultValue={localized.home.processStep1Text} label={t.adminContent.processStep1Text} name="processStep1Text" multiline />
              <Field defaultValue={localized.home.processStep2Title} label={t.adminContent.processStep2Title} name="processStep2Title" />
              <Field defaultValue={localized.home.processStep2Text} label={t.adminContent.processStep2Text} name="processStep2Text" multiline />
              <Field defaultValue={localized.home.processStep3Title} label={t.adminContent.processStep3Title} name="processStep3Title" />
              <Field defaultValue={localized.home.processStep3Text} label={t.adminContent.processStep3Text} name="processStep3Text" multiline />
              <Field defaultValue={localized.home.processStep4Title} label={t.adminContent.processStep4Title} name="processStep4Title" />
              <Field defaultValue={localized.home.processStep4Text} label={t.adminContent.processStep4Text} name="processStep4Text" multiline />
              <Field defaultValue={localized.home.trustTitle} label={t.adminContent.trustTitle} name="trustTitle" />
              <Field
                defaultValue={localized.home.trustDescription}
                label={t.adminContent.trustDescription}
                name="trustDescription"
                multiline
              />
              <Field defaultValue={localized.home.trustCard1Title} label={t.adminContent.trustCard1Title} name="trustCard1Title" />
              <Field defaultValue={localized.home.trustCard1Text} label={t.adminContent.trustCard1Text} name="trustCard1Text" multiline />
              <Field defaultValue={localized.home.trustCard2Title} label={t.adminContent.trustCard2Title} name="trustCard2Title" />
              <Field defaultValue={localized.home.trustCard2Text} label={t.adminContent.trustCard2Text} name="trustCard2Text" multiline />
              <Field defaultValue={localized.home.trustCard3Title} label={t.adminContent.trustCard3Title} name="trustCard3Title" />
              <Field defaultValue={localized.home.trustCard3Text} label={t.adminContent.trustCard3Text} name="trustCard3Text" multiline />
                  <button className="inline-flex h-11 items-center rounded-md bg-rose-800 px-5 text-sm font-medium !text-white hover:bg-rose-900 hover:shadow-md">
                {t.adminContent.saveSection}
              </button>
            </form>
          </section>
        ) : null}

        {activeSection === "support" ? (
          <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                {t.adminContent.localeLabel}
              </p>
              <h2 className="mt-2 text-xl font-medium text-slate-900">{localeLabels[activeLocale]}</h2>
            </div>

            <form action={saveManagedContentSectionAction} className="space-y-4 rounded-lg border border-slate-200 p-5">
              <input name="sectionKey" type="hidden" value={managedContentKeys.supportContentKey} />
              <input name="locale" type="hidden" value={activeLocale} />
              <Field defaultValue={localized.support.title} label={t.adminContent.supportTitle} name="title" />
              <Field
                defaultValue={localized.support.description}
                label={t.adminContent.supportDescription}
                name="description"
                multiline
              />
              <Field defaultValue={localized.support.chatTitle} label={t.adminContent.chatTitle} name="chatTitle" />
              <Field
                defaultValue={localized.support.chatDescription}
                label={t.adminContent.chatDescription}
                name="chatDescription"
                multiline
              />
              <Field defaultValue={localized.support.callTitle} label={t.adminContent.callTitle} name="callTitle" />
              <Field
                defaultValue={localized.support.callDescription}
                label={t.adminContent.callDescription}
                name="callDescription"
                multiline
              />
              <Field defaultValue={localized.support.officeLabel} label={t.adminContent.officeLabel} name="officeLabel" />
              <Field defaultValue={localized.support.linksTitle} label={t.adminContent.linksTitle} name="linksTitle" />
              <Field
                defaultValue={localized.support.linksDescription}
                label={t.adminContent.linksDescription}
                name="linksDescription"
                multiline
              />
              <Field
                defaultValue={localized.support.officialStoresTitle}
                label={t.adminContent.officialStoresTitle}
                name="officialStoresTitle"
              />
              <Field defaultValue={localized.support.officialStore1} label={t.adminContent.officialStore1} name="officialStore1" />
              <Field defaultValue={localized.support.officialStore2} label={t.adminContent.officialStore2} name="officialStore2" />
              <Field defaultValue={localized.support.officialStore3} label={t.adminContent.officialStore3} name="officialStore3" />
              <Field defaultValue={localized.support.officialStore4} label={t.adminContent.officialStore4} name="officialStore4" />
              <Field
                defaultValue={localized.support.unofficialStoresTitle}
                label={t.adminContent.unofficialStoresTitle}
                name="unofficialStoresTitle"
              />
              <Field defaultValue={localized.support.unofficialStore1} label={t.adminContent.unofficialStore1} name="unofficialStore1" />
              <Field defaultValue={localized.support.unofficialStore2} label={t.adminContent.unofficialStore2} name="unofficialStore2" />
              <Field defaultValue={localized.support.unofficialStore3} label={t.adminContent.unofficialStore3} name="unofficialStore3" />
              <Field defaultValue={localized.support.paymentTitle} label={t.adminContent.paymentTitle} name="paymentTitle" />
              <Field defaultValue={localized.support.paymentFaq1Title} label={t.adminContent.paymentFaq1Title} name="paymentFaq1Title" />
              <Field
                defaultValue={localized.support.paymentFaq1Text}
                label={t.adminContent.paymentFaq1Text}
                name="paymentFaq1Text"
                multiline
              />
              <Field defaultValue={localized.support.paymentFaq2Title} label={t.adminContent.paymentFaq2Title} name="paymentFaq2Title" />
              <Field
                defaultValue={localized.support.paymentFaq2Text}
                label={t.adminContent.paymentFaq2Text}
                name="paymentFaq2Text"
                multiline
              />
              <Field defaultValue={localized.support.paymentFaq3Title} label={t.adminContent.paymentFaq3Title} name="paymentFaq3Title" />
              <Field
                defaultValue={localized.support.paymentFaq3Text}
                label={t.adminContent.paymentFaq3Text}
                name="paymentFaq3Text"
                multiline
              />
              <Field
                defaultValue={localized.support.supportImageUrl}
                label={t.adminContent.supportImageUrl}
                name="supportImageUrl"
              />
              <button className="inline-flex h-11 items-center rounded-md bg-slate-900 px-5 text-sm font-medium text-white transition hover:bg-slate-800">
                {t.adminContent.saveSection}
              </button>
            </form>
          </section>
        ) : null}

        {activeSection === "request" ? (
          <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                {t.adminContent.localeLabel}
              </p>
              <h2 className="mt-2 text-xl font-medium text-slate-900">{localeLabels[activeLocale]}</h2>
            </div>

            <form action={saveManagedContentSectionAction} className="space-y-4 rounded-lg border border-slate-200 p-5">
              <input name="sectionKey" type="hidden" value={managedContentKeys.requestContentKey} />
              <input name="locale" type="hidden" value={activeLocale} />
              <Field defaultValue={localized.request.title} label={t.adminContent.requestTitle} name="title" />
              <Field
                defaultValue={localized.request.description}
                label={t.adminContent.requestDescription}
                name="description"
                multiline
              />
              <Field defaultValue={localized.request.trustTitle} label={t.adminContent.requestTrustTitle} name="trustTitle" />
              <Field
                defaultValue={localized.request.trustDescription}
                label={t.adminContent.requestTrustDescription}
                name="trustDescription"
                multiline
              />
              <button className="inline-flex h-11 items-center rounded-md bg-slate-900 px-5 text-sm font-medium text-white transition hover:bg-slate-800">
                {t.adminContent.saveSection}
              </button>
            </form>
          </section>
        ) : null}
      </div>
    </AdminShell>
  );
}

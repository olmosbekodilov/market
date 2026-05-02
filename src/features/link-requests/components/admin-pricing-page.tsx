import Link from "next/link";
import { AdminShell } from "@/components/layout/admin-shell";
import { saveCategoryPricingRuleAction } from "@/features/link-requests/actions/save-category-pricing-rule";
import { saveStoreDomainRuleAction } from "@/features/link-requests/actions/save-store-domain-rule";
import type { AppLocale } from "@/i18n/config";
import { getTranslations } from "@/i18n/translations";
import {
  getCategoryPricingRules,
  getStoreDomainRules,
} from "@/server/services/pricing-rule-service";
import type { SharedSiteContent } from "@/server/services/site-content-service";

export async function AdminPricingPage({
  locale,
  sharedContent,
}: {
  locale: AppLocale;
  sharedContent: SharedSiteContent;
}) {
  const t = getTranslations(locale);
  const [pricingRules, domainRules] = await Promise.all([
    getCategoryPricingRules(),
    getStoreDomainRules(),
  ]);

  const averageCargo = Math.round(
    pricingRules.reduce((sum, rule) => sum + rule.cargoPricePerKgUzs, 0) / pricingRules.length,
  );
  const averageServiceFee =
    pricingRules.reduce((sum, rule) => sum + rule.serviceFeeRate, 0) / pricingRules.length;
  const activeDomainRules = domainRules.filter((rule) => rule.isActive);
  const reviewOnlyDomainCount = activeDomainRules.filter(
    (rule) => rule.trustLevel === "UNTRUSTED",
  ).length;

  const summaryCards = [
    {
      label: t.adminPricing.activeCategories,
      value: String(pricingRules.length),
      text: t.adminPricing.activeCategoriesHelp,
    },
    {
      label: t.adminPricing.avgCargo,
      value: `${averageCargo.toLocaleString()} UZS`,
      text: t.adminPricing.avgCargoHelp,
    },
    {
      label: t.adminPricing.avgServiceFee,
      value: `${averageServiceFee.toFixed(2).replace(/\.00$/, "")}%`,
      text: t.adminPricing.avgServiceFeeHelp,
    },
    {
      label: t.adminPricing.trackedDomains,
      value: String(activeDomainRules.length),
      text: t.adminPricing.trackedDomainsHelp,
    },
  ];

  return (
    <AdminShell
      sharedContent={sharedContent}
      subtitle={t.adminPricing.description}
      title={t.adminPricing.title}
      topBar={
        <Link
          className="inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          href="/admin"
        >
          {t.adminPricing.backToQueue}
        </Link>
      }
    >
      <div className="mx-auto max-w-6xl space-y-6">
        <section className="grid gap-4 md:grid-cols-4">
          {summaryCards.map((card) => (
            <div key={card.label} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
                {card.label}
              </div>
              <div className="mt-2 text-2xl font-semibold text-slate-900">{card.value}</div>
              <p className="mt-2 text-sm text-slate-500">{card.text}</p>
            </div>
          ))}
        </section>

        <section className="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-6 py-4">
            <h2 className="text-lg font-medium text-slate-900">{t.adminPricing.categoryDefaults}</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {pricingRules.map((rule) => (
              <form
                key={rule.categoryKey}
                action={saveCategoryPricingRuleAction}
                className="grid gap-4 px-6 py-5 lg:grid-cols-[1.4fr_repeat(6,minmax(0,1fr))_auto] lg:items-end"
              >
                <input name="categoryKey" type="hidden" value={rule.categoryKey} />
                <div>
                  <div className="text-sm font-medium text-slate-900">{rule.label}</div>
                  <div className="mt-1 text-xs text-slate-500">{rule.categoryKey}</div>
                </div>

                <label className="space-y-1.5">
                  <span className="block text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
                    {t.adminPricing.weight}
                  </span>
                  <input
                    className="h-10 w-full rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-rose-600"
                    defaultValue={rule.defaultWeightGrams}
                    name="defaultWeightGrams"
                  />
                </label>

                <label className="space-y-1.5">
                  <span className="block text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
                    {t.adminPricing.cargoPerKg}
                  </span>
                  <input
                    className="h-10 w-full rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-rose-600"
                    defaultValue={rule.cargoPricePerKgUzs}
                    name="cargoPricePerKgUzs"
                  />
                </label>

                <label className="space-y-1.5">
                  <span className="block text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
                    {t.adminPricing.servicePercent}
                  </span>
                  <input
                    className="h-10 w-full rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-rose-600"
                    defaultValue={rule.serviceFeeRate}
                    name="serviceFeeRate"
                    step="0.001"
                  />
                </label>

                <label className="space-y-1.5">
                  <span className="block text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
                    {t.adminPricing.riskPercent}
                  </span>
                  <input
                    className="h-10 w-full rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-rose-600"
                    defaultValue={rule.riskRate}
                    name="riskRate"
                    step="0.001"
                  />
                </label>

                <label className="space-y-1.5">
                  <span className="block text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
                    {t.adminPricing.minDays}
                  </span>
                  <input
                    className="h-10 w-full rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-rose-600"
                    defaultValue={rule.deliveryMinDays}
                    name="deliveryMinDays"
                  />
                </label>

                <label className="space-y-1.5">
                  <span className="block text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
                    {t.adminPricing.maxDays}
                  </span>
                  <input
                    className="h-10 w-full rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-rose-600"
                    defaultValue={rule.deliveryMaxDays}
                    name="deliveryMaxDays"
                  />
                </label>

                <button
                  className="inline-flex items-center justify-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
                  type="submit"
                >
                  {t.adminPricing.save}
                </button>
              </form>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-200 px-6 py-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-lg font-medium text-slate-900">{t.adminPricing.domainRulesTitle}</h2>
              <p className="mt-1 text-sm text-slate-500">{t.adminPricing.domainRulesDescription}</p>
            </div>
            <div className="rounded-md bg-slate-50 px-4 py-2 text-sm text-slate-600">
              {t.adminPricing.reviewOnlyActive.replace("{count}", String(reviewOnlyDomainCount))}
            </div>
          </div>
          <div className="divide-y divide-slate-100">
            {domainRules.map((rule) => (
              <form
                key={rule.hostname}
                action={saveStoreDomainRuleAction}
                className="grid gap-4 px-6 py-5 lg:grid-cols-[1.15fr_0.9fr_1.35fr_auto_auto]"
              >
                <input name="previousHostname" type="hidden" value={rule.hostname} />

                <label className="space-y-1.5">
                  <span className="block text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
                    {t.adminPricing.hostname}
                  </span>
                  <input
                    className="h-10 w-full rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-rose-600"
                    defaultValue={rule.hostname}
                    name="hostname"
                  />
                </label>

                <label className="space-y-1.5">
                  <span className="block text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
                    {t.adminPricing.trustLevel}
                  </span>
                  <select
                    className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-rose-600"
                    defaultValue={rule.trustLevel}
                    name="trustLevel"
                  >
                    <option value="TRUSTED">{t.adminPricing.trusted}</option>
                    <option value="MARKETPLACE">{t.adminPricing.marketplace}</option>
                    <option value="UNTRUSTED">{t.adminPricing.reviewOnly}</option>
                  </select>
                </label>

                <label className="space-y-1.5">
                  <span className="block text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
                    {t.adminPricing.teamNote}
                  </span>
                  <input
                    className="h-10 w-full rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-rose-600"
                    defaultValue={rule.note ?? ""}
                    name="note"
                    placeholder={t.adminPricing.sourceHint}
                  />
                </label>

                <label className="flex items-center gap-3 pt-7 text-sm text-slate-600">
                  <input
                    className="h-4 w-4 rounded border-slate-300 text-rose-600 focus:ring-rose-600"
                    defaultChecked={rule.isActive}
                    name="isActive"
                    type="checkbox"
                  />
                  {t.adminPricing.active}
                </label>

                <button
                  className="inline-flex items-center justify-center self-end rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
                  type="submit"
                >
                  {t.adminPricing.save}
                </button>
              </form>
            ))}

            <form
              action={saveStoreDomainRuleAction}
              className="grid gap-4 bg-slate-50 px-6 py-5 lg:grid-cols-[1.15fr_0.9fr_1.35fr_auto_auto]"
            >
              <label className="space-y-1.5">
                <span className="block text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
                  {t.adminPricing.newHostname}
                </span>
                <input
                  className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-rose-600"
                  name="hostname"
                  placeholder="example.com"
                />
              </label>

              <label className="space-y-1.5">
                <span className="block text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
                  {t.adminPricing.trustLevel}
                </span>
                <select
                  className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-rose-600"
                  defaultValue="TRUSTED"
                  name="trustLevel"
                >
                  <option value="TRUSTED">{t.adminPricing.trusted}</option>
                  <option value="MARKETPLACE">{t.adminPricing.marketplace}</option>
                  <option value="UNTRUSTED">{t.adminPricing.reviewOnly}</option>
                </select>
              </label>

              <label className="space-y-1.5">
                <span className="block text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
                  {t.adminPricing.teamNote}
                </span>
                <input
                  className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-rose-600"
                  name="note"
                  placeholder={t.adminPricing.optionalNote}
                />
              </label>

              <label className="flex items-center gap-3 pt-7 text-sm text-slate-600">
                <input
                  className="h-4 w-4 rounded border-slate-300 text-rose-600 focus:ring-rose-600"
                  defaultChecked
                  name="isActive"
                  type="checkbox"
                />
                {t.adminPricing.active}
              </label>

              <button
                className="inline-flex items-center justify-center self-end rounded-md bg-rose-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-rose-500"
                type="submit"
              >
                {t.adminPricing.addRule}
              </button>
            </form>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-base font-medium text-slate-900">{t.adminPricing.quoteRules}</h3>
            <div className="mt-5 space-y-4">
              {t.adminPricing.quoteRuleItems.map((item) => (
                <div key={item} className="rounded-md bg-slate-50 p-4 text-sm text-slate-600">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-base font-medium text-slate-900">{t.adminPricing.operationalNotes}</h3>
            <div className="mt-5 rounded-md border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-600">
              {t.adminPricing.operationalNotesBody}
            </div>
          </div>
        </section>
      </div>
    </AdminShell>
  );
}

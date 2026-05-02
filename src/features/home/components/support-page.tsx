import { PublicShell } from "@/components/layout/public-shell";
import { Icon } from "@/components/ui/icon";
import type { AppLocale } from "@/i18n/config";
import { getTranslations } from "@/i18n/translations";
import type { ManagedSiteContent } from "@/server/services/site-content-service";

export function SupportPage({
  locale,
  content,
}: {
  locale: AppLocale;
  content: ManagedSiteContent;
}) {
  const t = getTranslations(locale);
  const officialStores = [
    content.support.officialStore1,
    content.support.officialStore2,
    content.support.officialStore3,
    content.support.officialStore4,
  ].filter(Boolean);
  const unofficialStores = [
    content.support.unofficialStore1,
    content.support.unofficialStore2,
    content.support.unofficialStore3,
  ].filter(Boolean);
  const paymentFaqs = [
    { title: content.support.paymentFaq1Title, text: content.support.paymentFaq1Text },
    { title: content.support.paymentFaq2Title, text: content.support.paymentFaq2Text },
    { title: content.support.paymentFaq3Title, text: content.support.paymentFaq3Text },
  ].filter(({ title, text }) => title || text);

  return (
    <PublicShell content={content.shared}>
      <div className="min-h-[calc(100vh-80px)] bg-[#faf9f8] py-12">
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <div className="mb-16 text-center">
            <h1 className="font-display text-4xl font-medium text-stone-900">
              {content.support.title}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-stone-600">
              {content.support.description}
            </p>
          </div>

          {content.support.supportImageUrl ? (
            <div
              className="mb-12 h-56 rounded-[1.75rem] border border-stone-200 bg-stone-100 shadow-sm"
              style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.1), rgba(255,255,255,0.1)), url(${content.support.supportImageUrl})`,
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
              }}
            />
          ) : null}

          <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="rounded-xl border border-stone-200 bg-white p-6 text-center shadow-sm md:p-8">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-800">
                <Icon className="h-6 w-6" name="forum" />
              </div>
              <h2 className="text-xl font-medium text-stone-900">{content.support.chatTitle}</h2>
              <p className="mt-3 text-sm text-stone-600">{content.support.chatDescription}</p>
              <div className="mt-6 flex gap-3">
                <a
                  className="w-full rounded-md bg-sky-500 px-4 py-3 text-center text-sm font-medium text-white transition hover:bg-sky-600"
                  href={content.shared.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.support.telegram}
                </a>
                <a
                  className="w-full rounded-md bg-emerald-500 px-4 py-3 text-center text-sm font-medium text-white transition hover:bg-emerald-600"
                  href={content.shared.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.support.whatsapp}
                </a>
              </div>
            </article>

            <article className="rounded-xl border border-stone-200 bg-white p-6 text-center shadow-sm md:p-8">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-stone-100 text-stone-700">
                <Icon className="h-6 w-6" name="call" />
              </div>
              <h2 className="text-xl font-medium text-stone-900">{content.support.callTitle}</h2>
              <p className="mt-3 text-sm text-stone-600">{content.support.callDescription}</p>
              <div className="mt-6 font-display text-2xl text-stone-900">{content.shared.supportPhone}</div>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-stone-400">
                {content.support.officeLabel}
              </p>
            </article>
          </div>

          <div className="space-y-12">
            <section>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-200 text-stone-700">
                  <Icon className="h-[18px] w-[18px]" name="link" />
                </div>
                <h2 className="font-display text-2xl font-medium text-stone-900">
                  {content.support.linksTitle}
                </h2>
              </div>

              <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm md:p-8">
                <p className="mb-6 leading-relaxed text-stone-700">{content.support.linksDescription}</p>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="rounded-lg border border-emerald-100 bg-emerald-50/60 p-5">
                    <h3 className="flex items-center gap-2 font-medium text-emerald-900">
                      <Icon className="h-[18px] w-[18px]" name="check_circle" />
                      {content.support.officialStoresTitle}
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-emerald-800/90">
                      {officialStores.map((item) => (
                        <li key={item}>- {item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-lg border border-rose-100 bg-rose-50/60 p-5">
                    <h3 className="flex items-center gap-2 font-medium text-rose-900">
                      <Icon className="h-[18px] w-[18px]" name="error" />
                      {content.support.unofficialStoresTitle}
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-rose-800/90">
                      {unofficialStores.map((item) => (
                        <li key={item}>- {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-200 text-stone-700">
                  <Icon className="h-[18px] w-[18px]" name="shield_lock" />
                </div>
                <h2 className="font-display text-2xl font-medium text-stone-900">
                  {content.support.paymentTitle}
                </h2>
              </div>

              <div className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm">
                {paymentFaqs.map(({ title, text }, index) => (
                  <div
                    key={title}
                    className={`p-6 md:p-8 ${index < paymentFaqs.length - 1 ? "border-b border-stone-100" : ""}`}
                  >
                    <h3 className="text-lg font-medium text-stone-900">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">{text}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}

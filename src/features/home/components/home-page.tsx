import Link from "next/link";
import { PublicShell } from "@/components/layout/public-shell";
import { Icon } from "@/components/ui/icon";
import type { ManagedSiteContent } from "@/server/services/site-content-service";

export function HomePage({
  content,
}: {
  content: ManagedSiteContent;
}) {
  const processSteps = [
    { title: content.home.processStep1Title, text: content.home.processStep1Text },
    { title: content.home.processStep2Title, text: content.home.processStep2Text },
    { title: content.home.processStep3Title, text: content.home.processStep3Text },
    { title: content.home.processStep4Title, text: content.home.processStep4Text },
  ];
  const trustCards = [
    { title: content.home.trustCard1Title, text: content.home.trustCard1Text },
    { title: content.home.trustCard2Title, text: content.home.trustCard2Text },
    { title: content.home.trustCard3Title, text: content.home.trustCard3Text },
  ];

  return (
    <PublicShell content={content.shared}>
      <div className="flex flex-col">
        <section className="mx-auto grid max-w-6xl gap-12 px-4 pb-24 pt-16 md:grid-cols-[minmax(0,1fr)_24rem] md:items-center md:px-8 md:pb-32 md:pt-24">
          <div className="text-center md:text-left">
            <h1 className="font-display text-4xl font-medium leading-tight text-stone-900 md:text-6xl">
              {content.home.heroTitle}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg font-light leading-relaxed text-stone-600 md:mx-0 md:text-xl">
              {content.home.heroDescription}
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row md:justify-start">
              <Link
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-rose-800 px-8 py-4 text-base font-medium !text-white shadow-sm hover:bg-rose-900 hover:shadow-md sm:w-auto"
                href="/request"
              >
                {content.home.primaryCtaLabel}
                <Icon className="h-[18px] w-[18px]" name="arrow_right_alt" />
              </Link>
              <Link
                className="inline-flex w-full items-center justify-center rounded-md border border-stone-300 px-8 py-4 text-base font-medium text-stone-700 transition hover:bg-stone-100 sm:w-auto"
                href="/#how-it-works"
              >
                {content.home.secondaryCtaLabel}
              </Link>
            </div>
          </div>
          <div className="flex justify-center md:justify-end">
            <div
              className="h-[28rem] w-full max-w-sm rounded-[2rem] border border-stone-200 bg-[linear-gradient(180deg,#faf4ef,#f4ebe5)] shadow-sm"
              style={
                content.home.heroImageUrl
                  ? {
                      backgroundImage: `linear-gradient(rgba(255,255,255,0.12), rgba(255,255,255,0.12)), url(${content.home.heroImageUrl})`,
                      backgroundPosition: "center",
                      backgroundRepeat: "no-repeat",
                      backgroundSize: "cover",
                    }
                  : undefined
              }
            />
          </div>
        </section>

        <section className="border-y border-stone-200 bg-white py-24" id="how-it-works">
          <div className="mx-auto max-w-6xl px-4 md:px-8">
            <div className="mb-16 text-center">
              <h2 className="font-display text-3xl font-medium text-stone-900 md:text-4xl">
                {content.home.processTitle}
              </h2>
              <p className="mt-4 text-stone-600">{content.home.processDescription}</p>
            </div>

            <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
              {processSteps.map(({ title, text }, index) => (
                <article key={title} className="text-center">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-stone-200 bg-stone-50 text-rose-800 shadow-sm">
                    <Icon
                      className="h-6 w-6"
                      name={["link", "task_alt", "shield_lock", "local_shipping"][index] as "link" | "task_alt" | "shield_lock" | "local_shipping"}
                    />
                  </div>
                  <h3 className="text-lg font-medium text-stone-900">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-500">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#faf9f8] py-24" id="trust">
          <div className="mx-auto max-w-5xl px-4 text-center md:px-8">
            <h2 className="font-display text-3xl font-medium text-stone-900 md:text-4xl">
              {content.home.trustTitle}
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-stone-600">
              {content.home.trustDescription}
            </p>

            <div className="mt-16 grid grid-cols-1 gap-8 text-left md:grid-cols-3">
              {trustCards.map(({ title, text }) => (
                <article key={title} className="rounded-xl border border-stone-200 bg-white p-8 shadow-sm">
                  <h3 className="text-xl font-medium text-stone-900">{title}</h3>
                  <p className="mt-3 leading-relaxed text-stone-600">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PublicShell>
  );
}

"use client";

import Link from "next/link";
import { useLocale } from "@/components/i18n/locale-provider";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: ErrorPageProps) {
  const { t } = useLocale();
  const message =
    process.env.NODE_ENV === "development"
      ? error.message
      : t.requestError.title;

  return (
    <main className="page-shell flex-1 py-8 sm:py-10">
      <div className="mx-auto w-full max-w-4xl px-5 sm:px-6 lg:px-8">
        <section className="overflow-hidden rounded-[2rem] border border-line bg-white/90 shadow-[var(--shadow)]">
          <div className="border-b border-line bg-[linear-gradient(135deg,rgba(234,215,222,0.88),rgba(250,236,220,0.72))] px-6 py-7 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-muted-strong">
              {t.requestError.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-4xl leading-none text-foreground sm:text-5xl">
              {t.requestError.title}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-strong sm:text-base">
              {t.requestError.description}
            </p>
          </div>

          <div className="grid gap-6 px-6 py-7 sm:px-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
            <div className="space-y-5">
              <div className="rounded-[1.5rem] border border-line bg-surface p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-strong">
                  {t.requestError.whatHappened}
                </p>
                <p className="mt-3 text-sm leading-7 text-muted-strong">{message}</p>
                {error.digest ? (
                  <p className="mt-3 text-xs uppercase tracking-[0.24em] text-muted">
                    {t.requestError.errorDigest}: {error.digest}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-5 text-sm font-semibold text-white transition hover:bg-accent-strong"
                  onClick={reset}
                  type="button"
                >
                  {t.requestError.tryAgain}
                </button>
                <Link
                  className="inline-flex h-12 items-center justify-center rounded-full border border-line bg-white px-5 text-sm font-semibold text-muted-strong transition hover:border-line-strong hover:bg-surface"
                  href="/"
                >
                  {t.nav.backToHome}
                </Link>
                <Link
                  className="inline-flex h-12 items-center justify-center rounded-full border border-line bg-white px-5 text-sm font-semibold text-muted-strong transition hover:border-line-strong hover:bg-surface"
                  href="/admin"
                >
                  {t.nav.adminQueue}
                </Link>
              </div>
            </div>

            <aside className="rounded-[1.5rem] border border-line bg-[#20161a] p-5 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/70">
                {t.requestError.recoveryNotes}
              </p>
              <div className="mt-4 space-y-3 text-sm leading-7 text-white/80">
                {t.requestError.notes.map((note) => (
                  <p key={note}>{note}</p>
                ))}
              </div>
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
}

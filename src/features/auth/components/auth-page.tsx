"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useLocale } from "@/components/i18n/locale-provider";
import { PublicShell } from "@/components/layout/public-shell";
import type { SharedSiteContent } from "@/server/services/site-content-service";

type AuthPageProps = {
  mode: "sign-in" | "sign-up";
  sharedContent?: SharedSiteContent;
};

type AuthState = {
  message: string;
  isError: boolean;
};

export function AuthPage({ mode, sharedContent }: AuthPageProps) {
  const isSignIn = mode === "sign-in";
  const router = useRouter();
  const { t } = useLocale();
  const [state, setState] = useState<AuthState>({ message: "", isError: false });
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsPending(true);
    setState({ message: "", isError: false });

    const formData = new FormData(event.currentTarget);
    const payload = {
      firstName: String(formData.get("firstName") || ""),
      lastName: String(formData.get("lastName") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      password: String(formData.get("password") || ""),
      confirmPassword: String(formData.get("confirmPassword") || ""),
    };

    if (!isSignIn && payload.password !== payload.confirmPassword) {
      setState({ message: t.auth.passwordsDoNotMatch, isError: true });
      setIsPending(false);
      return;
    }

    const endpoint = isSignIn ? "/api/auth/sign-in" : "/api/auth/sign-up";
    const body = isSignIn
      ? { email: payload.email, password: payload.password }
      : {
          firstName: payload.firstName,
          lastName: payload.lastName,
          email: payload.email,
          phone: payload.phone || undefined,
          password: payload.password,
        };

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      });
      const result = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !result.ok) {
        setState({
          message: result.message || t.auth.authFailed,
          isError: true,
        });
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setState({
        message: t.auth.serverRetry,
        isError: true,
      });
    } finally {
      setIsPending(false);
    }
  }

  return (
    <PublicShell content={sharedContent}>
      <section className="px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-sm md:p-10">
          <div className="mb-8">
            <h1 className="font-display text-3xl font-medium text-stone-900">
              {isSignIn ? t.auth.signInTitle : t.auth.signUpTitle}
            </h1>
            <p className="mt-3 text-stone-600">
              {isSignIn
                ? t.auth.signInDescription
                : t.auth.signUpDescription}
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {!isSignIn ? (
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="space-y-2 text-sm text-stone-700">
                  <span>{t.auth.firstName}</span>
                  <input
                    className="h-12 w-full rounded-md border border-stone-300 px-3 outline-none transition focus:border-rose-700 focus:ring-2 focus:ring-rose-100"
                    name="firstName"
                    required
                  />
                </label>
                <label className="space-y-2 text-sm text-stone-700">
                  <span>{t.auth.lastName}</span>
                  <input
                    className="h-12 w-full rounded-md border border-stone-300 px-3 outline-none transition focus:border-rose-700 focus:ring-2 focus:ring-rose-100"
                    name="lastName"
                    required
                  />
                </label>
              </div>
            ) : null}

            <label className="space-y-2 text-sm text-stone-700">
              <span>{t.auth.email}</span>
              <input
                className="h-12 w-full rounded-md border border-stone-300 px-3 outline-none transition focus:border-rose-700 focus:ring-2 focus:ring-rose-100"
                name="email"
                required
                type="email"
              />
            </label>

            {!isSignIn ? (
              <label className="space-y-2 text-sm text-stone-700">
                <span>{t.auth.phone}</span>
                <input
                  className="h-12 w-full rounded-md border border-stone-300 px-3 outline-none transition focus:border-rose-700 focus:ring-2 focus:ring-rose-100"
                  name="phone"
                  type="tel"
                />
              </label>
            ) : null}

            <label className="space-y-2 text-sm text-stone-700">
              <span>{t.auth.password}</span>
              <input
                className="h-12 w-full rounded-md border border-stone-300 px-3 outline-none transition focus:border-rose-700 focus:ring-2 focus:ring-rose-100"
                minLength={8}
                name="password"
                required
                type="password"
              />
            </label>

            {!isSignIn ? (
              <label className="space-y-2 text-sm text-stone-700">
                <span>{t.auth.confirmPassword}</span>
                <input
                  className="h-12 w-full rounded-md border border-stone-300 px-3 outline-none transition focus:border-rose-700 focus:ring-2 focus:ring-rose-100"
                  minLength={8}
                  name="confirmPassword"
                  required
                  type="password"
                />
              </label>
            ) : null}

            {state.message ? (
              <div
                className={`rounded-md px-4 py-3 text-sm ${
                  state.isError
                    ? "bg-rose-50 text-rose-900"
                    : "bg-emerald-50 text-emerald-900"
                }`}
              >
                {state.message}
              </div>
            ) : null}

            <button
              className="mt-2 inline-flex w-full items-center justify-center rounded-md bg-rose-800 px-4 py-3.5 text-sm font-medium !text-white shadow-sm hover:bg-rose-900 hover:shadow-md disabled:opacity-70"
              disabled={isPending}
              type="submit"
            >
              {isPending
                ? isSignIn
                  ? t.auth.signingIn
                  : t.auth.creatingAccount
                : isSignIn
                  ? t.auth.signIn
                  : t.auth.createAccount}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-stone-500">
            {isSignIn ? t.auth.noAccountYet : t.auth.alreadyHaveAccount}{" "}
            <Link
              className="font-medium text-rose-800 transition hover:text-rose-900"
              href={isSignIn ? "/sign-up" : "/sign-in"}
            >
              {isSignIn ? t.auth.createOne : t.auth.signIn}
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

"use client";

import { useState } from "react";
import { useLocale } from "@/components/i18n/locale-provider";

type PasswordFormState = {
  message: string;
  isError: boolean;
};

export function PasswordForm() {
  const { t } = useLocale();
  const [state, setState] = useState<PasswordFormState>({ message: "", isError: false });
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsPending(true);
    setState({ message: "", isError: false });

    const formData = new FormData(event.currentTarget);
    const payload = {
      currentPassword: String(formData.get("currentPassword") || ""),
      newPassword: String(formData.get("newPassword") || ""),
      confirmPassword: String(formData.get("confirmPassword") || ""),
    };

    try {
      const response = await fetch("/api/account/password", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !result.ok) {
        setState({
          message: result.message || t.profile.passwordSaveError,
          isError: true,
        });
        return;
      }

      setState({
        message: t.profile.passwordSaveSuccess,
        isError: false,
      });
      event.currentTarget.reset();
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
    <form className="max-w-md space-y-6" onSubmit={handleSubmit}>
      <label className="space-y-1.5">
        <span className="block text-sm font-medium text-stone-700">{t.profile.passwordCurrent}</span>
        <input
          className="h-11 w-full rounded-md border border-stone-300 px-3 outline-none focus:border-rose-700"
          name="currentPassword"
          required
          type="password"
        />
      </label>
      <label className="space-y-1.5">
        <span className="block text-sm font-medium text-stone-700">{t.profile.passwordNew}</span>
        <input
          className="h-11 w-full rounded-md border border-stone-300 px-3 outline-none focus:border-rose-700"
          minLength={8}
          name="newPassword"
          required
          type="password"
        />
      </label>
      <label className="space-y-1.5">
        <span className="block text-sm font-medium text-stone-700">{t.profile.passwordConfirmNew}</span>
        <input
          className="h-11 w-full rounded-md border border-stone-300 px-3 outline-none focus:border-rose-700"
          minLength={8}
          name="confirmPassword"
          required
          type="password"
        />
      </label>

      {state.message ? (
        <div
          className={`rounded-md px-4 py-3 text-sm ${
            state.isError ? "bg-rose-50 text-rose-900" : "bg-emerald-50 text-emerald-900"
          }`}
        >
          {state.message}
        </div>
      ) : null}

      <button
        className="inline-flex items-center justify-center rounded-md border border-stone-300 px-5 py-3 text-sm font-medium text-stone-700 transition hover:bg-stone-50 disabled:opacity-70"
        disabled={isPending}
        type="submit"
      >
        {isPending ? t.profile.updatingPassword : t.profile.updatePassword}
      </button>
    </form>
  );
}

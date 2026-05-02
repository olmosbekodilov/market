"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useLocale } from "@/components/i18n/locale-provider";

export function SignOutButton() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);
  const { t } = useLocale();

  async function handleSignOut() {
    setIsPending(true);

    try {
      await fetch("/api/auth/sign-out", { method: "POST" });
      router.push("/sign-in");
      router.refresh();
    } finally {
      setIsPending(false);
    }
  }

  return (
    <button
      className="hidden text-sm font-medium text-stone-500 transition hover:text-stone-900 disabled:opacity-60 md:inline-flex"
      disabled={isPending}
      onClick={handleSignOut}
      type="button"
    >
      {isPending ? t.actions.signingOut : t.actions.signOut}
    </button>
  );
}

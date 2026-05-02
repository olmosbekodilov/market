"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useLocale } from "@/components/i18n/locale-provider";
import type { AccountProfile } from "@/server/services/auth-service";

type ProfileFormState = {
  message: string;
  isError: boolean;
};

function formatLanguage(value: string | null | undefined) {
  switch (value) {
    case "ru":
      return "ru";
    case "uz":
      return "uz";
    default:
      return "en";
  }
}

export function ProfileForm({ profile }: { profile: AccountProfile }) {
  const { t, labels } = useLocale();
  const router = useRouter();
  const [state, setState] = useState<ProfileFormState>({ message: "", isError: false });
  const [isPending, setIsPending] = useState(false);
  const user = profile.user;
  const address = profile.defaultAddress;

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
      telegramUsername: String(formData.get("telegramUsername") || ""),
      whatsappPhone: String(formData.get("whatsappPhone") || ""),
      preferredLanguage: String(formData.get("preferredLanguage") || "en"),
      preferredContact: String(formData.get("preferredContact") || "EMAIL"),
      address: {
        recipientName: String(formData.get("recipientName") || ""),
        phone: String(formData.get("addressPhone") || ""),
        country: String(formData.get("country") || ""),
        region: String(formData.get("region") || ""),
        city: String(formData.get("city") || ""),
        streetLine1: String(formData.get("streetLine1") || ""),
        streetLine2: String(formData.get("streetLine2") || ""),
        postalCode: String(formData.get("postalCode") || ""),
      },
    };

    try {
      const response = await fetch("/api/account/profile", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !result.ok) {
        setState({
          message: result.message || t.profile.profileSaveError,
          isError: true,
        });
        return;
      }

      setState({
        message: t.profile.profileSaveSuccess,
        isError: false,
      });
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
    <form className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm md:p-8" onSubmit={handleSubmit}>
      <h2 className="mb-6 text-lg font-medium text-stone-900">{t.profile.personalDetails}</h2>
      <div className="grid gap-6 md:grid-cols-2">
        <label className="space-y-1.5">
          <span className="block text-sm font-medium text-stone-700">{t.profile.firstName}</span>
          <input
            className="h-11 w-full rounded-md border border-stone-300 px-3 outline-none focus:border-rose-700"
            defaultValue={user.firstName ?? ""}
            name="firstName"
            required
          />
        </label>

        <label className="space-y-1.5">
          <span className="block text-sm font-medium text-stone-700">{t.profile.lastName}</span>
          <input
            className="h-11 w-full rounded-md border border-stone-300 px-3 outline-none focus:border-rose-700"
            defaultValue={user.lastName ?? ""}
            name="lastName"
            required
          />
        </label>

        <label className="space-y-1.5 md:col-span-2">
          <span className="block text-sm font-medium text-stone-700">{t.profile.emailAddress}</span>
          <input
            className="h-11 w-full rounded-md border border-stone-300 px-3 outline-none focus:border-rose-700"
            defaultValue={user.email ?? ""}
            name="email"
            required
            type="email"
          />
        </label>
      </div>

      <div className="mt-8 border-t border-stone-100 pt-8">
        <h2 className="mb-6 text-lg font-medium text-stone-900">{t.profile.contactPreferences}</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <label className="space-y-1.5">
            <span className="block text-sm font-medium text-stone-700">{t.profile.phoneNumber}</span>
            <input
              className="h-11 w-full rounded-md border border-stone-300 px-3 outline-none focus:border-rose-700"
              defaultValue={user.phone ?? ""}
              name="phone"
            />
          </label>

          <label className="space-y-1.5">
            <span className="block text-sm font-medium text-stone-700">{t.profile.preferredLanguage}</span>
            <select
              className="h-11 w-full rounded-md border border-stone-300 px-3 outline-none focus:border-rose-700"
              defaultValue={formatLanguage(user.preferredLanguage)}
              name="preferredLanguage"
            >
              <option value="en">{labels.en}</option>
              <option value="ru">{labels.ru}</option>
              <option value="uz">{labels.uz}</option>
            </select>
          </label>

          <label className="space-y-1.5">
            <span className="block text-sm font-medium text-stone-700">{t.profile.telegramUsername}</span>
            <input
              className="h-11 w-full rounded-md border border-stone-300 px-3 outline-none focus:border-rose-700"
              defaultValue={user.telegramUsername ?? ""}
              name="telegramUsername"
            />
          </label>

          <label className="space-y-1.5">
            <span className="block text-sm font-medium text-stone-700">{t.profile.preferredContactMethod}</span>
            <select
              className="h-11 w-full rounded-md border border-stone-300 px-3 outline-none focus:border-rose-700"
              defaultValue={user.preferredContact}
              name="preferredContact"
            >
              <option value="EMAIL">{t.auth.email}</option>
              <option value="TELEGRAM">Telegram</option>
              <option value="WHATSAPP">WhatsApp</option>
              <option value="PHONE">{t.adminDetail.phoneCall}</option>
            </select>
          </label>

          <label className="space-y-1.5 md:col-span-2">
            <span className="block text-sm font-medium text-stone-700">{t.profile.whatsappNumber}</span>
            <input
              className="h-11 w-full rounded-md border border-stone-300 px-3 outline-none focus:border-rose-700"
              defaultValue={user.whatsappPhone ?? ""}
              name="whatsappPhone"
            />
          </label>
        </div>
      </div>

      <div className="mt-8 border-t border-stone-100 pt-8">
        <h2 className="mb-6 text-lg font-medium text-stone-900">{t.profile.deliveryAddress}</h2>
        <div className="space-y-6">
          <label className="space-y-1.5">
            <span className="block text-sm font-medium text-stone-700">{t.profile.recipientName}</span>
            <input
              className="h-11 w-full rounded-md border border-stone-300 px-3 outline-none focus:border-rose-700"
              defaultValue={address?.recipientName ?? [user.firstName, user.lastName].filter(Boolean).join(" ")}
              name="recipientName"
              required
            />
          </label>

          <div className="grid gap-6 md:grid-cols-2">
            <label className="space-y-1.5">
              <span className="block text-sm font-medium text-stone-700">{t.profile.deliveryPhone}</span>
              <input
                className="h-11 w-full rounded-md border border-stone-300 px-3 outline-none focus:border-rose-700"
                defaultValue={address?.phone ?? user.phone ?? ""}
                name="addressPhone"
                required
              />
            </label>

            <label className="space-y-1.5">
              <span className="block text-sm font-medium text-stone-700">{t.profile.country}</span>
              <input
                className="h-11 w-full rounded-md border border-stone-300 px-3 outline-none focus:border-rose-700"
                defaultValue={address?.country ?? "Uzbekistan"}
                name="country"
                required
              />
            </label>
          </div>

          <label className="space-y-1.5">
            <span className="block text-sm font-medium text-stone-700">{t.profile.streetAddress}</span>
            <input
              className="h-11 w-full rounded-md border border-stone-300 px-3 outline-none focus:border-rose-700"
              defaultValue={address?.streetLine1 ?? ""}
              name="streetLine1"
              required
            />
          </label>

          <label className="space-y-1.5">
            <span className="block text-sm font-medium text-stone-700">{t.profile.addressLine2}</span>
            <input
              className="h-11 w-full rounded-md border border-stone-300 px-3 outline-none focus:border-rose-700"
              defaultValue={address?.streetLine2 ?? ""}
              name="streetLine2"
            />
          </label>

          <div className="grid gap-6 md:grid-cols-3">
            <label className="space-y-1.5">
              <span className="block text-sm font-medium text-stone-700">{t.profile.city}</span>
              <input
                className="h-11 w-full rounded-md border border-stone-300 px-3 outline-none focus:border-rose-700"
                defaultValue={address?.city ?? "Tashkent"}
                name="city"
                required
              />
            </label>
            <label className="space-y-1.5">
              <span className="block text-sm font-medium text-stone-700">{t.profile.region}</span>
              <input
                className="h-11 w-full rounded-md border border-stone-300 px-3 outline-none focus:border-rose-700"
                defaultValue={address?.region ?? ""}
                name="region"
                required
              />
            </label>
            <label className="space-y-1.5">
              <span className="block text-sm font-medium text-stone-700">{t.profile.postalCode}</span>
              <input
                className="h-11 w-full rounded-md border border-stone-300 px-3 outline-none focus:border-rose-700"
                defaultValue={address?.postalCode ?? ""}
                name="postalCode"
              />
            </label>
          </div>
        </div>
      </div>

      {state.message ? (
        <div
          className={`mt-6 rounded-md px-4 py-3 text-sm ${
            state.isError ? "bg-rose-50 text-rose-900" : "bg-emerald-50 text-emerald-900"
          }`}
        >
          {state.message}
        </div>
      ) : null}

      <div className="mt-8 flex justify-end">
        <button
              className="inline-flex items-center justify-center rounded-md bg-rose-800 px-8 py-3 text-sm font-medium !text-white hover:bg-rose-900 hover:shadow-md disabled:opacity-70"
          disabled={isPending}
          type="submit"
        >
          {isPending ? t.profile.saving : t.profile.saveChanges}
        </button>
      </div>
    </form>
  );
}

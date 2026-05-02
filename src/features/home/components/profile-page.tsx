import { CustomerShell } from "@/components/layout/customer-shell";
import { PasswordForm } from "@/features/home/components/password-form";
import { ProfileForm } from "@/features/home/components/profile-form";
import { getTranslations } from "@/i18n/translations";
import type { AccountProfile } from "@/server/services/auth-service";
import type { AppLocale } from "@/i18n/config";
import type { SharedSiteContent } from "@/server/services/site-content-service";

export function ProfilePage({
  profile,
  locale,
  sharedContent,
}: {
  profile: AccountProfile;
  locale: AppLocale;
  sharedContent: SharedSiteContent;
}) {
  const t = getTranslations(locale);

  return (
    <CustomerShell sharedContent={sharedContent}>
      <div className="mx-auto max-w-3xl space-y-8">
        <div>
          <h1 className="font-display text-3xl font-medium text-stone-900">{t.profile.title}</h1>
          <p className="mt-2 text-stone-600">{t.profile.description}</p>
        </div>

        <ProfileForm profile={profile} />

        <section className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-6 text-lg font-medium text-stone-900">{t.profile.security}</h2>
          <PasswordForm />
        </section>
      </div>
    </CustomerShell>
  );
}

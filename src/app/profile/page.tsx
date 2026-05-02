import type { Metadata } from "next";
import { ProfilePage } from "@/features/home/components/profile-page";
import { getCurrentLocale } from "@/i18n/server";
import { getTranslations } from "@/i18n/translations";
import { getAccountProfile, requireCurrentUser } from "@/server/services/auth-service";
import { getManagedSiteContent } from "@/server/services/site-content-service";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getCurrentLocale();
  const t = getTranslations(locale);

  return {
    title: t.profile.title,
    description: t.profile.description,
  };
}

export default async function Page() {
  const [locale, user] = await Promise.all([getCurrentLocale(), requireCurrentUser()]);
  const [profile, content] = await Promise.all([
    getAccountProfile(user.id),
    getManagedSiteContent(locale),
  ]);

  if (!profile) {
    return (
      <ProfilePage
        locale={locale}
        profile={{ user, defaultAddress: null }}
        sharedContent={content.shared}
      />
    );
  }

  return <ProfilePage locale={locale} profile={profile} sharedContent={content.shared} />;
}

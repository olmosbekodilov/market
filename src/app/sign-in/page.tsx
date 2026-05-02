import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthPage } from "@/features/auth/components/auth-page";
import { getCurrentLocale } from "@/i18n/server";
import { getTranslations } from "@/i18n/translations";
import { getCurrentUser } from "@/server/services/auth-service";
import { getManagedSiteContent } from "@/server/services/site-content-service";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getCurrentLocale();
  const t = getTranslations(locale);

  return {
    title: t.auth.signInTitle,
    description: t.auth.signInDescription,
  };
}

export default async function SignInPage() {
  const [locale, user] = await Promise.all([getCurrentLocale(), getCurrentUser()]);

  if (user) {
    redirect("/dashboard");
  }

  const content = await getManagedSiteContent(locale);

  return <AuthPage key={locale} mode="sign-in" sharedContent={content.shared} />;
}

import { HomePage } from "@/features/home/components/home-page";
import { getCurrentLocale } from "@/i18n/server";
import { getManagedSiteContent } from "@/server/services/site-content-service";

export default async function Page() {
  const locale = await getCurrentLocale();
  const content = await getManagedSiteContent(locale);

  return <HomePage content={content} />;
}

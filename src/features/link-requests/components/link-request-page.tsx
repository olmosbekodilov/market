import { CustomerShell } from "@/components/layout/customer-shell";
import { PasteLinkForm } from "@/features/link-requests/components/paste-link-form";
import type { AppLocale } from "@/i18n/config";
import type { ManagedSiteContent } from "@/server/services/site-content-service";

export function LinkRequestPage({
  locale,
  content,
}: {
  locale: AppLocale;
  content: ManagedSiteContent;
}) {
  return (
    <CustomerShell sharedContent={content.shared}>
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-medium text-stone-900">{content.request.title}</h1>
          <p className="mt-2 text-stone-600">{content.request.description}</p>
        </div>

        <div className="mb-8 rounded-lg border border-rose-100 bg-rose-50 p-4 text-sm text-rose-900">
          <p className="font-medium">{content.request.trustTitle}</p>
          <p className="mt-1 opacity-90">{content.request.trustDescription}</p>
        </div>

        <PasteLinkForm locale={locale} />
      </div>
    </CustomerShell>
  );
}

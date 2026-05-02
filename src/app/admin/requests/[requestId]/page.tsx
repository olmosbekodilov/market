import { redirect } from "next/navigation";

export default async function LegacyAdminRequestDetailPage({
  params,
}: {
  params: Promise<{ requestId: string }>;
}) {
  const { requestId } = await params;
  redirect(`/admin/request/${requestId}`);
}

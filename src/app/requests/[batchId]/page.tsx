import { redirect } from "next/navigation";

export default async function LegacyRequestsPage({
  params,
}: {
  params: Promise<{ batchId: string }>;
}) {
  const { batchId } = await params;
  redirect(`/request/${batchId}/status`);
}

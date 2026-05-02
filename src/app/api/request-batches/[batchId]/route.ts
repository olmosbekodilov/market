import { NextResponse } from "next/server";
import { getCurrentLocale } from "@/i18n/server";
import { getRequestBatchCustomerState } from "@/server/services/link-request-service";

export async function GET(
  _request: Request,
  context: RouteContext<"/api/request-batches/[batchId]">,
) {
  const { batchId } = await context.params;
  const locale = await getCurrentLocale();
  const values = {
    items: [],
    batchNote: "",
  };
  const state = await getRequestBatchCustomerState(batchId, values, locale);

  if (!state) {
    return NextResponse.json(
      {
        message: "Request batch not found.",
      },
      {
        status: 404,
      },
    );
  }

  return NextResponse.json(state);
}

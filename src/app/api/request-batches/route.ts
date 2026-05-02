import { NextResponse } from "next/server";
import { submitLinkRequestPayload } from "@/features/link-requests/lib/submit-link-request-payload";
import { initialLinkRequestFormState, type RequestBatchFormValues } from "@/features/link-requests/types";
import { getCurrentLocale } from "@/i18n/server";
import { getCurrentUser } from "@/server/services/auth-service";

export async function POST(request: Request) {
  try {
    const locale = await getCurrentLocale();
    const user = await getCurrentUser();
    const requestBody = (await request.json()) as {
      submissionKey?: string;
      payload: RequestBatchFormValues;
    };
    const result = await submitLinkRequestPayload(requestBody.payload, {
      submissionKey: requestBody.submissionKey,
      locale,
      userId: user?.id,
    });

    return NextResponse.json(result, {
      status: result.status === "error" ? 400 : 200,
    });
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error("request-batches route failed", error);
    }

    return NextResponse.json(
      {
        ...initialLinkRequestFormState,
        status: "error",
        message:
          process.env.NODE_ENV === "development" && error instanceof Error
            ? error.message
            : "We could not submit this request batch just yet. Please retry in a moment.",
      },
      {
        status: 500,
      },
    );
  }
}

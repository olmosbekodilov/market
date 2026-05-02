import { NextResponse } from "next/server";
import { z } from "zod";
import {
  requireCurrentUser,
  updateCurrentUserProfile,
} from "@/server/services/auth-service";

const profileSchema = z.object({
  firstName: z.string().trim().min(1),
  lastName: z.string().trim().min(1),
  email: z.string().trim().email(),
  phone: z.string().trim().optional(),
  telegramUsername: z.string().trim().optional(),
  whatsappPhone: z.string().trim().optional(),
  preferredLanguage: z.enum(["en", "ru", "uz"]),
  preferredContact: z.enum(["EMAIL", "TELEGRAM", "WHATSAPP", "PHONE"]),
  address: z.object({
    recipientName: z.string().trim().min(1),
    phone: z.string().trim().min(1),
    country: z.string().trim().min(1),
    region: z.string().trim().min(1),
    city: z.string().trim().min(1),
    streetLine1: z.string().trim().min(1),
    streetLine2: z.string().trim().optional(),
    postalCode: z.string().trim().optional(),
  }),
});

export async function POST(request: Request) {
  const user = await requireCurrentUser();
  const body = await request.json();
  const parsed = profileSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Please complete the profile form correctly." },
      { status: 400 },
    );
  }

  const result = await updateCurrentUserProfile(user.id, {
    ...parsed.data,
    address: {
      ...parsed.data.address,
      streetLine2: parsed.data.address.streetLine2 ?? null,
      postalCode: parsed.data.address.postalCode ?? null,
    },
  });
  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}

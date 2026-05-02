import { NextResponse } from "next/server";
import { z } from "zod";
import {
  requireCurrentUser,
  updateCurrentUserPassword,
} from "@/server/services/auth-service";

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1),
    newPassword: z.string().min(8),
    confirmPassword: z.string().min(8),
  })
  .refine((value) => value.newPassword === value.confirmPassword, {
    message: "New passwords do not match.",
    path: ["confirmPassword"],
  });

export async function POST(request: Request) {
  const user = await requireCurrentUser();
  const body = await request.json();
  const parsed = passwordSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: parsed.error.issues[0]?.message || "Please check your password form." },
      { status: 400 },
    );
  }

  const result = await updateCurrentUserPassword({
    userId: user.id,
    currentPassword: parsed.data.currentPassword,
    newPassword: parsed.data.newPassword,
  });

  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}

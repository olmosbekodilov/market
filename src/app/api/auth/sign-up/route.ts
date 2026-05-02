import { NextResponse } from "next/server";
import { z } from "zod";
import { signUpWithPassword } from "@/server/services/auth-service";

const signUpSchema = z.object({
  firstName: z.string().trim().min(1),
  lastName: z.string().trim().min(1),
  email: z.string().trim().email(),
  phone: z.string().trim().optional(),
  password: z.string().min(8),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = signUpSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Please fill every field correctly." },
      { status: 400 },
    );
  }

  const result = await signUpWithPassword(parsed.data);
  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}

import { NextResponse } from "next/server";
import { z } from "zod";
import { signInWithPassword } from "@/server/services/auth-service";

const signInSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = signInSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Please enter a valid email and password." },
      { status: 400 },
    );
  }

  const result = await signInWithPassword(parsed.data);
  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}

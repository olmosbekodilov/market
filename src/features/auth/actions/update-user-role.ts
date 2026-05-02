"use server";

import { revalidatePath } from "next/cache";
import type { UserRole } from "@prisma/client";
import { requireAdminUser, updateUserRoleAsAdmin } from "@/server/services/auth-service";

const supportedRoles = new Set<UserRole>(["ADMIN", "CUSTOMER"]);

export async function updateUserRoleAction(formData: FormData) {
  const admin = await requireAdminUser();
  const targetUserId = formData.get("targetUserId");
  const nextRole = formData.get("nextRole");

  if (
    typeof targetUserId !== "string" ||
    typeof nextRole !== "string" ||
    !supportedRoles.has(nextRole as UserRole)
  ) {
    return;
  }

  await updateUserRoleAsAdmin({
    targetUserId,
    nextRole: nextRole as UserRole,
    actingUserId: admin.id,
  });

  revalidatePath("/admin");
  revalidatePath("/admin/users");
}

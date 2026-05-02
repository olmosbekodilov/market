import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Address, ContactChannel, User, UserRole } from "@prisma/client";
import { getDbClient } from "@/server/db/client";

const sessionCookieName = "atelier-session";
const sessionDurationMs = 1000 * 60 * 60 * 24 * 30;

export type AuthUser = Pick<
  User,
  | "id"
  | "email"
  | "firstName"
  | "lastName"
  | "phone"
  | "telegramUsername"
  | "whatsappPhone"
  | "preferredLanguage"
  | "preferredContact"
  | "role"
>;

export type ProfileAddress = Pick<
  Address,
  | "recipientName"
  | "phone"
  | "country"
  | "region"
  | "city"
  | "streetLine1"
  | "streetLine2"
  | "postalCode"
>;

export type AccountProfile = {
  user: AuthUser;
  defaultAddress: ProfileAddress | null;
};

export type AdminUserListItem = Pick<
  User,
  | "id"
  | "email"
  | "firstName"
  | "lastName"
  | "phone"
  | "preferredLanguage"
  | "role"
  | "createdAt"
>;

function hashSessionToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

function verifyPassword(password: string, storedHash: string) {
  const [salt, hash] = storedHash.split(":");

  if (!salt || !hash) {
    return false;
  }

  const derived = scryptSync(password, salt, 64);
  const hashBuffer = Buffer.from(hash, "hex");

  if (derived.length !== hashBuffer.length) {
    return false;
  }

  return timingSafeEqual(derived, hashBuffer);
}

async function setSessionCookie(token: string, expiresAt: Date) {
  const cookieStore = await cookies();
  cookieStore.set(sessionCookieName, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(sessionCookieName);
}

async function createSession(userId: string) {
  const db = getDbClient();

  if (!db) {
    throw new Error("Database connection is required for authentication.");
  }

  const token = randomBytes(32).toString("hex");
  const tokenHash = hashSessionToken(token);
  const expiresAt = new Date(Date.now() + sessionDurationMs);

  await db.authSession.create({
    data: {
      userId,
      tokenHash,
      expiresAt,
    },
  });

  await setSessionCookie(token, expiresAt);
}

function toAuthUser(user: AuthUser): AuthUser {
  return user;
}

export async function signUpWithPassword(input: {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  password: string;
}) {
  const db = getDbClient();

  if (!db) {
    return { ok: false as const, message: "Database connection is unavailable." };
  }

  const email = input.email.trim().toLowerCase();
  const phone = input.phone?.trim() || null;

  const existing = await db.user.findFirst({
    where: {
      OR: [{ email }, ...(phone ? [{ phone }] : [])],
    },
    select: { id: true },
  });

  if (existing) {
    return { ok: false as const, message: "An account with these details already exists." };
  }

  const user = await db.user.create({
    data: {
      firstName: input.firstName.trim(),
      lastName: input.lastName.trim(),
      email,
      phone,
      passwordHash: hashPassword(input.password),
    },
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      phone: true,
      telegramUsername: true,
      whatsappPhone: true,
      preferredLanguage: true,
      preferredContact: true,
      role: true,
    },
  });

  await createSession(user.id);

  return { ok: true as const, user: toAuthUser(user) };
}

export async function signInWithPassword(input: { email: string; password: string }) {
  const db = getDbClient();

  if (!db) {
    return { ok: false as const, message: "Database connection is unavailable." };
  }

  const email = input.email.trim().toLowerCase();

  const user = await db.user.findUnique({
    where: { email },
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      phone: true,
      telegramUsername: true,
      whatsappPhone: true,
      preferredLanguage: true,
      preferredContact: true,
      role: true,
      passwordHash: true,
    },
  });

  if (!user?.passwordHash || !verifyPassword(input.password, user.passwordHash)) {
    return { ok: false as const, message: "Incorrect email or password." };
  }

  await createSession(user.id);

  const safeUser = {
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    phone: user.phone,
    telegramUsername: user.telegramUsername,
    whatsappPhone: user.whatsappPhone,
    preferredLanguage: user.preferredLanguage,
    preferredContact: user.preferredContact,
    role: user.role,
  };
  return { ok: true as const, user: toAuthUser(safeUser) };
}

export async function signOutCurrentSession() {
  const db = getDbClient();
  const cookieStore = await cookies();
  const token = cookieStore.get(sessionCookieName)?.value;

  if (db && token) {
    await db.authSession.deleteMany({
      where: { tokenHash: hashSessionToken(token) },
    });
  }

  await clearSessionCookie();
}

export async function updateCurrentUserProfile(
  userId: string,
  input: {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string | null;
    telegramUsername?: string | null;
    whatsappPhone?: string | null;
    preferredLanguage: string;
    preferredContact: ContactChannel;
    address?: ProfileAddress | null;
  },
) {
  const db = getDbClient();

  if (!db) {
    return { ok: false as const, message: "Database connection is unavailable." };
  }

  const email = input.email.trim().toLowerCase();
  const phone = input.phone?.trim() || null;
  const telegramUsername = input.telegramUsername?.trim() || null;
  const whatsappPhone = input.whatsappPhone?.trim() || null;

  const conflictingUser = await db.user.findFirst({
    where: {
      id: { not: userId },
      OR: [{ email }, ...(phone ? [{ phone }] : [])],
    },
    select: { id: true },
  });

  if (conflictingUser) {
    return {
      ok: false as const,
      message: "Another account already uses this email or phone number.",
    };
  }

  const user = await db.$transaction(async (tx) => {
    const updatedUser = await tx.user.update({
      where: { id: userId },
      data: {
        firstName: input.firstName.trim(),
        lastName: input.lastName.trim(),
        email,
        phone,
        telegramUsername,
        whatsappPhone,
        preferredLanguage: input.preferredLanguage,
        preferredContact: input.preferredContact,
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        telegramUsername: true,
        whatsappPhone: true,
        preferredLanguage: true,
        preferredContact: true,
        role: true,
      },
    });

    if (input.address) {
      const existingAddress = await tx.address.findFirst({
        where: {
          userId,
          isDefault: true,
        },
        select: { id: true },
      });

      const addressPayload = {
        label: "Primary",
        recipientName: input.address.recipientName.trim(),
        phone: input.address.phone.trim(),
        country: input.address.country.trim(),
        region: input.address.region.trim(),
        city: input.address.city.trim(),
        streetLine1: input.address.streetLine1.trim(),
        streetLine2: input.address.streetLine2?.trim() || null,
        postalCode: input.address.postalCode?.trim() || null,
        isDefault: true,
      };

      if (existingAddress) {
        await tx.address.update({
          where: { id: existingAddress.id },
          data: addressPayload,
        });
      } else {
        await tx.address.create({
          data: {
            userId,
            ...addressPayload,
          },
        });
      }
    }

    return updatedUser;
  });

  return { ok: true as const, user: toAuthUser(user) };
}

export async function updateCurrentUserPassword(input: {
  userId: string;
  currentPassword: string;
  newPassword: string;
}) {
  const db = getDbClient();

  if (!db) {
    return { ok: false as const, message: "Database connection is unavailable." };
  }

  const user = await db.user.findUnique({
    where: { id: input.userId },
    select: {
      id: true,
      passwordHash: true,
    },
  });

  if (!user?.passwordHash || !verifyPassword(input.currentPassword, user.passwordHash)) {
    return { ok: false as const, message: "Current password is incorrect." };
  }

  await db.user.update({
    where: { id: input.userId },
    data: {
      passwordHash: hashPassword(input.newPassword),
    },
  });

  return { ok: true as const };
}

export async function getCurrentUser() {
  const db = getDbClient();

  if (!db) {
    return null;
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(sessionCookieName)?.value;

  if (!token) {
    return null;
  }

  const session = await db.authSession.findUnique({
    where: {
      tokenHash: hashSessionToken(token),
    },
    select: {
      id: true,
      expiresAt: true,
      user: {
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          phone: true,
          telegramUsername: true,
          whatsappPhone: true,
          preferredLanguage: true,
          preferredContact: true,
          role: true,
        },
      },
    },
  });

  if (!session) {
    await clearSessionCookie();
    return null;
  }

  if (session.expiresAt.getTime() < Date.now()) {
    await db.authSession.delete({ where: { id: session.id } }).catch(() => {});
    await clearSessionCookie();
    return null;
  }

  return session.user;
}

export async function getAccountProfile(userId: string): Promise<AccountProfile | null> {
  const db = getDbClient();

  if (!db) {
    return null;
  }

  const user = await db.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      phone: true,
      telegramUsername: true,
      whatsappPhone: true,
      preferredLanguage: true,
      preferredContact: true,
      role: true,
      addresses: {
        where: { isDefault: true },
        orderBy: { updatedAt: "desc" },
        take: 1,
        select: {
          recipientName: true,
          phone: true,
          country: true,
          region: true,
          city: true,
          streetLine1: true,
          streetLine2: true,
          postalCode: true,
        },
      },
    },
  });

  if (!user) {
    return null;
  }

  const { addresses, ...safeUser } = user;

  return {
    user: toAuthUser(safeUser),
    defaultAddress: addresses[0] ?? null,
  };
}

export async function requireCurrentUser() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/sign-in");
  }

  return user;
}

export async function requireAdminUser() {
  const user = await requireCurrentUser();

  if (user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  return user;
}

export async function listUsersForAdmin(query?: string): Promise<AdminUserListItem[]> {
  const db = getDbClient();

  if (!db) {
    return [];
  }

  const normalizedQuery = query?.trim() ?? "";

  return db.user.findMany({
    where: normalizedQuery
      ? {
          OR: [
            { email: { contains: normalizedQuery, mode: "insensitive" } },
            { firstName: { contains: normalizedQuery, mode: "insensitive" } },
            { lastName: { contains: normalizedQuery, mode: "insensitive" } },
            { phone: { contains: normalizedQuery, mode: "insensitive" } },
          ],
        }
      : undefined,
    orderBy: [{ createdAt: "desc" }],
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      phone: true,
      preferredLanguage: true,
      role: true,
      createdAt: true,
    },
  });
}

export async function updateUserRoleAsAdmin(input: {
  targetUserId: string;
  nextRole: UserRole;
  actingUserId: string;
}) {
  const db = getDbClient();

  if (!db) {
    return { ok: false as const, message: "Database connection is unavailable." };
  }

  const targetUser = await db.user.findUnique({
    where: { id: input.targetUserId },
    select: {
      id: true,
      role: true,
      email: true,
    },
  });

  if (!targetUser) {
    return { ok: false as const, message: "Target user not found." };
  }

  if (input.nextRole === targetUser.role) {
    return { ok: true as const };
  }

  if (targetUser.id === input.actingUserId && input.nextRole !== "ADMIN") {
    return { ok: false as const, message: "You cannot remove your own admin access." };
  }

  if (targetUser.role === "ADMIN" && input.nextRole !== "ADMIN") {
    const adminCount = await db.user.count({
      where: { role: "ADMIN" },
    });

    if (adminCount <= 1) {
      return { ok: false as const, message: "At least one admin account must remain." };
    }
  }

  await db.user.update({
    where: { id: input.targetUserId },
    data: { role: input.nextRole },
  });

  return { ok: true as const };
}

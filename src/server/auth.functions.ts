import { createServerFn, createServerOnlyFn } from "@tanstack/react-start";
import { getCookie, setCookie, deleteCookie } from "@tanstack/react-start/server";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "../../db/index.js";
import { users } from "../../db/schema.js";

const SESSION_COOKIE = "cc_session";

export type SessionUser = {
  id: number;
  name: string;
  email: string;
  role: string;
};

const getUserFromCookie = createServerOnlyFn(async (): Promise<SessionUser | null> => {
  const raw = getCookie(SESSION_COOKIE);
  if (!raw) return null;
  const id = Number(raw);
  if (!Number.isFinite(id)) return null;
  const [row] = await db.select().from(users).where(eq(users.id, id));
  if (!row) return null;
  return { id: row.id, name: row.name, email: row.email, role: row.role };
});

const setSessionCookie = createServerOnlyFn((userId: number) => {
  setCookie(SESSION_COOKIE, String(userId), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
});

const clearSessionCookie = createServerOnlyFn(() => {
  deleteCookie(SESSION_COOKIE, { path: "/" });
});

export const getCurrentUser = createServerFn({ method: "GET" }).handler(async () => {
  return await getUserFromCookie();
});

export const registerUser = createServerFn({ method: "POST" })
  .inputValidator((data: { name: string; email: string; password: string; phone?: string }) => data)
  .handler(async ({ data }) => {
    const email = data.email.trim().toLowerCase();
    if (!data.name.trim() || !email || data.password.length < 6) {
      return { error: "Please provide a valid name, email, and a password of at least 6 characters." };
    }
    const [existing] = await db.select().from(users).where(eq(users.email, email));
    if (existing) {
      return { error: "An account with this email already exists." };
    }
    const passwordHash = await bcrypt.hash(data.password, 10);
    const [user] = await db
      .insert(users)
      .values({ name: data.name.trim(), email, passwordHash, phone: data.phone ?? null, role: "customer" })
      .returning();
    setSessionCookie(user.id);
    return { success: true, user: { id: user.id, name: user.name, email: user.email, role: user.role } };
  });

export const loginUser = createServerFn({ method: "POST" })
  .inputValidator((data: { email: string; password: string }) => data)
  .handler(async ({ data }) => {
    const email = data.email.trim().toLowerCase();
    const [user] = await db.select().from(users).where(eq(users.email, email));
    if (!user) return { error: "Invalid email or password." };
    const valid = await bcrypt.compare(data.password, user.passwordHash);
    if (!valid) return { error: "Invalid email or password." };
    setSessionCookie(user.id);
    return { success: true, user: { id: user.id, name: user.name, email: user.email, role: user.role } };
  });

export const logoutUser = createServerFn({ method: "POST" }).handler(async () => {
  clearSessionCookie();
  return { success: true };
});

export async function requireUser(): Promise<SessionUser> {
  const user = await getUserFromCookie();
  if (!user) throw new Error("Authentication required");
  return user;
}

export async function requireAdmin(): Promise<SessionUser> {
  const user = await requireUser();
  if (user.role !== "admin") throw new Error("Admin access required");
  return user;
}

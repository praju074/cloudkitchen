import { c as createServerRpc } from "./createServerRpc-D_-6bKnO.js";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { d as db, u as users } from "./index-BAQew8w1.js";
import { c as createServerFn, a as getCookie, s as setCookie$1, d as deleteCookie$1 } from "../server.js";
import "drizzle-orm/netlify-db";
import "drizzle-orm/pg-core";
import "node:async_hooks";
import "h3-v2";
import "@tanstack/router-core";
import "seroval";
import "@tanstack/history";
import "@tanstack/router-core/ssr/client";
import "@tanstack/router-core/ssr/server";
import "react";
import "@tanstack/react-router";
import "react/jsx-runtime";
import "@tanstack/react-router/ssr/server";
const SESSION_COOKIE = "cc_session";
const getUserFromCookie = async () => {
  const raw = getCookie(SESSION_COOKIE);
  if (!raw) return null;
  const id = Number(raw);
  if (!Number.isFinite(id)) return null;
  const [row] = await db.select().from(users).where(eq(users.id, id));
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role
  };
};
const setSessionCookie = (userId) => {
  setCookie$1(SESSION_COOKIE, String(userId), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30
  });
};
const clearSessionCookie = () => {
  deleteCookie$1(SESSION_COOKIE, {
    path: "/"
  });
};
const getCurrentUser_createServerFn_handler = createServerRpc({
  id: "51b5113f26b5f16b9ca1c9c95453e8d186c9f09fc052b63bfd85659cca6afd31",
  name: "getCurrentUser",
  filename: "src/server/auth.functions.ts"
}, (opts) => getCurrentUser.__executeServer(opts));
const getCurrentUser = createServerFn({
  method: "GET"
}).handler(getCurrentUser_createServerFn_handler, async () => {
  return await getUserFromCookie();
});
const registerUser_createServerFn_handler = createServerRpc({
  id: "4c1c85b796a9615d915d68aeb91cbf5baa64944cf79644186d413382c203260b",
  name: "registerUser",
  filename: "src/server/auth.functions.ts"
}, (opts) => registerUser.__executeServer(opts));
const registerUser = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(registerUser_createServerFn_handler, async ({
  data
}) => {
  const email = data.email.trim().toLowerCase();
  if (!data.name.trim() || !email || data.password.length < 6) {
    return {
      error: "Please provide a valid name, email, and a password of at least 6 characters."
    };
  }
  const [existing] = await db.select().from(users).where(eq(users.email, email));
  if (existing) {
    return {
      error: "An account with this email already exists."
    };
  }
  const passwordHash = await bcrypt.hash(data.password, 10);
  const [user] = await db.insert(users).values({
    name: data.name.trim(),
    email,
    passwordHash,
    phone: data.phone ?? null,
    role: "customer"
  }).returning();
  setSessionCookie(user.id);
  return {
    success: true,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  };
});
const loginUser_createServerFn_handler = createServerRpc({
  id: "c60e68d98e50fa35a0c7fd42a1d29b9d2f3784866ddbd9ee40be1113e693e555",
  name: "loginUser",
  filename: "src/server/auth.functions.ts"
}, (opts) => loginUser.__executeServer(opts));
const loginUser = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(loginUser_createServerFn_handler, async ({
  data
}) => {
  const email = data.email.trim().toLowerCase();
  const [user] = await db.select().from(users).where(eq(users.email, email));
  if (!user) return {
    error: "Invalid email or password."
  };
  const valid = await bcrypt.compare(data.password, user.passwordHash);
  if (!valid) return {
    error: "Invalid email or password."
  };
  setSessionCookie(user.id);
  return {
    success: true,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  };
});
const logoutUser_createServerFn_handler = createServerRpc({
  id: "2813dbdaf6f70fa905cbab6f7583c8005a3f4eeecc008df44cb8b54629bbd9dd",
  name: "logoutUser",
  filename: "src/server/auth.functions.ts"
}, (opts) => logoutUser.__executeServer(opts));
const logoutUser = createServerFn({
  method: "POST"
}).handler(logoutUser_createServerFn_handler, async () => {
  clearSessionCookie();
  return {
    success: true
  };
});
export {
  getCurrentUser_createServerFn_handler,
  loginUser_createServerFn_handler,
  logoutUser_createServerFn_handler,
  registerUser_createServerFn_handler
};

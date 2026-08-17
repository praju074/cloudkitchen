import { c as createServerRpc } from "./createServerRpc-D_-6bKnO.js";
import { eq, desc } from "drizzle-orm";
import { d as db, a as addresses } from "./index-BAQew8w1.js";
import { a as requireUser } from "./auth.functions-rSuIAlow.js";
import { c as createServerFn } from "../server.js";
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
const getAddresses_createServerFn_handler = createServerRpc({
  id: "fcdf81214beb908aebbde527a65e83ca861a06bb8114789bb34a77a2ff9651b0",
  name: "getAddresses",
  filename: "src/server/address.functions.ts"
}, (opts) => getAddresses.__executeServer(opts));
const getAddresses = createServerFn({
  method: "GET"
}).handler(getAddresses_createServerFn_handler, async () => {
  const user = await requireUser();
  return await db.select().from(addresses).where(eq(addresses.userId, user.id)).orderBy(desc(addresses.isDefault), desc(addresses.id));
});
const addAddress_createServerFn_handler = createServerRpc({
  id: "c5cd2902022cd137129c5112fc4f5ff6eaab042ba4a5efdbfa8d81d7ea229a74",
  name: "addAddress",
  filename: "src/server/address.functions.ts"
}, (opts) => addAddress.__executeServer(opts));
const addAddress = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(addAddress_createServerFn_handler, async ({
  data
}) => {
  const user = await requireUser();
  if (!data.line1.trim() || !data.city.trim() || !data.state.trim() || !data.postalCode.trim()) {
    return {
      error: "Please fill in all required address fields."
    };
  }
  if (data.isDefault) {
    await db.update(addresses).set({
      isDefault: false
    }).where(eq(addresses.userId, user.id));
  }
  const [address] = await db.insert(addresses).values({
    userId: user.id,
    label: data.label.trim() || "Home",
    line1: data.line1.trim(),
    line2: data.line2 ?? "",
    city: data.city.trim(),
    state: data.state.trim(),
    postalCode: data.postalCode.trim(),
    phone: data.phone ?? "",
    isDefault: data.isDefault ?? false
  }).returning();
  return {
    success: true,
    address
  };
});
const deleteAddress_createServerFn_handler = createServerRpc({
  id: "63cd7f93d6ea0324968cf0b89679a53826b4b1b7603dd0cfd8e6a9fd69a59e3d",
  name: "deleteAddress",
  filename: "src/server/address.functions.ts"
}, (opts) => deleteAddress.__executeServer(opts));
const deleteAddress = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(deleteAddress_createServerFn_handler, async ({
  data
}) => {
  await requireUser();
  await db.delete(addresses).where(eq(addresses.id, data.id));
  return {
    success: true
  };
});
export {
  addAddress_createServerFn_handler,
  deleteAddress_createServerFn_handler,
  getAddresses_createServerFn_handler
};

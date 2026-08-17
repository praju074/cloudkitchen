import { T as TSS_SERVER_FUNCTION, g as getServerFnById, c as createServerFn, a as getCookie } from "../server.js";
import { eq } from "drizzle-orm";
import { d as db, u as users } from "./index-BAQew8w1.js";
var createSsrRpc = (functionId) => {
  const url = "/_serverFn/" + functionId;
  const serverFnMeta = { id: functionId };
  const fn = async (...args) => {
    return (await getServerFnById(functionId))(...args);
  };
  return Object.assign(fn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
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
const getCurrentUser = createServerFn({
  method: "GET"
}).handler(createSsrRpc("51b5113f26b5f16b9ca1c9c95453e8d186c9f09fc052b63bfd85659cca6afd31"));
const registerUser = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(createSsrRpc("4c1c85b796a9615d915d68aeb91cbf5baa64944cf79644186d413382c203260b"));
const loginUser = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(createSsrRpc("c60e68d98e50fa35a0c7fd42a1d29b9d2f3784866ddbd9ee40be1113e693e555"));
const logoutUser = createServerFn({
  method: "POST"
}).handler(createSsrRpc("2813dbdaf6f70fa905cbab6f7583c8005a3f4eeecc008df44cb8b54629bbd9dd"));
async function requireUser() {
  const user = await getUserFromCookie();
  if (!user) throw new Error("Authentication required");
  return user;
}
async function requireAdmin() {
  const user = await requireUser();
  if (user.role !== "admin") throw new Error("Admin access required");
  return user;
}
export {
  requireUser as a,
  registerUser as b,
  createSsrRpc as c,
  loginUser as d,
  getCurrentUser as g,
  logoutUser as l,
  requireAdmin as r
};

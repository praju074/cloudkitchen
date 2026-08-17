import { createServerFn } from "@tanstack/react-start";
import { eq, desc } from "drizzle-orm";
import { db } from "../../db/index.js";
import { addresses } from "../../db/schema.js";
import { requireUser } from "./auth.functions.js";

export const getAddresses = createServerFn({ method: "GET" }).handler(async () => {
  const user = await requireUser();
  return await db.select().from(addresses).where(eq(addresses.userId, user.id)).orderBy(desc(addresses.isDefault), desc(addresses.id));
});

export const addAddress = createServerFn({ method: "POST" })
  .inputValidator(
    (data: {
      label: string;
      line1: string;
      line2?: string;
      city: string;
      state: string;
      postalCode: string;
      phone?: string;
      isDefault?: boolean;
    }) => data
  )
  .handler(async ({ data }) => {
    const user = await requireUser();
    if (!data.line1.trim() || !data.city.trim() || !data.state.trim() || !data.postalCode.trim()) {
      return { error: "Please fill in all required address fields." };
    }
    if (data.isDefault) {
      await db.update(addresses).set({ isDefault: false }).where(eq(addresses.userId, user.id));
    }
    const [address] = await db
      .insert(addresses)
      .values({
        userId: user.id,
        label: data.label.trim() || "Home",
        line1: data.line1.trim(),
        line2: data.line2 ?? "",
        city: data.city.trim(),
        state: data.state.trim(),
        postalCode: data.postalCode.trim(),
        phone: data.phone ?? "",
        isDefault: data.isDefault ?? false,
      })
      .returning();
    return { success: true, address };
  });

export const deleteAddress = createServerFn({ method: "POST" })
  .inputValidator((data: { id: number }) => data)
  .handler(async ({ data }) => {
    const user = await requireUser();
    await db.delete(addresses).where(eq(addresses.id, data.id));
    void user;
    return { success: true };
  });

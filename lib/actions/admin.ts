"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const ALLOWED_TABLES = ["hotels", "restaurants", "cafes", "attractions", "events", "articles"] as const;
export type AllowedTable = (typeof ALLOWED_TABLES)[number];

const TABLES_WITH_UPDATED_AT = new Set(["hotels", "restaurants", "cafes", "attractions"]);

async function assertAdmin() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not signed in.");

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (profile?.role !== "admin") throw new Error("Not authorized.");

  return supabase;
}

export async function deleteListing(table: AllowedTable, id: string, revalidate: string) {
  if (!ALLOWED_TABLES.includes(table)) throw new Error("Invalid table.");
  const supabase = await assertAdmin();

  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) return { ok: false, error: error.message };

  revalidatePath(revalidate);
  return { ok: true };
}

/**
 * Generic insert used by every admin "create" form. `data` must already be
 * in snake_case matching the table's columns (see supabase/schema.sql) —
 * each entity's action wrapper (createHotel, createRestaurant, ...) is
 * responsible for that mapping so this function stays table-agnostic.
 */
export async function createRecord(
  table: AllowedTable,
  data: Record<string, unknown>,
  revalidatePaths: string[],
  redirectTo: string
) {
  if (!ALLOWED_TABLES.includes(table)) throw new Error("Invalid table.");
  const supabase = await assertAdmin();

  const { error } = await supabase.from(table).insert({ ...data, status: "published" });
  if (error) return { ok: false, error: error.message };

  for (const path of revalidatePaths) revalidatePath(path);
  redirect(redirectTo);
}

/** Generic update used by every admin "edit" form — same contract as createRecord. */
export async function updateRecord(
  table: AllowedTable,
  id: string,
  data: Record<string, unknown>,
  revalidatePaths: string[],
  redirectTo: string
) {
  if (!ALLOWED_TABLES.includes(table)) throw new Error("Invalid table.");
  const supabase = await assertAdmin();

  const payload = TABLES_WITH_UPDATED_AT.has(table) ? { ...data, updated_at: new Date().toISOString() } : data;
  const { error } = await supabase.from(table).update(payload).eq("id", id);
  if (error) return { ok: false, error: error.message };

  for (const path of revalidatePaths) revalidatePath(path);
  redirect(redirectTo);
}

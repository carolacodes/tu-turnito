import { supabaseAdmin } from "../lib/supabase.js";

export async function getProfileByUserId(userId: string) {
  const { data, error } = await supabaseAdmin
    .from("profiles")
    .select("id, nombre, tipo_negocio, slug, plan, created_at")
    .eq("id", userId)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
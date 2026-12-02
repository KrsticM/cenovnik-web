import { createClient as createSupabaseClient, type SupabaseClient } from "@supabase/supabase-js";

// Bypasses RLS, so only server routes that enforce their own scope (the guest catalog) may use it.
export function createServiceClient(): SupabaseClient {
  if (typeof window !== "undefined") throw new Error("The service client is server-only.");
  const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("SUPABASE_SECRET_KEY is not set.");
  return createSupabaseClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

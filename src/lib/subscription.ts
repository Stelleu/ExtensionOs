import { createClient } from "@supabase/supabase-js";

export async function hasActiveSubscriptionForEmail(email: string) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) throw new Error("Missing Supabase server credentials.");

  const admin = createClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { data, error } = await admin
    .from("subscriptions")
    .select("status, current_period_end")
    .eq("email", email.trim().toLowerCase())
    .in("status", ["trialing", "active"])
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  if (!data) return false;
  return !data.current_period_end || new Date(data.current_period_end).getTime() > Date.now();
}

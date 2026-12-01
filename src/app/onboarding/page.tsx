import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { hasActiveSubscriptionForEmail } from "@/lib/subscription";
import { OnboardingWizard } from "@/components/onboarding/OnboardingWizard";

export default async function OnboardingPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  if (!user.email || !(await hasActiveSubscriptionForEmail(user.email))) redirect("/pricing?subscription=required");
  return <div className="min-h-screen bg-[#FAF8F5]"><OnboardingWizard /></div>;
}

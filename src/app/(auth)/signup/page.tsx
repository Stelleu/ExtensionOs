import Link from "next/link";
import { redirect } from "next/navigation";
import { SignupForm } from "@/components/auth/SignupForm";
import { getStripeCheckoutSession, type StripeCheckoutSession, type StripeSubscription } from "@/lib/stripe";

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; checkout_session_id?: string }>;
}) {
  const { error, checkout_session_id: sessionId } = await searchParams;
  if (!sessionId) redirect("/pricing?error=checkout_required");

  let checkout: StripeCheckoutSession;
  try {
    checkout = await getStripeCheckoutSession(sessionId);
  } catch {
    redirect("/pricing?error=checkout_invalid");
  }

  const subscription = typeof checkout.subscription === "object" ? checkout.subscription as StripeSubscription : null;
  const email = (checkout.customer_details?.email ?? checkout.customer_email ?? "").trim().toLowerCase();
  if (checkout.status !== "complete" || checkout.mode !== "subscription" || !email || !subscription || !["trialing", "active"].includes(subscription.status)) {
    redirect("/pricing?error=checkout_incomplete");
  }

  return (
    <div className="flex min-h-dvh items-center justify-center overflow-x-hidden bg-[#FAF8F5] px-4 py-10 sm:px-6 sm:py-16">
      <div className="w-full min-w-0 max-w-md rounded-3xl bg-white p-5 shadow-[0_8px_60px_-12px_rgba(26,22,20,0.12)] ring-1 ring-[#1A1614]/5 sm:p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B8956E]">ExtensionOS</p>
        <h1 className="mt-3 font-serif text-2xl text-[#1A1614] sm:text-3xl">Create your account</h1>
        <p className="mt-2 text-sm text-[#6B5E58]">Your 14-day trial is ready. Set a password to access your salon workspace.</p>
        <SignupForm initialError={error} initialEmail={email} />
        <p className="mt-6 text-center text-sm text-[#6B5E58]">
          Already have an account? <Link href="/login" className="text-[#B8956E] hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

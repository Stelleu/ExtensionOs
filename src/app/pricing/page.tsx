import Link from "next/link";
import { CheckoutButtons } from "./CheckoutButtons";

export default function PricingPage() {
  return (
    <main className="min-h-dvh bg-[#FAF8F5] px-4 py-16 text-[#1A1614] sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-xs font-semibold uppercase tracking-[0.3em] text-[#B8956E]">
          ExtensionOS
        </Link>
        <div className="mx-auto mt-14 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B8956E]">
            Simple, transparent pricing
          </p>
          <h1 className="mt-4 font-serif text-4xl sm:text-5xl">Grow your extension business.</h1>
          <p className="mt-5 text-base leading-7 text-[#6B5E58]">
            Choose the plan that works for your salon. Both plans include a 14-day free trial.
            Your payment method is collected at checkout; the first subscription payment is due
            after the trial, unless you cancel beforehand.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <section className="rounded-3xl border border-[#E8E0D8] bg-white p-7">
            <h2 className="font-serif text-2xl">Monthly</h2>
            <p className="mt-4"><span className="text-4xl font-semibold">€19.99</span><span className="text-sm text-[#6B5E58]"> / month</span></p>
            <p className="mt-3 text-sm text-[#6B5E58]">Flexible monthly billing after your free trial.</p>
          </section>
          <section className="rounded-3xl border border-[#B8956E] bg-white p-7 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8956E]">Best value</p>
            <h2 className="mt-2 font-serif text-2xl">Yearly</h2>
            <p className="mt-4"><span className="text-4xl font-semibold">€199</span><span className="text-sm text-[#6B5E58]"> / year</span></p>
            <p className="mt-3 text-sm text-[#6B5E58]">One annual payment after your free trial.</p>
          </section>
        </div>

        <div className="mx-auto mt-8 max-w-xl rounded-3xl bg-white p-6 shadow-[0_8px_60px_-12px_rgba(26,22,20,0.10)] sm:p-8">
          <h2 className="text-center font-serif text-2xl">Start your 14-day free trial</h2>
          <CheckoutButtons />
          <p className="mt-5 text-center text-xs leading-5 text-[#8A7A70]">
            Secure checkout powered by Stripe. Cancel before the trial ends to avoid the first charge.
          </p>
        </div>
      </div>
    </main>
  );
}

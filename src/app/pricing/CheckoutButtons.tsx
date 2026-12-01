"use client";

import { useState } from "react";

export function CheckoutButtons() {
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState<"monthly" | "yearly" | null>(null);
  const [error, setError] = useState("");

  async function startCheckout(plan: "monthly" | "yearly") {
    setError("");
    setPending(plan);
    try {
      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, plan }),
      });
      const result = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !result.url) throw new Error(result.error || "Unable to start checkout.");
      window.location.assign(result.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setPending(null);
    }
  }

  return (
    <div className="mt-8">
      <label className="block text-left text-xs font-semibold uppercase tracking-[0.16em] text-[#8A7A70]">
        Your email
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          className="mt-2 min-h-12 w-full rounded-xl border border-[#E8E0D8] bg-white px-4 text-base font-normal normal-case tracking-normal text-[#1A1614] outline-none focus:border-[#B8956E]"
        />
      </label>
      {error ? <p role="alert" className="mt-3 text-sm text-red-700">{error}</p> : null}
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          disabled={!email.trim() || !!pending}
          onClick={() => startCheckout("monthly")}
          className="min-h-12 rounded-full bg-[#1A1614] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#B8956E] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {pending === "monthly" ? "Redirecting…" : "Choose monthly"}
        </button>
        <button
          type="button"
          disabled={!email.trim() || !!pending}
          onClick={() => startCheckout("yearly")}
          className="min-h-12 rounded-full border border-[#1A1614] px-5 py-3 text-sm font-semibold text-[#1A1614] transition hover:border-[#B8956E] hover:text-[#B8956E] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {pending === "yearly" ? "Redirecting…" : "Choose yearly"}
        </button>
      </div>
    </div>
  );
}

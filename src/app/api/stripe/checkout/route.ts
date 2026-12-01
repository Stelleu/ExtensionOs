import { NextResponse } from "next/server";
import { stripeRequest, type StripeCheckoutSession } from "@/lib/stripe";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string; plan?: string };
    const email = body.email?.trim().toLowerCase();
    const plan = body.plan;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
    }
    if (plan !== "monthly" && plan !== "yearly") {
      return NextResponse.json({ error: "Choose a valid subscription plan." }, { status: 400 });
    }

    const priceId =
      plan === "monthly"
        ? process.env.STRIPE_PRICE_MONTHLY
        : process.env.STRIPE_PRICE_YEARLY;
    if (!priceId) {
      return NextResponse.json({ error: "This plan is not configured yet." }, { status: 503 });
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL;
    if (!appUrl) {
      return NextResponse.json({ error: "Missing NEXT_PUBLIC_APP_URL." }, { status: 503 });
    }

    const params = new URLSearchParams();
    params.set("mode", "subscription");
    params.set("customer_email", email);
    params.set("payment_method_collection", "always");
    params.set("line_items[0][price]", priceId);
    params.set("line_items[0][quantity]", "1");
    params.set("subscription_data[trial_period_days]", "14");
    params.set("subscription_data[metadata][plan]", plan);
    params.set("metadata[plan]", plan);
    params.set("metadata[email]", email);
    params.set("success_url", `${appUrl}/payment/success?session_id={CHECKOUT_SESSION_ID}`);
    params.set("cancel_url", `${appUrl}/pricing?checkout=cancelled`);

    const session = await stripeRequest<StripeCheckoutSession>("/checkout/sessions", {
      method: "POST",
      body: params,
    });

    if (!session.url) {
      return NextResponse.json({ error: "Stripe did not return a checkout URL." }, { status: 502 });
    }
    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return NextResponse.json({ error: "Unable to start checkout. Please try again." }, { status: 500 });
  }
}

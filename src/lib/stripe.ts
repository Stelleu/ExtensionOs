const STRIPE_API = "https://api.stripe.com/v1";

function getSecretKey() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("Missing STRIPE_SECRET_KEY");
  return key;
}

export async function stripeRequest<T>(
  path: string,
  options: { method?: "GET" | "POST"; body?: URLSearchParams } = {}
): Promise<T> {
  const response = await fetch(`${STRIPE_API}${path}`, {
    method: options.method ?? "GET",
    headers: {
      Authorization: `Bearer ${getSecretKey()}`,
      ...(options.body ? { "Content-Type": "application/x-www-form-urlencoded" } : {}),
    },
    body: options.body,
    cache: "no-store",
  });
  const payload = (await response.json()) as T & { error?: { message?: string } };
  if (!response.ok) {
    throw new Error(payload.error?.message ?? "Stripe request failed");
  }
  return payload;
}

export type StripeSubscription = {
  id: string;
  status: string;
  customer: string;
  current_period_end: number;
  trial_end: number | null;
  cancel_at_period_end: boolean;
  metadata?: Record<string, string>;
};

export type StripeCheckoutSession = {
  id: string;
  url: string | null;
  status: string | null;
  customer: string | null;
  customer_details?: { email?: string | null } | null;
  subscription: string | StripeSubscription | null;
  metadata?: Record<string, string>;
};

export async function getStripeSubscription(id: string) {
  return stripeRequest<StripeSubscription>(`/subscriptions/${id}`);
}

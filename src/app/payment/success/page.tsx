import Link from "next/link";

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id: sessionId } = await searchParams;

  return (
    <main className="flex min-h-dvh items-center justify-center bg-[#FAF8F5] px-4 py-12">
      <section className="w-full max-w-lg rounded-3xl bg-white p-8 text-center shadow-[0_8px_60px_-12px_rgba(26,22,20,0.12)]">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#B8956E]">ExtensionOS</p>
        <h1 className="mt-4 font-serif text-3xl text-[#1A1614]">Checkout complete</h1>
        <p className="mt-4 text-sm leading-6 text-[#6B5E58]">
          Your trial checkout has been completed. The next step is to create your ExtensionOS account.
        </p>
        {sessionId ? (
          <Link
            href={`/signup?checkout_session_id=${encodeURIComponent(sessionId)}`}
            className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-[#1A1614] px-7 py-3 text-sm font-semibold text-white hover:bg-[#B8956E]"
          >
            Continue to account creation
          </Link>
        ) : (
          <p className="mt-6 text-sm text-red-700">The checkout session is missing. Please contact support.</p>
        )}
      </section>
    </main>
  );
}

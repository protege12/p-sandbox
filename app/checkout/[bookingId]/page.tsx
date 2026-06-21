"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { useStore } from "@/lib/store";
import { fieldLabel } from "@/lib/types";
import { money, computeSplit } from "@/lib/format";
import { Avatar } from "@/components/Artwork";

export default function CheckoutPage() {
  return (
    <Suspense fallback={null}>
      <CheckoutContent />
    </Suspense>
  );
}

function CheckoutContent() {
  const params = useParams<{ bookingId: string }>();
  const searchParams = useSearchParams();
  const { state, getOffering, getMentorByOffering, getPayment, payBooking } = useStore();

  const [processing, setProcessing] = useState(false);

  const booking = state.bookings.find((b) => b.id === params.bookingId);
  const offering = booking ? getOffering(booking.offeringId) : undefined;
  const mentor = booking ? getMentorByOffering(booking.offeringId) : undefined;

  if (!booking || !offering || !mentor) {
    return (
      <div className="container-page py-24 text-center">
        <h1 className="text-2xl font-bold text-ink">Booking not found</h1>
        <Link href="/" className="btn-primary mt-6">
          ← Back to discover
        </Link>
      </div>
    );
  }

  const payment = booking.paymentId ? getPayment(booking.paymentId) : undefined;
  const isPaid = booking.status === "paid" || booking.status === "completed";
  const split = computeSplit(offering.price);

  function handlePay() {
    setProcessing(true);
    // Simulate a payment processor round-trip (no real network/keys).
    setTimeout(() => {
      payBooking(booking!.id);
      setProcessing(false);
    }, 900);
  }

  // ----- Receipt / success view -----
  if (isPaid && payment) {
    return (
      <div className="container-page max-w-2xl py-12">
        <div className="animate-scale-in rounded-4xl border border-emerald-200 bg-white/70 p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl">
            ✅
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink">Payment confirmed</h1>
          <p className="mt-2 text-ink-muted">
            Your session with {mentor.name} is booked. Receipt{" "}
            <span className="font-mono text-ink">{payment.reference}</span>
          </p>

          <div className="mt-8 text-left">
            <SplitBreakdown
              gross={payment.gross}
              menteeFee={payment.menteeFee}
              mentorFee={payment.mentorFee}
              platformTake={payment.platformTake}
              menteeCharge={payment.menteeCharge}
              mentorPayout={payment.mentorPayout}
            />
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/bookings" className="btn-primary">
              Go to my bookings
            </Link>
            <Link href={`/offering/${offering.id}`} className="btn-outline">
              View offering
            </Link>
          </div>
          <p className="mt-6 text-xs text-ink-faint">
            Next: meet at the public location and use check-in / check-out on your booking to
            complete the session.
          </p>
        </div>
      </div>
    );
  }

  // ----- Not yet approved -----
  if (booking.status === "requested") {
    return (
      <div className="container-page max-w-2xl py-16 text-center">
        <h1 className="text-2xl font-bold text-ink">Not ready for payment yet</h1>
        <p className="mt-2 text-ink-muted">
          {mentor.name} hasn't approved this request yet. You'll be able to pay once it's approved.
        </p>
        <Link href="/bookings" className="btn-primary mt-6">
          Back to my bookings
        </Link>
      </div>
    );
  }

  if (booking.status === "declined") {
    return (
      <div className="container-page max-w-2xl py-16 text-center">
        <h1 className="text-2xl font-bold text-ink">This request was declined</h1>
        <Link href="/" className="btn-primary mt-6">
          Browse other offerings
        </Link>
      </div>
    );
  }

  // ----- Approved: checkout (status === "approved") -----
  return (
    <div className="container-page max-w-2xl py-12">
      <Link href="/bookings" className="text-sm text-ink-muted hover:text-ink">
        ← Back to my bookings
      </Link>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink lg:text-4xl">Checkout</h1>
      <p className="mt-2 text-ink-muted">
        Mock checkout — no real card is charged. This simulates Protégé's 15% platform split.
      </p>

      <div className="mt-8 card p-6">
        <div className="flex items-center gap-3">
          <div
            className="h-14 w-14 shrink-0 rounded-2xl"
            style={{
              background: `linear-gradient(135deg, ${offering.cover[0]}, ${offering.cover[1]})`,
            }}
            aria-hidden
          />
          <div>
            <p className="font-bold text-ink">{offering.title}</p>
            <p className="text-sm text-ink-muted">{fieldLabel(offering.field)}</p>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 border-t border-ink/[0.07] pt-4">
          <Avatar name={mentor.name} colors={mentor.accent} size={28} />
          <span className="text-sm text-ink-soft">
            with <span className="font-semibold text-ink">{mentor.name}</span> · {offering.location}
          </span>
        </div>
      </div>

      <div className="mt-6">
        <SplitBreakdown
          gross={split.gross}
          menteeFee={split.menteeFee}
          mentorFee={split.mentorFee}
          platformTake={split.platformTake}
          menteeCharge={split.menteeCharge}
          mentorPayout={split.mentorPayout}
        />
      </div>

      {/* Fake card form (non-functional) */}
      <div className="mt-6 card p-6">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
          Payment details (demo)
        </h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <input className="input sm:col-span-2" placeholder="Card number — 4242 4242 4242 4242" disabled />
          <input className="input" placeholder="MM / YY" disabled />
          <input className="input" placeholder="CVC" disabled />
        </div>
        <p className="mt-2 text-xs text-ink-faint">Fields are disabled — this is a simulated payment.</p>
      </div>

      <button className="btn-primary mt-6 w-full" onClick={handlePay} disabled={processing}>
        {processing ? "Processing…" : `Pay ${money(split.menteeCharge)} (mock)`}
      </button>
    </div>
  );
}

function SplitBreakdown(props: {
  gross: number;
  menteeFee: number;
  mentorFee: number;
  platformTake: number;
  menteeCharge: number;
  mentorPayout: number;
}) {
  return (
    <div className="rounded-3xl border border-ink/[0.08] bg-white/70 p-6">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
        The 15% split
      </h3>
      <dl className="mt-4 space-y-3 text-sm">
        <Line label="Session price" value={money(props.gross)} strong />
        <Line label="Mentee service fee (7.5%)" value={`+ ${money(props.menteeFee)}`} muted />
        <div className="my-2 border-t border-ink/[0.08]" />
        <Line label="You pay" value={money(props.menteeCharge)} strong />
        <div className="my-2 border-t border-dashed border-ink/[0.12]" />
        <Line label="Mentor fee (7.5%)" value={`− ${money(props.mentorFee)}`} muted />
        <Line label="Mentor receives" value={money(props.mentorPayout)} />
      </dl>

      <div className="mt-5 flex items-center justify-between rounded-2xl bg-orange-50 px-4 py-3">
        <span className="text-sm font-semibold text-orange-800">Platform take (15%)</span>
        <span className="text-lg font-bold text-orange-700">{money(props.platformTake)}</span>
      </div>
    </div>
  );
}

function Line({
  label,
  value,
  strong,
  muted,
}: {
  label: string;
  value: string;
  strong?: boolean;
  muted?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <dt className={muted ? "text-ink-muted" : "text-ink-soft"}>{label}</dt>
      <dd className={`tabular-nums ${strong ? "text-base font-bold text-ink" : "font-medium text-ink"}`}>
        {value}
      </dd>
    </div>
  );
}

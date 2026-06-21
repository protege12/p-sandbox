"use client";

import { Suspense, useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useStore } from "@/lib/store";
import { DEMO_IDENTITY } from "@/lib/seed";
import { RoleGate } from "@/components/RoleGate";
import { BookingDetailCard } from "@/components/BookingDetailCard";

const STATUS_ORDER = ["approved", "requested", "paid", "completed", "declined"];

export default function BookingsPage() {
  return (
    <RoleGate
      need="mentee"
      title="Your bookings live here"
      description="Switch to the Mentee view to see the requests you've sent, pay for approved sessions, and track them through to completion."
    >
      <Suspense fallback={null}>
        <BookingsContent />
      </Suspense>
    </RoleGate>
  );
}

function BookingsContent() {
  const { state } = useStore();
  const searchParams = useSearchParams();
  const justRequested = searchParams.get("new") === "1";

  const myBookings = useMemo(() => {
    return state.bookings
      .filter((b) => b.menteeId === DEMO_IDENTITY.mentee)
      .sort(
        (a, b) =>
          STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status) ||
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
      );
  }, [state.bookings]);

  const actionNeeded = myBookings.filter((b) => b.status === "approved").length;

  return (
    <div className="container-page py-8 lg:py-12">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-ink lg:text-4xl">My Bookings</h1>
        <p className="text-ink-muted">
          Track everything you've requested, from first ask to completed session.
        </p>
      </div>

      {justRequested && (
        <div className="mt-6 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
          <span className="text-lg">✅</span>
          <span>
            Request sent! Your mentor will review it shortly. Switch to the{" "}
            <span className="font-semibold">Mentor</span> view to approve it and continue the flow.
          </span>
        </div>
      )}

      {actionNeeded > 0 && (
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
          <span className="text-lg">💳</span>
          <span>
            You have {actionNeeded} approved {actionNeeded === 1 ? "session" : "sessions"} ready for
            payment.
          </span>
        </div>
      )}

      {myBookings.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-ink/[0.08] bg-white/60 p-12 text-center">
          <p className="text-ink-muted">You haven't requested any sessions yet.</p>
          <Link href="/" className="btn-primary mt-4">
            Browse offerings
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {myBookings.map((b) => (
            <BookingDetailCard key={b.id} bookingId={b.id} perspective="mentee" />
          ))}
        </div>
      )}
    </div>
  );
}

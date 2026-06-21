"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { fieldLabel } from "@/lib/types";
import { money, durationLabel, relativeTime } from "@/lib/format";
import { Avatar } from "./Artwork";
import { BookingStatusBadge } from "./StatusBadge";

export function BookingDetailCard({
  bookingId,
  perspective,
}: {
  bookingId: string;
  perspective: "mentee" | "mentor";
}) {
  const {
    state,
    getOffering,
    getMentorByOffering,
    getUser,
    getPayment,
    approveBooking,
    declineBooking,
    checkIn,
    checkOut,
  } = useStore();

  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!booking) return null;
  const offering = getOffering(booking.offeringId);
  const mentor = getMentorByOffering(booking.offeringId);
  const mentee = getUser(booking.menteeId);
  if (!offering || !mentor || !mentee) return null;
  const payment = booking.paymentId ? getPayment(booking.paymentId) : undefined;

  const otherParty = perspective === "mentor" ? mentee.name : mentor.name;
  const otherLabel = perspective === "mentor" ? "Mentee" : "Mentor";

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start">
        <div
          className="hidden h-20 w-20 shrink-0 rounded-2xl sm:block"
          style={{
            background: `linear-gradient(135deg, ${offering.cover[0]}, ${offering.cover[1]})`,
          }}
          aria-hidden
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip bg-cream-dark text-ink-soft">{fieldLabel(offering.field)}</span>
            <BookingStatusBadge status={booking.status} />
            <span className="text-xs text-ink-faint">{relativeTime(booking.updatedAt)}</span>
          </div>
          <Link
            href={`/offering/${offering.id}`}
            className="mt-2 block text-lg font-bold text-ink hover:text-orange"
          >
            {offering.title}
          </Link>

          <div className="mt-2 flex items-center gap-2 text-sm text-ink-muted">
            <Avatar name={otherParty} colors={perspective === "mentor" ? mentor.accent : mentor.accent} size={24} />
            <span>
              {otherLabel}: <span className="font-semibold text-ink">{otherParty}</span>
              {perspective === "mentor" && mentee.age ? ` · age ${mentee.age}` : ""}
            </span>
          </div>

          {booking.message && (
            <p className="mt-3 rounded-2xl bg-cream-dark/60 p-3 text-sm italic leading-relaxed text-ink-soft">
              “{booking.message}”
            </p>
          )}

          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink-muted">
            <span>💵 {money(offering.price)}</span>
            <span>⏱ {durationLabel(offering.durationMinutes)}</span>
            <span>📍 {offering.location}</span>
            <span>🗓 Preferred: {booking.preferredTime}</span>
          </div>

          {/* Safety surface: parental consent state for under-18 mentees */}
          {perspective === "mentor" && mentee.age && mentee.age < 18 && (
            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
              🧑‍🧑‍🧒 Parental consent {mentee.parentalConsentOnFile ? "on file" : "required before session"}
            </div>
          )}
        </div>
      </div>

      {/* Action bar */}
      <div className="flex flex-wrap items-center gap-2 border-t border-ink/[0.07] bg-cream-dark/40 px-5 py-3">
        {perspective === "mentor" && booking.status === "requested" && (
          <>
            <button className="btn-primary" onClick={() => approveBooking(booking.id)}>
              Approve request
            </button>
            <button className="btn-outline" onClick={() => declineBooking(booking.id)}>
              Decline
            </button>
          </>
        )}

        {perspective === "mentor" && booking.status === "approved" && (
          <span className="text-sm text-ink-muted">Approved — waiting for {mentee.name} to pay.</span>
        )}

        {perspective === "mentee" && booking.status === "requested" && (
          <span className="text-sm text-ink-muted">Sent — waiting for {mentor.name} to respond.</span>
        )}

        {perspective === "mentee" && booking.status === "approved" && (
          <Link href={`/checkout/${booking.id}`} className="btn-primary">
            Pay {money(offering.price)} & confirm →
          </Link>
        )}

        {booking.status === "paid" && (
          <SessionCheckIn
            bookingId={booking.id}
            checkedIn={!!booking.checkIn?.checkedInAt}
            checkedOut={!!booking.checkIn?.checkedOutAt}
            onCheckIn={() => checkIn(booking.id)}
            onCheckOut={() => checkOut(booking.id)}
          />
        )}

        {payment && (
          <Link href={`/checkout/${booking.id}?receipt=1`} className="btn-ghost ml-auto text-xs">
            View receipt
          </Link>
        )}

        {booking.status === "declined" && (
          <span className="text-sm text-red-700">This request was declined.</span>
        )}
        {booking.status === "completed" && (
          <span className="text-sm font-medium text-emerald-700">Session complete 🎉</span>
        )}
      </div>
    </div>
  );
}

function SessionCheckIn({
  checkedIn,
  checkedOut,
  onCheckIn,
  onCheckOut,
}: {
  bookingId: string;
  checkedIn: boolean;
  checkedOut: boolean;
  onCheckIn: () => void;
  onCheckOut: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
        Session safety
      </span>
      {!checkedIn ? (
        <button className="btn-dark" onClick={onCheckIn}>
          📍 Check in
        </button>
      ) : (
        <span className="chip bg-emerald-100 text-emerald-700">✓ Checked in</span>
      )}
      {checkedIn && !checkedOut && (
        <button className="btn-primary" onClick={onCheckOut}>
          Check out & complete
        </button>
      )}
      {checkedOut && <span className="chip bg-ink/10 text-ink-soft">✓ Checked out</span>}
    </div>
  );
}

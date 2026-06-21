import { BookingStatus, ApprovalStatus } from "@/lib/types";

const BOOKING_STYLES: Record<BookingStatus, { label: string; className: string }> = {
  requested: { label: "Requested", className: "bg-orange-100 text-orange-700" },
  approved: { label: "Approved · Awaiting payment", className: "bg-blue-100 text-blue-700" },
  paid: { label: "Paid · Scheduled", className: "bg-emerald-100 text-emerald-700" },
  completed: { label: "Completed", className: "bg-ink/10 text-ink-soft" },
  declined: { label: "Declined", className: "bg-red-100 text-red-700" },
};

const APPROVAL_STYLES: Record<ApprovalStatus, { label: string; className: string }> = {
  pending: { label: "Pending review", className: "bg-amber-100 text-amber-700" },
  approved: { label: "Approved", className: "bg-emerald-100 text-emerald-700" },
  rejected: { label: "Rejected", className: "bg-red-100 text-red-700" },
};

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  const s = BOOKING_STYLES[status];
  return <span className={`chip ${s.className}`}>{s.label}</span>;
}

export function ApprovalStatusBadge({ status }: { status: ApprovalStatus }) {
  const s = APPROVAL_STYLES[status];
  return <span className={`chip ${s.className}`}>{s.label}</span>;
}

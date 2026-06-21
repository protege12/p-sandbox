import { Payment } from "./types";

export const PLATFORM_RATE = 0.15; // 15% total
export const MENTEE_RATE = 0.075; // 7.5% added to mentee
export const MENTOR_RATE = 0.075; // 7.5% deducted from mentor

export function money(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

// Computes the mock 15% split for a given gross price.
export function computeSplit(gross: number) {
  const menteeFee = round2(gross * MENTEE_RATE);
  const mentorFee = round2(gross * MENTOR_RATE);
  const platformTake = round2(menteeFee + mentorFee);
  const menteeCharge = round2(gross + menteeFee);
  const mentorPayout = round2(gross - mentorFee);
  return { gross, menteeFee, mentorFee, platformTake, menteeCharge, mentorPayout };
}

export function durationLabel(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = minutes / 60;
  return hours % 1 === 0 ? `${hours} hr` : `${hours.toFixed(1)} hr`;
}

export function relativeTime(iso: string): string {
  const then = new Date(iso).getTime();
  const now = Date.now();
  const diff = Math.max(0, now - then);
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function paymentSummary(p: Payment): string {
  return `${money(p.gross)} → platform take ${money(p.platformTake)}`;
}

export function initials(name: string): string {
  return name
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

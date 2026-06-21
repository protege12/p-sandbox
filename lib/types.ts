// ---------------------------------------------------------------------------
// Protégé — core domain types
// ---------------------------------------------------------------------------

export type Role = "guest" | "mentee" | "mentor" | "admin";

export type Field =
  | "graphic-design"
  | "illustration"
  | "photography"
  | "filmmaking"
  | "music-production"
  | "writing";

export const FIELDS: { id: Field; label: string }[] = [
  { id: "graphic-design", label: "Graphic Design" },
  { id: "illustration", label: "Illustration" },
  { id: "photography", label: "Photography" },
  { id: "filmmaking", label: "Filmmaking" },
  { id: "music-production", label: "Music Production" },
  { id: "writing", label: "Writing" },
];

export function fieldLabel(id: Field): string {
  return FIELDS.find((f) => f.id === id)?.label ?? id;
}

export type ApprovalStatus = "pending" | "approved" | "rejected";

export interface User {
  id: string;
  name: string;
  role: "mentee" | "mentor" | "admin";
  email: string;
  age?: number; // mentees are 16–21
  // Safety surface (structural only — never actually verified)
  ageVerified?: boolean;
  parentalConsentOnFile?: boolean;
}

export interface CredibilitySignal {
  label: string;
  value: string;
}

export interface MentorProfile {
  id: string;
  userId: string;
  name: string;
  field: Field;
  headline: string;
  bio: string;
  location: string;
  yearsExperience: number;
  approvalStatus: ApprovalStatus;
  verified: boolean;
  portfolioLinks: { label: string; url: string }[];
  credibility: CredibilitySignal[];
  // deterministic gradient seeds for self-contained, offline "artwork"
  accent: [string, string];
  submittedAt: string;
}

export type OfferingFormat = "in-person 1-on-1";

export interface Offering {
  id: string;
  mentorProfileId: string;
  field: Field;
  title: string;
  scope: string;
  deliverables: string[];
  durationMinutes: number;
  sessions: number;
  location: string;
  price: number; // USD
  format: OfferingFormat;
  cover: [string, string]; // gradient seeds
}

export type BookingStatus =
  | "requested"
  | "approved"
  | "paid"
  | "completed"
  | "declined";

export interface CheckIn {
  checkedInAt?: string;
  checkedOutAt?: string;
}

export interface Booking {
  id: string;
  offeringId: string;
  menteeId: string;
  status: BookingStatus;
  message: string;
  preferredTime: string;
  createdAt: string;
  updatedAt: string;
  paymentId?: string;
  checkIn?: CheckIn;
}

export interface Payment {
  id: string;
  bookingId: string;
  gross: number;
  menteeFee: number; // 7.5%
  mentorFee: number; // 7.5%
  platformTake: number; // 15%
  mentorPayout: number;
  menteeCharge: number;
  createdAt: string;
  reference: string;
}

export interface AppState {
  users: User[];
  mentorProfiles: MentorProfile[];
  offerings: Offering[];
  bookings: Booking[];
  payments: Payment[];
}

"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { computeSplit } from "./format";
import { seedState, DEMO_IDENTITY } from "./seed";
import {
  AppState,
  Booking,
  BookingStatus,
  MentorProfile,
  Offering,
  Payment,
  Role,
  User,
} from "./types";

const STORAGE_KEY = "protege:v1";

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

interface NewBookingInput {
  offeringId: string;
  message: string;
  preferredTime: string;
  consentAcknowledged: boolean;
}

interface StoreValue {
  state: AppState;
  role: Role;
  currentUser: User | null;
  mounted: boolean;
  setRole: (role: Role) => void;
  resetData: () => void;
  // selectors
  getOffering: (id: string) => Offering | undefined;
  getMentor: (id: string) => MentorProfile | undefined;
  getMentorByOffering: (offeringId: string) => MentorProfile | undefined;
  getUser: (id: string) => User | undefined;
  getPayment: (id: string) => Payment | undefined;
  approvedMentorIds: Set<string>;
  // booking actions
  createBooking: (input: NewBookingInput) => Booking;
  approveBooking: (id: string) => void;
  declineBooking: (id: string) => void;
  payBooking: (id: string) => Payment | undefined;
  completeBooking: (id: string) => void;
  checkIn: (id: string) => void;
  checkOut: (id: string) => void;
  // admin actions
  approveMentor: (profileId: string) => void;
  rejectMentor: (profileId: string) => void;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(() => clone(seedState));
  const [role, setRoleState] = useState<Role>("guest");
  const [mounted, setMounted] = useState(false);
  const idCounter = useRef(0);

  // Hydrate from localStorage after first paint (keeps SSR === first client render).
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { state: AppState; role: Role };
        if (parsed.state) setState(parsed.state);
        if (parsed.role) setRoleState(parsed.role);
      }
    } catch {
      // ignore corrupt storage; fall back to seed
    }
    setMounted(true);
  }, []);

  // Persist on change (only after hydration so we don't clobber stored data).
  useEffect(() => {
    if (!mounted) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ state, role }));
    } catch {
      // storage may be unavailable; demo still works in-memory
    }
  }, [state, role, mounted]);

  const nextId = useCallback((prefix: string) => {
    idCounter.current += 1;
    return `${prefix}-${Date.now().toString(36)}${idCounter.current}`;
  }, []);

  const currentUser = useMemo(() => {
    const id =
      role === "mentee"
        ? DEMO_IDENTITY.mentee
        : role === "mentor"
          ? DEMO_IDENTITY.mentor
          : role === "admin"
            ? DEMO_IDENTITY.admin
            : null;
    if (!id) return null;
    return state.users.find((u) => u.id === id) ?? null;
  }, [role, state.users]);

  const setRole = useCallback((r: Role) => setRoleState(r), []);

  const resetData = useCallback(() => {
    setState(clone(seedState));
    setRoleState("guest");
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* noop */
    }
  }, []);

  // --- selectors -----------------------------------------------------------
  const getOffering = useCallback(
    (id: string) => state.offerings.find((o) => o.id === id),
    [state.offerings],
  );
  const getMentor = useCallback(
    (id: string) => state.mentorProfiles.find((m) => m.id === id),
    [state.mentorProfiles],
  );
  const getMentorByOffering = useCallback(
    (offeringId: string) => {
      const o = state.offerings.find((x) => x.id === offeringId);
      return o ? state.mentorProfiles.find((m) => m.id === o.mentorProfileId) : undefined;
    },
    [state.offerings, state.mentorProfiles],
  );
  const getUser = useCallback(
    (id: string) => state.users.find((u) => u.id === id),
    [state.users],
  );
  const getPayment = useCallback(
    (id: string) => state.payments.find((p) => p.id === id),
    [state.payments],
  );
  const approvedMentorIds = useMemo(
    () =>
      new Set(
        state.mentorProfiles.filter((m) => m.approvalStatus === "approved").map((m) => m.id),
      ),
    [state.mentorProfiles],
  );

  // --- mutations -----------------------------------------------------------
  const patchBooking = useCallback(
    (id: string, patch: Partial<Booking>) => {
      setState((s) => ({
        ...s,
        bookings: s.bookings.map((b) =>
          b.id === id ? { ...b, ...patch, updatedAt: new Date().toISOString() } : b,
        ),
      }));
    },
    [],
  );

  const createBooking = useCallback(
    (input: NewBookingInput) => {
      const menteeId = DEMO_IDENTITY.mentee;
      const nowIso = new Date().toISOString();
      const booking: Booking = {
        id: nextId("bk"),
        offeringId: input.offeringId,
        menteeId,
        status: "requested",
        message: input.message,
        preferredTime: input.preferredTime,
        createdAt: nowIso,
        updatedAt: nowIso,
      };
      setState((s) => ({ ...s, bookings: [booking, ...s.bookings] }));
      return booking;
    },
    [nextId],
  );

  const approveBooking = useCallback(
    (id: string) => patchBooking(id, { status: "approved" }),
    [patchBooking],
  );
  const declineBooking = useCallback(
    (id: string) => patchBooking(id, { status: "declined" }),
    [patchBooking],
  );

  const payBooking = useCallback(
    (id: string) => {
      const booking = state.bookings.find((b) => b.id === id);
      if (!booking) return undefined;
      const offering = state.offerings.find((o) => o.id === booking.offeringId);
      if (!offering) return undefined;
      const split = computeSplit(offering.price);
      const payment: Payment = {
        id: nextId("pay"),
        bookingId: id,
        ...split,
        createdAt: new Date().toISOString(),
        reference: `PRT-${nextId("").slice(-6).toUpperCase()}`,
      };
      setState((s) => ({
        ...s,
        payments: [payment, ...s.payments],
        bookings: s.bookings.map((b) =>
          b.id === id
            ? { ...b, status: "paid" as BookingStatus, paymentId: payment.id, updatedAt: payment.createdAt }
            : b,
        ),
      }));
      return payment;
    },
    [state.bookings, state.offerings, nextId],
  );

  const completeBooking = useCallback(
    (id: string) => patchBooking(id, { status: "completed" }),
    [patchBooking],
  );

  const checkIn = useCallback(
    (id: string) => {
      const b = state.bookings.find((x) => x.id === id);
      patchBooking(id, {
        checkIn: { ...(b?.checkIn ?? {}), checkedInAt: new Date().toISOString() },
      });
    },
    [patchBooking, state.bookings],
  );

  const checkOut = useCallback(
    (id: string) => {
      const b = state.bookings.find((x) => x.id === id);
      patchBooking(id, {
        checkIn: { ...(b?.checkIn ?? {}), checkedOutAt: new Date().toISOString() },
        status: "completed",
      });
    },
    [patchBooking, state.bookings],
  );

  const approveMentor = useCallback((profileId: string) => {
    setState((s) => ({
      ...s,
      mentorProfiles: s.mentorProfiles.map((m) =>
        m.id === profileId ? { ...m, approvalStatus: "approved", verified: true } : m,
      ),
    }));
  }, []);

  const rejectMentor = useCallback((profileId: string) => {
    setState((s) => ({
      ...s,
      mentorProfiles: s.mentorProfiles.map((m) =>
        m.id === profileId ? { ...m, approvalStatus: "rejected" } : m,
      ),
    }));
  }, []);

  const value: StoreValue = {
    state,
    role,
    currentUser,
    mounted,
    setRole,
    resetData,
    getOffering,
    getMentor,
    getMentorByOffering,
    getUser,
    getPayment,
    approvedMentorIds,
    createBooking,
    approveBooking,
    declineBooking,
    payBooking,
    completeBooking,
    checkIn,
    checkOut,
    approveMentor,
    rejectMentor,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within a StoreProvider");
  return ctx;
}

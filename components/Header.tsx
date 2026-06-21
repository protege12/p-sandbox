"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";
import { DEMO_IDENTITY } from "@/lib/seed";
import { Wordmark } from "./Wordmark";
import { RoleSwitcher } from "./RoleSwitcher";

function NavLink({
  href,
  label,
  active,
  count,
}: {
  href: string;
  label: string;
  active: boolean;
  count?: number;
}) {
  return (
    <Link
      href={href}
      className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
        active ? "bg-ink/[0.07] text-ink" : "text-ink-muted hover:text-ink"
      }`}
    >
      {label}
      {count ? (
        <span className="ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-orange px-1.5 text-[11px] font-bold text-white">
          {count}
        </span>
      ) : null}
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const { role, state, mounted, currentUser } = useStore();
  const effectiveRole = mounted ? role : "guest";

  const mentorRequestCount = mounted
    ? state.bookings.filter((b) => {
        const offering = state.offerings.find((o) => o.id === b.offeringId);
        const mentor = offering
          ? state.mentorProfiles.find((m) => m.id === offering.mentorProfileId)
          : undefined;
        return mentor?.userId === DEMO_IDENTITY.mentor && b.status === "requested";
      }).length
    : 0;

  const menteeActiveCount = mounted
    ? state.bookings.filter(
        (b) => b.menteeId === DEMO_IDENTITY.mentee && b.status !== "declined",
      ).length
    : 0;

  const pendingMentorCount = mounted
    ? state.mentorProfiles.filter((m) => m.approvalStatus === "pending").length
    : 0;

  return (
    <header className="sticky top-0 z-40 border-b border-ink/[0.08] bg-cream/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Wordmark size="text-2xl" />
          <nav className="hidden items-center gap-1 md:flex">
            <NavLink href="/" label="Discover" active={pathname === "/"} />
            {effectiveRole === "mentee" && (
              <NavLink
                href="/bookings"
                label="My Bookings"
                active={pathname.startsWith("/bookings")}
                count={menteeActiveCount}
              />
            )}
            {effectiveRole === "mentor" && (
              <NavLink
                href="/requests"
                label="Requests"
                active={pathname.startsWith("/requests")}
                count={mentorRequestCount}
              />
            )}
            {effectiveRole === "admin" && (
              <NavLink
                href="/admin"
                label="Review Queue"
                active={pathname.startsWith("/admin")}
                count={pendingMentorCount}
              />
            )}
            <NavLink href="/about" label="How it works" active={pathname.startsWith("/about")} />
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {mounted && currentUser && (
            <span className="hidden text-right text-xs leading-tight lg:block">
              <span className="block font-semibold text-ink">{currentUser.name}</span>
              <span className="block capitalize text-ink-faint">{currentUser.role}</span>
            </span>
          )}
          <RoleSwitcher />
        </div>
      </div>

      {/* Mobile nav row */}
      <div className="container-page flex items-center gap-1 overflow-x-auto pb-2 md:hidden">
        <NavLink href="/" label="Discover" active={pathname === "/"} />
        {effectiveRole === "mentee" && (
          <NavLink href="/bookings" label="My Bookings" active={pathname.startsWith("/bookings")} count={menteeActiveCount} />
        )}
        {effectiveRole === "mentor" && (
          <NavLink href="/requests" label="Requests" active={pathname.startsWith("/requests")} count={mentorRequestCount} />
        )}
        {effectiveRole === "admin" && (
          <NavLink href="/admin" label="Review Queue" active={pathname.startsWith("/admin")} count={pendingMentorCount} />
        )}
        <NavLink href="/about" label="How it works" active={pathname.startsWith("/about")} />
      </div>
    </header>
  );
}

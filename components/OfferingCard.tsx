import Link from "next/link";
import { MentorProfile, Offering } from "@/lib/types";
import { money, durationLabel } from "@/lib/format";
import { CoverArt, Avatar } from "./Artwork";
import { VerifiedMark } from "./VerifiedMark";

export function OfferingCard({
  offering,
  mentor,
}: {
  offering: Offering;
  mentor: MentorProfile;
}) {
  return (
    <Link
      href={`/offering/${offering.id}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-ink/[0.08] bg-white/70 transition-all duration-200 hover:-translate-y-1 hover:border-ink/15 hover:shadow-xl hover:shadow-ink/5"
    >
      <CoverArt
        colors={offering.cover}
        field={offering.field}
        title={offering.title}
        className="aspect-[4/3] w-full"
      />
      <div className="flex flex-1 flex-col p-5">
        <p className="line-clamp-2 text-sm leading-relaxed text-ink-soft">{offering.scope}</p>

        <div className="mt-4 flex items-center gap-2.5">
          <Avatar name={mentor.name} colors={mentor.accent} size={36} />
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <span className="truncate text-sm font-semibold text-ink">{mentor.name}</span>
              {mentor.verified && <VerifiedMark size={14} />}
            </div>
            <span className="text-xs text-ink-faint">{mentor.yearsExperience} yrs experience</span>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3 border-t border-ink/[0.07] pt-4 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-1">
            <DotIcon /> {durationLabel(offering.durationMinutes)}
          </span>
          <span className="truncate" title={offering.location}>
            📍 {offering.location.split("—")[0].trim()}
          </span>
        </div>

        <div className="mt-3 flex items-end justify-between">
          <span className="text-2xl font-bold text-ink">{money(offering.price)}</span>
          <span className="text-xs font-medium text-orange transition-transform group-hover:translate-x-0.5">
            View details →
          </span>
        </div>
      </div>
    </Link>
  );
}

function DotIcon() {
  return <span className="inline-block h-1.5 w-1.5 rounded-full bg-orange" />;
}

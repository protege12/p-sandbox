import { computeSplit } from "./format";
import {
  AppState,
  Booking,
  MentorProfile,
  Offering,
  Payment,
  User,
} from "./types";

// ---------------------------------------------------------------------------
// Deterministic, fully offline seed data for the Protégé sandbox.
// No external services, images, or keys. Everything renders from this file.
// ---------------------------------------------------------------------------

const now = new Date("2026-06-21T15:00:00.000Z");
const hoursAgo = (h: number) => new Date(now.getTime() - h * 3600_000).toISOString();
const daysAgo = (d: number) => hoursAgo(d * 24);

// --- Users -----------------------------------------------------------------

const users: User[] = [
  {
    id: "u-admin",
    name: "Avery Sloan",
    role: "admin",
    email: "avery@protege.studio",
  },
  // Primary demo mentee (under 18 -> parental consent surfaces in UI)
  {
    id: "u-zoe",
    name: "Zoe Tran",
    role: "mentee",
    email: "zoe.tran@example.com",
    age: 17,
    ageVerified: true,
    parentalConsentOnFile: true,
  },
  {
    id: "u-liam",
    name: "Liam Carter",
    role: "mentee",
    email: "liam.carter@example.com",
    age: 19,
    ageVerified: true,
    parentalConsentOnFile: false,
  },
  // Mentor user accounts (one per profile)
  { id: "u-maya", name: "Maya Okonkwo", role: "mentor", email: "maya@example.com" },
  { id: "u-sasha", name: "Sasha Lindqvist", role: "mentor", email: "sasha@example.com" },
  { id: "u-devon", name: "Devon Reyes", role: "mentor", email: "devon@example.com" },
  { id: "u-theo", name: "Theo Marchetti", role: "mentor", email: "theo@example.com" },
  { id: "u-imani", name: "Imani Brooks", role: "mentor", email: "imani@example.com" },
  { id: "u-caleb", name: "Caleb Nguyen", role: "mentor", email: "caleb@example.com" },
  { id: "u-priya", name: "Priya Raman", role: "mentor", email: "priya@example.com" },
  // Pending mentors awaiting admin review
  { id: "u-marcus", name: "Marcus Webb", role: "mentor", email: "marcus@example.com" },
  { id: "u-elena", name: "Elena Castellano", role: "mentor", email: "elena@example.com" },
];

// --- Mentor profiles -------------------------------------------------------

const mentorProfiles: MentorProfile[] = [
  {
    id: "m-maya",
    userId: "u-maya",
    name: "Maya Okonkwo",
    field: "graphic-design",
    headline: "Brand designer building identities for Indy makers",
    bio: "I run a small studio off Mass Ave and have spent nine years shaping brands for local restaurants, nonprofits, and musicians. I love walking someone through the why behind a mark, not just the how. Expect honest critique and a real system you can keep using.",
    location: "Indianapolis, IN",
    yearsExperience: 9,
    approvalStatus: "approved",
    verified: true,
    portfolioLinks: [
      { label: "Behance", url: "https://behance.net/mayaokonkwo" },
      { label: "Studio site", url: "https://okonkwo.studio" },
    ],
    credibility: [
      { label: "Experience", value: "9 years, agency + studio" },
      { label: "Notable work", value: "Newfields, Tinker Coffee, GANGGANG" },
      { label: "Education", value: "BFA, Herron School of Art + Design" },
      { label: "Recognition", value: "AIGA Indy member, 2x award" },
    ],
    accent: ["#FF6723", "#B83D0A"],
    submittedAt: daysAgo(120),
  },
  {
    id: "m-sasha",
    userId: "u-sasha",
    name: "Sasha Lindqvist",
    field: "illustration",
    headline: "Illustrator & character designer for games and editorial",
    bio: "I draw characters and worlds for indie games and magazines. My favorite thing is helping someone find their line — the mark that feels like only they could have made it. We'll work from your sketchbook, not a template.",
    location: "Indianapolis, IN",
    yearsExperience: 7,
    approvalStatus: "approved",
    verified: true,
    portfolioLinks: [
      { label: "Behance", url: "https://behance.net/sashalind" },
      { label: "Instagram", url: "https://instagram.com/sasha.draws" },
    ],
    credibility: [
      { label: "Experience", value: "7 years freelance illustration" },
      { label: "Notable work", value: "Two published graphic novels" },
      { label: "Clients", value: "Indianapolis Monthly, indie studios" },
      { label: "Community", value: "Mentor, Indy Comic Collective" },
    ],
    accent: ["#7C5CFF", "#3B2A9E"],
    submittedAt: daysAgo(110),
  },
  {
    id: "m-devon",
    userId: "u-devon",
    name: "Devon Reyes",
    field: "photography",
    headline: "Portrait & documentary photographer",
    bio: "I shoot portraits and documentary work around the city. I learned everything in the field, and I teach the same way — natural light, a real subject, and a camera in your hands within the first ten minutes. Bring whatever gear you have, even a phone.",
    location: "Indianapolis, IN",
    yearsExperience: 11,
    approvalStatus: "approved",
    verified: true,
    portfolioLinks: [
      { label: "Portfolio", url: "https://devonreyes.photo" },
      { label: "Instagram", url: "https://instagram.com/devon.reyes" },
    ],
    credibility: [
      { label: "Experience", value: "11 years, editorial + commercial" },
      { label: "Published", value: "IndyStar, Indy Maven" },
      { label: "Exhibited", value: "Stutz Artist Open House" },
      { label: "Gear", value: "Loaner bodies available on site" },
    ],
    accent: ["#2BB3A3", "#0E6B61"],
    submittedAt: daysAgo(95),
  },
  {
    id: "m-theo",
    userId: "u-theo",
    name: "Theo Marchetti",
    field: "filmmaking",
    headline: "Director & editor — shorts, music videos, docs",
    bio: "I make short films and music videos and edit for other directors. I'll help you go from an idea to something you can actually shoot this month with the gear you can actually get. We talk story first, then the technical stuff that serves it.",
    location: "Indianapolis, IN",
    yearsExperience: 8,
    approvalStatus: "approved",
    verified: true,
    portfolioLinks: [
      { label: "Vimeo", url: "https://vimeo.com/theomarchetti" },
      { label: "Reel", url: "https://marchetti.film" },
    ],
    credibility: [
      { label: "Experience", value: "8 years writing + directing" },
      { label: "Festivals", value: "Heartland Film selection" },
      { label: "Clients", value: "Local labels, small brands" },
      { label: "Tools", value: "DaVinci Resolve, Premiere" },
    ],
    accent: ["#FF477E", "#A8164A"],
    submittedAt: daysAgo(80),
  },
  {
    id: "m-imani",
    userId: "u-imani",
    name: "Imani Brooks",
    field: "music-production",
    headline: "Producer & beatmaker — hip-hop, R&B, soul",
    bio: "I produce out of a home studio and have placed beats with regional artists. I teach producing the way I learned it: make a full loop in the first session, then learn to finish. We'll use free tools so you can keep going after we're done.",
    location: "Indianapolis, IN",
    yearsExperience: 6,
    approvalStatus: "approved",
    verified: true,
    portfolioLinks: [
      { label: "SoundCloud", url: "https://soundcloud.com/imanibrooks" },
      { label: "Beatstars", url: "https://beatstars.com/imanibrooks" },
    ],
    credibility: [
      { label: "Experience", value: "6 years producing" },
      { label: "Placements", value: "15+ regional artist tracks" },
      { label: "Streams", value: "400k+ on produced records" },
      { label: "Tools", value: "FL Studio, Ableton, free stems" },
    ],
    accent: ["#F2A93B", "#A9690A"],
    submittedAt: daysAgo(70),
  },
  {
    id: "m-caleb",
    userId: "u-caleb",
    name: "Caleb Nguyen",
    field: "writing",
    headline: "Essayist, lyricist & writing coach",
    bio: "I write essays and lyrics and have spent years helping young writers find their voice without flattening it. We'll work on something you actually care about — a college essay, a song, a zine piece — and leave with a draft that sounds like you.",
    location: "Indianapolis, IN",
    yearsExperience: 10,
    approvalStatus: "approved",
    verified: true,
    portfolioLinks: [
      { label: "Writing", url: "https://calebnguyen.ink" },
      { label: "Substack", url: "https://calebnguyen.substack.com" },
    ],
    credibility: [
      { label: "Experience", value: "10 years writing + teaching" },
      { label: "Published", value: "Essays in 3 literary journals" },
      { label: "Teaching", value: "Former Indy Writes workshop lead" },
      { label: "Focus", value: "Personal essay, songwriting" },
    ],
    accent: ["#5B8DEF", "#244C9E"],
    submittedAt: daysAgo(60),
  },
  {
    id: "m-priya",
    userId: "u-priya",
    name: "Priya Raman",
    field: "graphic-design",
    headline: "Motion & brand designer for screens",
    bio: "I design motion graphics and digital brand systems. I came up self-taught and I love demystifying the tools. We'll build something that moves in our session and talk through how to think in motion, not just static frames.",
    location: "Indianapolis, IN",
    yearsExperience: 5,
    approvalStatus: "approved",
    verified: true,
    portfolioLinks: [
      { label: "Behance", url: "https://behance.net/priyaraman" },
      { label: "Dribbble", url: "https://dribbble.com/priyaraman" },
    ],
    credibility: [
      { label: "Experience", value: "5 years motion + brand" },
      { label: "Clients", value: "Salesforce Indy, local startups" },
      { label: "Skills", value: "After Effects, Figma, Cavalry" },
      { label: "Community", value: "Speaker, Indy Design Week" },
    ],
    accent: ["#E84393", "#8E1C5C"],
    submittedAt: daysAgo(45),
  },
  // --- Pending approval (NOT shown on discover until admin approves) --------
  {
    id: "m-marcus",
    userId: "u-marcus",
    name: "Marcus Webb",
    field: "music-production",
    headline: "Mix engineer & producer — rock, indie, electronic",
    bio: "Mix engineer with a decade behind the board. I want to help young producers understand the back half of production — the part where a rough idea becomes something that sounds finished. Applying to mentor through Protégé.",
    location: "Indianapolis, IN",
    yearsExperience: 10,
    approvalStatus: "pending",
    verified: false,
    portfolioLinks: [
      { label: "SoundCloud", url: "https://soundcloud.com/marcuswebbmix" },
    ],
    credibility: [
      { label: "Experience", value: "10 years mixing" },
      { label: "Studios", value: "Freelance + 2 commercial rooms" },
      { label: "Genres", value: "Rock, indie, electronic" },
    ],
    accent: ["#3DBE8B", "#176B4C"],
    submittedAt: hoursAgo(20),
  },
  {
    id: "m-elena",
    userId: "u-elena",
    name: "Elena Castellano",
    field: "writing",
    headline: "Screenwriter & playwright",
    bio: "Screenwriter and playwright new to mentoring. I'd love to help teens write their first script and understand structure without losing the spark of why they started. Excited to be reviewed by the Protégé team.",
    location: "Indianapolis, IN",
    yearsExperience: 4,
    approvalStatus: "pending",
    verified: false,
    portfolioLinks: [
      { label: "Site", url: "https://elenacastellano.com" },
    ],
    credibility: [
      { label: "Experience", value: "4 years screen + stage" },
      { label: "Produced", value: "2 staged readings, Indy Fringe" },
      { label: "Focus", value: "Structure, dialogue, first drafts" },
    ],
    accent: ["#C0653A", "#7A3A1E"],
    submittedAt: hoursAgo(6),
  },
];

// --- Offerings -------------------------------------------------------------

const offerings: Offering[] = [
  // Maya — graphic design
  {
    id: "o-maya-brand",
    mentorProfileId: "m-maya",
    field: "graphic-design",
    title: "Brand Identity Sprint",
    scope:
      "Bring a project — a club, a small business, your own creative practice — and we'll define its voice and build the core of a visual identity together: logo direction, type, and a color system you leave with.",
    deliverables: [
      "A defined brand direction & moodboard",
      "Primary logo lockup sketch",
      "Type + color system to keep",
    ],
    durationMinutes: 90,
    sessions: 1,
    location: "Central Library, Downtown — public study room",
    price: 120,
    format: "in-person 1-on-1",
    cover: ["#FF6723", "#141412"],
  },
  {
    id: "o-maya-poster",
    mentorProfileId: "m-maya",
    field: "graphic-design",
    title: "Poster & Layout Lab",
    scope:
      "Design a real poster for a real event start to finish. We'll cover grid, hierarchy, and type pairing while you make something you can actually print and hang.",
    deliverables: ["One finished poster file", "A reusable layout grid", "Type-pairing cheat sheet"],
    durationMinutes: 60,
    sessions: 1,
    location: "Newfields — The Café tables",
    price: 75,
    format: "in-person 1-on-1",
    cover: ["#E8500F", "#F2EDE4"],
  },
  // Sasha — illustration
  {
    id: "o-sasha-character",
    mentorProfileId: "m-sasha",
    field: "illustration",
    title: "Character Design Intensive",
    scope:
      "Take a character from your head to a turnaround sheet. We'll work shape language, silhouette, and expression so your character reads instantly and feels like yours.",
    deliverables: ["Character turnaround sketch", "Expression sheet", "Shape-language notes"],
    durationMinutes: 90,
    sessions: 1,
    location: "Garfield Park Conservatory — atrium",
    price: 95,
    format: "in-person 1-on-1",
    cover: ["#7C5CFF", "#F2EDE4"],
  },
  {
    id: "o-sasha-editorial",
    mentorProfileId: "m-sasha",
    field: "illustration",
    title: "Editorial Illustration Critique",
    scope:
      "Bring 3–5 pieces and we'll do a real portfolio critique — what's working, what's holding you back, and how to build a body of work that gets you hired.",
    deliverables: ["Written critique of your pieces", "A focused growth plan", "Reference reading list"],
    durationMinutes: 60,
    sessions: 1,
    location: "Tinker Coffee Co. — Speedway",
    price: 70,
    format: "in-person 1-on-1",
    cover: ["#3B2A9E", "#FF6723"],
  },
  // Devon — photography
  {
    id: "o-devon-portrait",
    mentorProfileId: "m-devon",
    field: "photography",
    title: "Portrait Lighting Walkthrough",
    scope:
      "Shoot real portraits in natural and available light. You'll run the camera, direct a subject, and learn to see light instead of fighting it. Loaner body available if you need one.",
    deliverables: ["A small edited portrait set", "Lighting + posing notes", "A repeatable shoot checklist"],
    durationMinutes: 120,
    sessions: 1,
    location: "Bottleworks District — public plaza",
    price: 110,
    format: "in-person 1-on-1",
    cover: ["#2BB3A3", "#141412"],
  },
  {
    id: "o-devon-lightroom",
    mentorProfileId: "m-devon",
    field: "photography",
    title: "Lightroom Editing Session",
    scope:
      "Bring your raw files and we'll build an edit from scratch — color, tone, and a preset you can reuse. Learn to develop a consistent look that's recognizably yours.",
    deliverables: ["One fully edited image", "A custom preset", "An editing workflow"],
    durationMinutes: 75,
    sessions: 1,
    location: "Central Library, Downtown — public study room",
    price: 80,
    format: "in-person 1-on-1",
    cover: ["#0E6B61", "#F2EDE4"],
  },
  // Theo — filmmaking
  {
    id: "o-theo-short",
    mentorProfileId: "m-theo",
    field: "filmmaking",
    title: "Short Film Fundamentals",
    scope:
      "Turn a loose idea into a shootable short. We'll break story, shot list, and a plan you can pull off with a phone or a borrowed camera this month.",
    deliverables: ["A one-page treatment", "A shot list", "A realistic production plan"],
    durationMinutes: 120,
    sessions: 1,
    location: "Newfields — Toby lobby & grounds",
    price: 130,
    format: "in-person 1-on-1",
    cover: ["#FF477E", "#141412"],
  },
  {
    id: "o-theo-color",
    mentorProfileId: "m-theo",
    field: "filmmaking",
    title: "Color Grading in DaVinci",
    scope:
      "Bring footage and we'll grade it together in DaVinci Resolve (free). Learn the node tree, building a look, and matching shots so your project feels intentional.",
    deliverables: ["A graded clip", "A reusable node setup", "A look-building method"],
    durationMinutes: 90,
    sessions: 1,
    location: "Central Library, Downtown — public study room",
    price: 90,
    format: "in-person 1-on-1",
    cover: ["#A8164A", "#F2EDE4"],
  },
  // Imani — music production
  {
    id: "o-imani-beat",
    mentorProfileId: "m-imani",
    field: "music-production",
    title: "Beat-Making from Scratch",
    scope:
      "Make a full beat in one sitting. We'll cover drums, melody, and arrangement using free tools, so you walk away with a loop and the skills to keep building.",
    deliverables: ["A finished beat/loop", "A free starter project file", "An arrangement framework"],
    durationMinutes: 120,
    sessions: 1,
    location: "Indianapolis Public Library — The Learning Curve studio",
    price: 100,
    format: "in-person 1-on-1",
    cover: ["#F2A93B", "#141412"],
  },
  {
    id: "o-imani-mix",
    mentorProfileId: "m-imani",
    field: "music-production",
    title: "Mixing & Arrangement Review",
    scope:
      "Bring a track that feels stuck and we'll diagnose it together — levels, space, arrangement — and get it sounding finished. Real listening on real monitors.",
    deliverables: ["A mix critique", "A revised arrangement plan", "A simple mixing checklist"],
    durationMinutes: 90,
    sessions: 1,
    location: "Monon Coffee Co. — Broad Ripple",
    price: 85,
    format: "in-person 1-on-1",
    cover: ["#A9690A", "#F2EDE4"],
  },
  // Caleb — writing
  {
    id: "o-caleb-essay",
    mentorProfileId: "m-caleb",
    field: "writing",
    title: "Personal Essay Workshop",
    scope:
      "Work on an essay that matters to you — a college piece, a personal story, a zine entry. We'll find the real subject under the surface and shape a draft that sounds like you.",
    deliverables: ["A revised essay draft", "Line-level feedback", "A revision plan"],
    durationMinutes: 90,
    sessions: 1,
    location: "Books & Brews — North Indy",
    price: 65,
    format: "in-person 1-on-1",
    cover: ["#5B8DEF", "#141412"],
  },
  {
    id: "o-caleb-lyrics",
    mentorProfileId: "m-caleb",
    field: "writing",
    title: "Songwriting & Lyrics Lab",
    scope:
      "Bring a hook, a verse, or just a feeling. We'll build a lyric with real craft — image, rhyme, and structure — and leave with something you can actually sing.",
    deliverables: ["A finished lyric draft", "Rhyme + image techniques", "A co-writing method"],
    durationMinutes: 60,
    sessions: 1,
    location: "Hubbard & Cravens — Monon",
    price: 80,
    format: "in-person 1-on-1",
    cover: ["#244C9E", "#F2EDE4"],
  },
  // Priya — graphic design (motion)
  {
    id: "o-priya-motion",
    mentorProfileId: "m-priya",
    field: "graphic-design",
    title: "Motion Graphics Starter",
    scope:
      "Animate your first piece — a logo sting or a kinetic-type clip — in After Effects. We'll cover easing, timing, and how to think in motion instead of static frames.",
    deliverables: ["A short animated clip", "An easing + timing primer", "A starter project file"],
    durationMinutes: 90,
    sessions: 1,
    location: "Bottleworks District — public plaza",
    price: 115,
    format: "in-person 1-on-1",
    cover: ["#E84393", "#141412"],
  },
  {
    id: "o-priya-portfolio",
    mentorProfileId: "m-priya",
    field: "graphic-design",
    title: "Portfolio Review & Direction",
    scope:
      "Bring your design work and we'll figure out what story it tells and where it should go next. Honest feedback plus a concrete plan to make it hire-ready.",
    deliverables: ["A portfolio critique", "A prioritized improvement list", "Direction for your next 3 pieces"],
    durationMinutes: 60,
    sessions: 1,
    location: "Calvin Fletcher's Coffee Co. — Fletcher Place",
    price: 70,
    format: "in-person 1-on-1",
    cover: ["#8E1C5C", "#F2EDE4"],
  },
];

// --- Bookings & payments ---------------------------------------------------
// Built so the primary mentee (Zoe) and primary mentor (Maya) both have a
// rich spread of states to walk through.

const bookings: Booking[] = [];
const payments: Payment[] = [];

function addBooking(b: Booking, withPayment = false) {
  if (withPayment) {
    const offering = offerings.find((o) => o.id === b.offeringId)!;
    const split = computeSplit(offering.price);
    const payment: Payment = {
      id: `pay-${b.id}`,
      bookingId: b.id,
      ...split,
      createdAt: b.updatedAt,
      reference: `PRT-${b.id.slice(-6).toUpperCase()}`,
    };
    payments.push(payment);
    b.paymentId = payment.id;
  }
  bookings.push(b);
}

// 1. Zoe -> Maya Brand Identity Sprint — requested
addBooking({
  id: "bk-1001",
  offeringId: "o-maya-brand",
  menteeId: "u-zoe",
  status: "requested",
  message:
    "Hi Maya! I'm starting a small sticker brand and I have no idea how to make it look cohesive. I'd love help defining the vibe.",
  preferredTime: "Saturday afternoons",
  createdAt: hoursAgo(5),
  updatedAt: hoursAgo(5),
});

// 2. Liam -> Maya Brand Identity Sprint — requested
addBooking({
  id: "bk-1002",
  offeringId: "o-maya-brand",
  menteeId: "u-liam",
  status: "requested",
  message:
    "I'm rebranding my photography page and want a real identity instead of just a logo I made in Canva. Can we work on that?",
  preferredTime: "Weekday evenings",
  createdAt: hoursAgo(28),
  updatedAt: hoursAgo(28),
});

// 3. Zoe -> Maya Poster & Layout Lab — approved (ready for mentee to pay)
addBooking({
  id: "bk-1003",
  offeringId: "o-maya-poster",
  menteeId: "u-zoe",
  status: "approved",
  message:
    "I'm making a poster for my school's art show and want it to actually look professional. Thank you!",
  preferredTime: "Sunday mornings",
  createdAt: daysAgo(3),
  updatedAt: hoursAgo(30),
});

// 4. Liam -> Maya Poster & Layout Lab — paid (checked in, session upcoming/in-progress)
addBooking(
  {
    id: "bk-1004",
    offeringId: "o-maya-poster",
    menteeId: "u-liam",
    status: "paid",
    message: "Need a gig poster for my band's show at the end of the month.",
    preferredTime: "This weekend",
    createdAt: daysAgo(6),
    updatedAt: daysAgo(2),
    checkIn: { checkedInAt: daysAgo(2) },
  },
  true,
);

// 5. Zoe -> Devon Portrait Lighting — completed (full history w/ check-out)
addBooking(
  {
    id: "bk-1005",
    offeringId: "o-devon-portrait",
    menteeId: "u-zoe",
    status: "completed",
    message:
      "I want to get better at shooting my friends' portraits for our zine. I only have a phone and an old DSLR.",
    preferredTime: "Completed",
    createdAt: daysAgo(14),
    updatedAt: daysAgo(9),
    checkIn: { checkedInAt: daysAgo(9), checkedOutAt: daysAgo(9) },
  },
  true,
);

// 6. Zoe -> Caleb Personal Essay — requested
addBooking({
  id: "bk-1006",
  offeringId: "o-caleb-essay",
  menteeId: "u-zoe",
  status: "requested",
  message:
    "Working on my college application essay and it feels generic. I'd love help finding what's actually mine in it.",
  preferredTime: "After school weekdays",
  createdAt: hoursAgo(50),
  updatedAt: hoursAgo(50),
});

// 7. Liam -> Theo Short Film — declined (shows the decline path)
addBooking({
  id: "bk-1007",
  offeringId: "o-theo-short",
  menteeId: "u-liam",
  status: "declined",
  message: "I want to make a music video this summer but I've never directed anything.",
  preferredTime: "Flexible",
  createdAt: daysAgo(8),
  updatedAt: daysAgo(7),
});

// --- Exported initial state ------------------------------------------------

export const seedState: AppState = {
  users,
  mentorProfiles,
  offerings,
  bookings,
  payments,
};

// Stable identities used by the fake auth / role switcher.
export const DEMO_IDENTITY = {
  mentee: "u-zoe",
  mentor: "u-maya",
  admin: "u-admin",
} as const;

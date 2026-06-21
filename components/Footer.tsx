import { Wordmark } from "./Wordmark";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-ink/[0.08] bg-cream-dark/40">
      <div className="container-page grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Wordmark size="text-2xl" />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-muted">
            Real 1-on-1, in-person creative mentorship for ages 16–21 in Indianapolis.
          </p>
        </div>
        <FooterCol
          title="Explore"
          links={["Graphic Design", "Illustration", "Photography", "Filmmaking", "Music Production", "Writing"]}
        />
        <FooterCol title="Trust & Safety" links={["Age verification", "Parental consent", "Public spaces only", "Check-in / check-out"]} />
        <FooterCol title="Protégé" links={["How it works", "Become a mentor", "For parents", "Contact"]} />
      </div>
      <div className="container-page flex flex-col gap-2 border-t border-ink/[0.08] py-6 text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 Protégé · Indianapolis, IN</span>
        <span className="font-medium">Sandbox demo — no real accounts, payments, or verification.</span>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">{title}</h4>
      <ul className="mt-3 space-y-2">
        {links.map((l) => (
          <li key={l}>
            <span className="cursor-default text-sm text-ink-muted hover:text-ink">{l}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

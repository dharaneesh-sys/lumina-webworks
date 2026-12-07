import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Studio — Lumina Webworks",
  description:
    "Two people, one team. Who builds what, how a project runs week to week, and the work we don't take on.",
  alternates: { canonical: "/studio" },
};

const people = [
  {
    name: "Dharaneesh",
    role: "Design systems, frontend, infrastructure, security.",
    body: "Builds the interface and the box it runs on. Wrote an email transport analyser that reads packet captures, audited 340 interaction handlers across 35 routes before changing a single one, and keeps the design tokens in a file anyone can read. Runs the servers, the backups and the gates.",
  },
  {
    name: "Devanand",
    role: "Product architecture, APIs, mobile, data engines.",
    body: "Designs the system behind the screens. Built a four-app vehicle platform on one FastAPI backend with two native Expo apps, and a carbon grading engine where every emission factor is cited and fifty tests hold the arithmetic. Thinks in contracts and migrations before pixels.",
  },
];

const howWeWork = [
  {
    title: "One-week design sign-off.",
    body: "We design the first screen set in week one and you approve or redirect it there. No designing in the dark for a month.",
  },
  {
    title: "A demo every Friday.",
    body: "Working software, on staging, not a status email.",
  },
  {
    title: "One channel.",
    body: "WhatsApp for speed, email for anything that changes the scope. Decisions live in writing, so nobody remembers the meeting differently.",
  },
  {
    title: "Change orders, not goodwill.",
    body: "If it is outside the written scope, it gets quoted. That protects your budget as much as ours.",
  },
];

const refused = [
  "Reskin a template and call it custom.",
  "Pitch for free. We will do one free teardown and tell you what we think; after that it is paid work.",
  "Add \u201cjust one more page\u201d at the end of a build without a change order.",
  "Take on work we cannot maintain after launch.",
];

export default function StudioPage() {
  return (
    <main id="main">
      <section
        className="wrap"
        style={{ paddingBlock: "clamp(40px, 6vw, 72px)" }}
      >
        <p className="label">Studio</p>
        <h1 className="h1" style={{ marginTop: 12, maxWidth: "22ch" }}>
          Two people. That&apos;s the studio.
        </h1>
        <p className="lede" style={{ marginTop: 20 }}>
          Lumina Webworks is Dharaneesh and Devanand. We started it because the
          work we kept seeing was split badly: a designer who could not ship, a
          developer who would not design, and a client paying both of them to
          argue. We would rather be the two people who own the whole thing.
        </p>
      </section>

      <section className="wrap" style={{ paddingBottom: 32 }}>
        {people.map((person) => (
          <div className="person" key={person.name}>
            <div>
              <h2 className="h2">{person.name}</h2>
              <p className="label" style={{ marginTop: 8 }}>
                {person.role}
              </p>
            </div>
            <p style={{ margin: 0, color: "var(--color-ink-2)" }}>
              {person.body}
            </p>
          </div>
        ))}
      </section>

      <section className="wrap section">
        <div className="split">
          <h2 className="h2">How we work</h2>
          <dl style={{ display: "grid", gap: 20, margin: 0 }}>
            {howWeWork.map((rule) => (
              <div key={rule.title}>
                <dt style={{ fontWeight: 500 }}>{rule.title}</dt>
                <dd style={{ margin: "4px 0 0", color: "var(--color-ink-2)" }}>
                  {rule.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap section">
        <div className="split">
          <h2 className="h2">What we won&apos;t do</h2>
          <ul style={{ display: "grid", gap: 12, margin: 0, paddingLeft: 18 }}>
            {refused.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap section">
        <blockquote className="callout" style={{ margin: 0 }}>
          <p className="h2" style={{ margin: 0 }}>
            We are early.
          </p>
          <p className="lede" style={{ marginTop: 12, maxWidth: "62ch" }}>
            That means you get our full attention, our best work, and a price
            that reflects where we are — not a junior&apos;s work at an
            agency&apos;s rate. It also means we are two people: we run at most
            two projects at once, and we will tell you when the calendar is full
            rather than overbook and deliver late.
          </p>
        </blockquote>
      </section>

      <section className="wrap section">
        <div className="cta-row">
          <Link className="btn btn-primary" href="/start">
            Start a project
          </Link>
          <Link className="btn btn-secondary" href="/work">
            See the work
          </Link>
        </div>
      </section>
    </main>
  );
}

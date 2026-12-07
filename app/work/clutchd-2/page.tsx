import type { Metadata } from "next";
import Link from "next/link";
import { CaseBlock } from "@/components/case-block";
import { SpecSheet } from "@/components/spec-sheet";
import { getProject, nextProject } from "@/content/projects";

const project = getProject("clutchd-2");
const next = nextProject(project.slug);

export const metadata: Metadata = {
  title: "ClutchD 2.0 — web, iOS and Android from one backend",
  description:
    "One account serving four roles across a web admin and two native apps, on FastAPI, PostGIS and Expo. How ClutchD 2.0 is put together.",
  alternates: { canonical: "/work/clutchd-2" },
};

const stack: Array<[string, string]> = [
  ["API", "FastAPI · async SQLAlchemy 2"],
  ["Database", "PostgreSQL 16 · PostGIS 3.4"],
  ["Cache and limits", "Redis 7"],
  ["Web", "Next.js 16 App Router · React 19 · Tailwind 4"],
  ["Mobile", "Expo SDK 58 · React Native, iOS and Android"],
  ["Shared", "contracts · domain · mobile-core"],
  ["Infra", "Docker Compose · Caddy · systemd"],
  ["Gates", "pytest · ruff · tsc · next build · secret-scan"],
];

export default function ClutchdPage() {
  return (
    <main id="main">
      <article
        className="wrap"
        style={{ paddingBlock: "clamp(40px, 6vw, 72px)" }}
      >
        <p className="label">
          Case study · Lead {project.lead} · {project.year}
        </p>
        <h1 className="h1" style={{ marginTop: 12 }}>
          {project.name}
        </h1>
        <p className="lede" style={{ marginTop: 18 }}>
          {project.summary}
        </p>

        <div style={{ marginTop: 36, maxWidth: 720 }}>
          <SpecSheet project={project} showName={false} />
        </div>

        <div style={{ maxWidth: 720 }}>
          <CaseBlock label="The situation">
            <p>
              Coimbatore runs on vehicle service. A customer books a repair, a
              mechanic accepts it, a garage schedules it, and a fleet owner
              wants all of it in one place — and in most software those are
              four products with four logins. ClutchD 2.0 asks the opposite
              question: what if one account could be all four at once, on the
              web and on a phone, in English or Tamil, with every rupee stored
              the same way?
            </p>
          </CaseBlock>

          <CaseBlock label="The hard part">
            <p>
              One identity, four roles, and permission that changes with the
              role rather than the user. The API has to answer "what can this
              person see right now" for a customer browsing a garage, for the
              same person accepting a job as a mechanic, and for the same
              person closing the books as an owner.
            </p>
            <p>
              We modelled it as role-scoped access on one account, stored money
              as integer paise so no floating point ever touches an invoice,
              and resolved every user-facing string through one i18n layer
              shared by the web admin and both apps. The contracts package is
              why it holds: wire formats are defined once and imported
              everywhere.
            </p>
          </CaseBlock>

          <CaseBlock label="What we built">
            <p>
              A monorepo with four deployables and three shared packages.{" "}
              <code>apps/api</code> is FastAPI on async SQLAlchemy 2 over
              PostgreSQL with PostGIS for service areas, and Redis for rate
              limits and cache. <code>apps/web</code> is a Next.js 16 admin
              console — App Router, React 19, Tailwind 4.
            </p>
            <p>
              <code>apps/mobile-customer</code> and{" "}
              <code>apps/mobile-provider</code> are separate Expo SDK 58 apps,
              not one app with a mode switch, sharing{" "}
              <code>mobile-core</code>: API client, secure session, i18n, theme
              and UI primitives. <code>packages/domain</code> holds the
              canonical taxonomy as JSON with pure TypeScript helpers;{" "}
              <code>packages/contracts</code> holds the wire types.
            </p>
            <p>
              <code>infra</code> has Compose, Dockerfiles, Caddy and systemd
              units. <code>scripts</code> runs a secret scan. <code>docs</code>{" "}
              holds the V1 audit, a reuse matrix and a migration log. The gates
              are <code>make test</code>, <code>lint</code>,{" "}
              <code>typecheck</code>, <code>build</code> and{" "}
              <code>secret-scan</code>.
            </p>
          </CaseBlock>

          <CaseBlock label="A decision we'd defend">
            <p>
              Two apps instead of one shell. The obvious move is a single
              binary that hides the mechanic interface behind a role flag. We
              shipped two because a customer and a provider have different
              jobs, different failure modes and different update cadences — the
              provider needs job queues and tolerance for a bad connection, the
              customer needs booking and status.
            </p>
            <p>
              One app would have carried both payloads and both risks in every
              release. The split costs us a shared package and saves us a
              thousand conditional branches.
            </p>
          </CaseBlock>

          <CaseBlock label="What it doesn't do">
            <p>
              It is not a payments business yet: invoices and settlement
              records exist, money movement does not. There is no fleet
              analytics dashboard. The Tamil copy is a solid first pass that a
              native speaker should review before launch. And it is our own
              product, not a client commission — worth saying plainly.
            </p>
          </CaseBlock>

          <section style={{ marginTop: 48 }}>
            <h2 className="label">Stack</h2>
            <table className="table" style={{ marginTop: 12 }}>
              <tbody>
                {stack.map(([key, value]) => (
                  <tr key={key}>
                    <th scope="row">{key}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section style={{ marginTop: 48 }}>
            <h2 className="label">Links</h2>
            <div className="cta-row" style={{ marginTop: 12 }}>
              {project.links.map((link) => (
                <a
                  className="btn btn-secondary"
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          </section>
        </div>

        <nav
          aria-label="Next case study"
          style={{
            marginTop: 64,
            paddingTop: 24,
            borderTop: "1px solid var(--color-line)",
          }}
        >
          <p className="label">Next case</p>
          <Link
            className="h2 link"
            href={`/work/${next.slug}`}
            style={{ display: "inline-block", marginTop: 8 }}
          >
            {next.name} →
          </Link>
        </nav>
      </article>
    </main>
  );
}

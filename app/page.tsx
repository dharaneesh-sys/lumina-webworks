import Link from "next/link";
import { SectionHeader } from "@/components/section-header";
import { SpecSheet } from "@/components/spec-sheet";
import { facts, projects } from "@/content/projects";

const steps = [
  { name: "Call", detail: "20 minutes, no deck." },
  { name: "Scope", detail: "Written, fixed price, five days." },
  { name: "Build", detail: "Weekly demo, one channel." },
  { name: "Launch", detail: "Deploy, handover, 30-day fixes." },
];

const offers = [
  {
    name: "Launch site",
    body: "A five to eight page site designed from scratch, deployed and handed over.",
    price: "From ₹45,000 · 3–4 weeks",
  },
  {
    name: "Product build",
    body: "A web app and a native app on one backend.",
    price: "From ₹3,50,000 · 8–12 weeks",
  },
];

export default function HomePage() {
  return (
    <main id="main">
      <section className="dark">
        <div
          className="wrap"
          style={{ paddingBlock: "clamp(36px, 5vw, 88px) clamp(44px, 6vw, 96px)" }}
        >
          <p className="kicker">Independent studio — websites and native apps</p>

          <h1 className="display">
            We build the website
            <br className="sm-break" /> and the app.
            <span className="display-alt">One team, both.</span>
          </h1>

          <p className="lede" style={{ marginTop: 30 }}>
            Two people, one team. We design, build, deploy and maintain websites
            and native apps — so there is no gap between the site and the app
            where the API was supposed to be.
          </p>

          <div className="cta-row" style={{ marginTop: 30 }}>
            <Link className="btn btn-primary" href="/start">
              Start a project
            </Link>
            <Link className="btn btn-secondary" href="/work">
              See the work
            </Link>
          </div>

          <p className="meta" style={{ marginTop: 28 }}>
            Websites from ₹45,000 · Product builds from ₹3,50,000 · Replies in
            one business day
          </p>
        </div>
      </section>

      <section className="wrap section">
        <div className="split">
          <SectionHeader index="01" title="Two vendors, one seam" />
          <p className="lede" style={{ color: "var(--color-ink)" }}>
            You need a site that explains the company and an app your customers
            will actually open. Split that between two vendors and you get two
            timelines, two invoices, and an integration nobody owns. We do both,
            so the seam is our problem, not yours.
          </p>
        </div>
      </section>

      <section className="wrap section">
        <div className="split">
          <SectionHeader index="02" title="Two ways to work with us" />
          <div
            style={{
              display: "grid",
              gap: 36,
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            }}
          >
            {offers.map((offer) => (
              <div key={offer.name} style={{ borderTop: "1px solid var(--color-rule)", paddingTop: 12 }}>
                <h3 className="h2">{offer.name}</h3>
                <p style={{ marginTop: 8, color: "var(--color-ink-2)" }}>
                  {offer.body}
                </p>
                <p className="meta" style={{ marginTop: 12 }}>
                  {offer.price}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section">
        <SectionHeader index="03" title="Three builds, in detail" />
        <div className="spec-grid">
          {projects.map((project) => (
            <SpecSheet key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="wrap section">
        <SectionHeader index="04" title="Four steps, no surprises" />
        <div className="steps">
          {steps.map((step, index) => (
            <div className="step" key={step.name}>
              <span className="step-name">
                {String(index + 1).padStart(2, "0")}
              </span>
              <strong>{step.name}</strong>
              <span style={{ color: "var(--color-ink-2)", fontSize: "0.9375rem" }}>
                {step.detail}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="strip">
        <div className="wrap">
          <div className="facts">
            {facts.map((fact) => (
              <span className="fact" key={fact}>
                {fact}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section" style={{ paddingBottom: "clamp(56px, 7vw, 104px)" }}>
        <p className="kicker">Start here</p>
        <h2 className="display" style={{ marginTop: 14 }}>
          Tell us what you&apos;re building.
        </h2>
        <p className="lede" style={{ marginTop: 22 }}>
          One call, then a written scope within five days. One of us answers
          every message.
        </p>
        <div className="cta-row" style={{ marginTop: 28 }}>
          <Link className="btn btn-primary" href="/start">
            Start a project
          </Link>
          <a className="btn btn-secondary" href="mailto:hello@luminawebworks.com">
            hello@luminawebworks.com
          </a>
        </div>
      </section>
    </main>
  );
}

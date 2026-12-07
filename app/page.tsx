import Link from "next/link";
import { Reveal } from "@/components/reveal";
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
    body: "A five to eight page site designed from scratch, deployed and handed over. From ₹45,000, three to four weeks.",
  },
  {
    name: "Product build",
    body: "A web app and a native app on one backend. From ₹3,50,000, eight to twelve weeks.",
  },
];

export default function HomePage() {
  return (
    <main id="main">
      <section
        className="wrap"
        style={{ paddingBlock: "clamp(48px, 8vw, 104px)" }}
      >
        <h1 className="display hero-in">
          We build the website and the app.
          <span className="display-dim block">One team, both.</span>
        </h1>

        <p className="lede hero-in-2" style={{ marginTop: 28 }}>
          Two people, one team. We design, build, deploy and maintain websites
          and native apps — so there is no gap between the site and the app
          where the API was supposed to be.
        </p>

        <div className="cta-row hero-in-3" style={{ marginTop: 32 }}>
          <Link className="btn btn-primary" href="/start">
            Start a project
          </Link>
          <Link className="btn btn-secondary" href="/work">
            See the work
          </Link>
        </div>

        <p className="meta hero-in-3" style={{ marginTop: 24 }}>
          Websites from ₹45,000 · Product builds from ₹3,50,000 · Replies in one
          business day
        </p>
      </section>

      <section className="wrap section">
        <div className="split">
          <SectionHeader index="01" title="Two vendors, one seam" />
          <Reveal>
            <p className="lede" style={{ color: "var(--color-ink)" }}>
              You need a site that explains the company and an app your
              customers will actually open. Split that between two vendors and
              you get two timelines, two invoices, and an integration nobody
              owns. We do both, so the seam is our problem, not yours.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="wrap section">
        <div className="split">
          <SectionHeader index="02" title="Two ways to work with us" />
          <div
            style={{
              display: "grid",
              gap: 32,
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            }}
          >
            {offers.map((offer) => (
              <Reveal key={offer.name}>
                <h3 className="h2">{offer.name}</h3>
                <p style={{ marginTop: 12, color: "var(--color-ink-2)" }}>
                  {offer.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section">
        <SectionHeader index="03" title="Three builds, in detail" />
        <div className="spec-grid">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 60}>
              <SpecSheet project={project} />
            </Reveal>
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
              <strong style={{ fontWeight: 500 }}>{step.name}</strong>
              <span style={{ color: "var(--color-ink-2)", fontSize: "0.9375rem" }}>
                {step.detail}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 64 }}>
        <div className="facts">
          {facts.map((fact) => (
            <span className="fact" key={fact}>
              {fact}
            </span>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <h2 className="h1" style={{ maxWidth: "18ch" }}>
          Tell us what you&apos;re building.
        </h2>
        <p className="lede" style={{ marginTop: 16 }}>
          One call, then a written scope within five days. One of us answers
          every message.
        </p>
        <div className="cta-row" style={{ marginTop: 28 }}>
          <Link className="btn btn-primary" href="/start">
            Start a project
          </Link>
          <a
            className="btn btn-secondary"
            href="mailto:hello@luminawebworks.com"
          >
            hello@luminawebworks.com
          </a>
        </div>
      </section>
    </main>
  );
}

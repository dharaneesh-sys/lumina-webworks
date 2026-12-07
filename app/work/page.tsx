import type { Metadata } from "next";
import { SpecSheet } from "@/components/spec-sheet";
import { experiments, projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work — Lumina Webworks",
  description:
    "Three builds in detail: a four-app vehicle platform, a carbon grading engine with 50 tests, and a mail security analyser. Real code, real links.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <main id="main">
      <section
        className="wrap"
        style={{ paddingBlock: "clamp(40px, 6vw, 72px)" }}
      >
        <p className="label">Work</p>
        <h1 className="h1" style={{ marginTop: 12, maxWidth: "22ch" }}>
          Three builds, chosen because each proves something different.
        </h1>
        <p className="lede" style={{ marginTop: 20 }}>
          Breadth, rigour and trust. All three were built in-house, and the
          code is public. That is the honest version, and it is also the useful
          one: you can read how we think before you email.
        </p>
      </section>

      <section className="wrap" style={{ paddingBottom: 64 }}>
        <div style={{ display: "grid", gap: 40, maxWidth: 760 }}>
          {projects.map((project) => (
            <div key={project.slug}>
              <SpecSheet project={project} />
              <p
                className="mono"
                style={{ marginTop: 10, color: "var(--color-ink-2)" }}
              >
                {project.result}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <p className="label">Experiments</p>
        <h2 className="h2" style={{ marginTop: 10 }}>
          Smaller things we built to answer a question.
        </h2>

        <div className="exp" style={{ marginTop: 28 }}>
          {experiments.map((experiment) => (
            <div className="exp-row" key={experiment.name}>
              <a
                className="exp-name link"
                href={experiment.href}
                target="_blank"
                rel="noreferrer noopener"
              >
                {experiment.name} ↗
              </a>
              <p style={{ margin: 0, color: "var(--color-ink-2)" }}>
                {experiment.line}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

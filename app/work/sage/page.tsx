import type { Metadata } from "next";
import Link from "next/link";
import { CaseBlock } from "@/components/case-block";
import { SpecSheet } from "@/components/spec-sheet";
import { getProject, nextProject } from "@/content/projects";

const project = getProject("sage");
const next = nextProject(project.slug);

export const metadata: Metadata = {
  title: "SAGE — industrial carbon grading engine",
  description:
    "SAGE grades a plant A–F against 25 sector peers and optimises a plan to budget, with every emission factor cited and 50 contract tests behind it.",
  alternates: { canonical: "/work/sage" },
};

const stack: Array<[string, string]> = [
  ["Framework", "Next.js 15 App Router (Turbopack)"],
  ["UI", "React 19 · Tailwind 4 · TypeScript 5"],
  ["Engine", "Deterministic five-term model, cited factors"],
  ["Tests", "50 contract tests · Vitest"],
  ["Export", "PDF via jsPDF"],
  ["Data", "15 demo plants · 14 sectors · 25 peer bands"],
  ["Licence", "MIT"],
];

export default function SagePage() {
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
              A textile plant in Tiruppur wants to know whether it is a bad
              plant or a normal one, and what to fix first. Carbon accounting
              usually answers with a single number and no provenance — one
              figure, one factor, no way to check the arithmetic.
            </p>
            <p>
              SAGE answers with a grade against peers, a ranked action plan
              against a budget, and a citation behind every factor it used.
            </p>
          </CaseBlock>

          <CaseBlock label="The hard part">
            <p>
              Making the arithmetic interrogable. Every emission factor is a
              named, cited constant — CEA's 0.7117 tCO₂/MWh for grid
              electricity, IPCC's 2.68 kgCO₂/L for diesel, plus the TERI and
              landfill terms — applied per source and traced to the plan line
              that consumed it.
            </p>
            <p>
              The optimizer is a greedy knapsack under a ₹10M cap that can be
              asked for the cheapest, biggest or fastest wins, and it refuses
              recommendations the plant cannot physically execute. Fifty
              contract tests hold the engine: same plant, same inputs, same
              grade, every run. A grade that changes between two page loads is
              not a grade.
            </p>
          </CaseBlock>

          <CaseBlock label="What we built">
            <p>
              Next.js 15 App Router with React 19, Tailwind 4 and TypeScript 5.
              Fifteen demo plants across fourteen sectors — textiles, steel,
              cement, aluminium, copper, glass, paper, ceramics, e-waste,
              battery — each with a full inventory.
            </p>
            <p>
              Five screens: dashboard, scorecard, optimizer, simulator, plan.
              The simulator exposes four levers (renewable procurement, waste,
              logistics, materials) behind a 600ms debounce, so the number
              settles before you read it. Plants can be registered through{" "}
              <code>POST /api/plants</code> and merged into a local registry,
              deduped by name and validated. Plans export to PDF. Vitest runs
              the contract suite, and the repository is MIT.
            </p>
          </CaseBlock>

          <CaseBlock label="A decision we'd defend">
            <p>
              No model in the loop. Wrapping an LLM around the numbers and
              calling it an advisor would have been a weekend's work and a
              worse product. We kept the engine deterministic and put the
              intelligence into ranking and constraint-checking instead,
              because a plant manager signing a capital plan needs to reproduce
              the arithmetic, not trust a paragraph.
            </p>
            <p>A grade has to survive an auditor who asks where the number came from.</p>
          </CaseBlock>

          <CaseBlock label="What it doesn't do">
            <p>
              The demo inventory is real-shaped, not audited client data, and
              the peer set is 25 sector bands rather than a live benchmark
              service. Scope 1 and 2 are modelled; scope 3 supply-chain
              emissions are not. It grades and plans — it does not verify what
              a plant reports.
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
            <p className="form-note" style={{ marginTop: 12 }}>
              A live demo is deployed separately and will be linked here when
              it is up.
            </p>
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

import type { Metadata } from "next";
import Link from "next/link";
import { CaseBlock } from "@/components/case-block";
import { SpecSheet } from "@/components/spec-sheet";
import { getProject, nextProject } from "@/content/projects";

const project = getProject("securemailscope");
const next = nextProject(project.slug);

export const metadata: Metadata = {
  title: "SecureMailScope — mail transport security analysis",
  description:
    "Analysis of SMTP, IMAP and POP3 traffic over authorised captures, reported as evidence rather than opinion.",
  alternates: { canonical: "/work/securemailscope" },
};

const stack: Array<[string, string]> = [
  ["Input", "Authorised PCAP captures"],
  ["Protocols", "SMTP · IMAP · POP3 · TLS"],
  ["Language", "Python"],
  ["Output", "Findings report"],
  ["Scope", "Analysis only — no exploitation"],
  ["Authorship", "Co-authored with Devanand"],
];

export default function SecureMailScopePage() {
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
              Most organisations believe their mail is encrypted because a
              padlock appears in a client. Transport security is decided
              somewhere else: which protocols a server still offers, which
              ciphers it accepts, whether a STARTTLS upgrade can be stripped in
              the middle.
            </p>
            <p>
              SecureMailScope reads authorised captures and reports what the
              transport actually did, which is a different question from what
              the client claims.
            </p>
          </CaseBlock>

          <CaseBlock label="The hard part">
            <p>
              Reconstructing the negotiation, not just the traffic. A session
              that starts in clear text and never upgrades is the finding that
              matters, and it is invisible if you only check whether a
              certificate was presented.
            </p>
            <p>
              The analyser reads SMTP, IMAP and POP3 sessions out of a capture
              and reports each finding against the evidence that produced it.
              The discipline sits in the reporting as much as the parsing:
              state what was observed, and refuse to state what was not.
            </p>
          </CaseBlock>

          <CaseBlock label="What we built">
            <p>
              A Python analyser that takes authorised packet captures,
              reconstructs per-protocol sessions, and produces a findings
              report where each line points back to the session and the
              negotiation step it came from — so a reader can check it without
              re-running the tool.
            </p>
          </CaseBlock>

          <CaseBlock label="A decision we'd defend">
            <p>
              Evidence first, not a red-amber-green score. A score is easy to
              argue with and easy to ignore; a captured handshake that never
              upgraded is neither. We would rather hand over three defensible
              findings than a dashboard nobody trusts.
            </p>
          </CaseBlock>

          <CaseBlock label="What it doesn't do">
            <p>
              It analyses captures you already have. It is not a live scanner,
              it does not test credentials, and it does not attempt
              exploitation. Co-authored with Devanand.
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

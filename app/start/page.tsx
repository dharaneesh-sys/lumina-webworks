import type { Metadata } from "next";
import { StartForm } from "@/components/start-form";

export const metadata: Metadata = {
  title: "Start a project — Lumina Webworks",
  description:
    "How a project begins: a 20-minute call, a written scope within five days, 40% to start. Tell us what you're building.",
  alternates: { canonical: "/start" },
};

const steps = [
  { when: "Day 0", what: "You send the form." },
  { when: "Day 1", what: "A 20-minute call. No deck, no pitch." },
  { when: "Day 5", what: "A written scope with a fixed price. 40% to start." },
  { when: "Week 1", what: "Kickoff, and the first screen set by Friday." },
];

export default function StartPage() {
  return (
    <main id="main">
      <section
        className="wrap"
        style={{ paddingBlock: "clamp(40px, 6vw, 72px)" }}
      >
        <p className="label">Start</p>
        <h1 className="h1" style={{ marginTop: 12 }}>
          Start a project
        </h1>
        <p className="lede" style={{ marginTop: 20 }}>
          Tell us what you are building. One of us reads every message and
          replies within one business day.
        </p>
      </section>

      <section className="wrap" style={{ paddingBottom: 48 }}>
        <h2 className="label">What happens next</h2>
        <div className="steps" style={{ marginTop: 16 }}>
          {steps.map((step) => (
            <div className="step" key={step.when}>
              <span className="step-name">{step.when}</span>
              <span>{step.what}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 48 }}>
        <div className="split">
          <h2 className="label">What we need from you</h2>
          <ul style={{ display: "grid", gap: 10, margin: 0, paddingLeft: 18 }}>
            <li>One decision-maker.</li>
            <li>A logo and content, or a budget for copywriting.</li>
            <li>Access to whatever exists today.</li>
            <li>The date you actually need it live.</li>
          </ul>
        </div>
      </section>

      <section className="wrap section">
        <div style={{ maxWidth: 720 }}>
          <StartForm />
          <p className="form-note" style={{ marginTop: 24 }}>
            Prefer email?{" "}
            <a className="link" href="mailto:hello@luminawebworks.com">
              hello@luminawebworks.com
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}

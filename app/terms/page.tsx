import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms — Lumina Webworks",
  description:
    "How to read the content, pricing and work shown on the Lumina Webworks site.",
  alternates: { canonical: "/terms" },
};

const sections = [
  {
    heading: "The content",
    body: "Case studies describe work we did and the decisions we made. Stack details and test counts are accurate at the date shown on each case study. If something has changed since, we will correct it — tell us.",
  },
  {
    heading: "Pricing",
    body: "The figures on /services are floors, not quotes. A quote is only binding when it is written in a statement of work and signed by both sides. GST applies where applicable.",
  },
  {
    heading: "Our work",
    body: "The site, its copy and its design belong to Lumina Webworks. Client work shown here remains the client's property; it appears with permission under the portfolio clause of their agreement.",
  },
  {
    heading: "Third-party links",
    body: "We link to GitHub and to live demos. We do not control those sites and are not responsible for them.",
  },
  {
    heading: "Liability",
    body: "This site is provided as it is. We are not liable for decisions taken on the basis of its content.",
  },
  {
    heading: "Governing law",
    body: "Indian law. Disputes are subject to the courts of the city where Lumina Webworks operates.",
  },
];

export default function TermsPage() {
  return (
    <main id="main">
      <article
        className="wrap"
        style={{ paddingBlock: "clamp(40px, 6vw, 72px)", maxWidth: 820 }}
      >
        <p className="label">Terms</p>
        <h1 className="h1" style={{ marginTop: 12 }}>
          Terms
        </h1>
        <p className="lede" style={{ marginTop: 18 }}>
          The rules for reading this site. Nothing here replaces a signed
          statement of work.
        </p>

        <div className="prose" style={{ marginTop: 40 }}>
          {sections.map((section) => (
            <section key={section.heading} style={{ marginTop: 28 }}>
              <h2 className="label">{section.heading}</h2>
              <p style={{ marginTop: 8 }}>{section.body}</p>
            </section>
          ))}
        </div>

        <p className="meta" style={{ marginTop: 40 }}>
          Last updated: 7 December 2026
        </p>
      </article>
    </main>
  );
}

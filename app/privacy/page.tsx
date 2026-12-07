import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy — Lumina Webworks",
  description:
    "What the Lumina Webworks site collects, why, how long it is kept, and how to have it deleted.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  {
    heading: "What we collect",
    body: "When you use the form on /start, we store the name, email, company, project type, budget, timeline and message you type, plus a hashed version of your IP address and your browser's user agent. We do not store the raw IP.",
  },
  {
    heading: "Why",
    body: "To reply to you and to keep spam out of the inbox. Nothing else.",
  },
  {
    heading: "How long",
    body: "Twelve months, then deleted.",
  },
  {
    heading: "Who sees it",
    body: "The two of us, and the mail provider that delivers the notification. We do not sell, rent or share it with anyone else, and we do not add you to a mailing list.",
  },
  {
    heading: "Cookies",
    body: "None. There is no tracking script and no advertising pixel on this site, which is why you have not been asked to consent to anything.",
  },
  {
    heading: "Your rights",
    body: "Ask us to show, correct or delete what we hold about you: hello@luminawebworks.com. We will respond within seven days.",
  },
  {
    heading: "Hosting",
    body: "This site runs on a server we manage. Access logs are kept for 14 days for security.",
  },
];

export default function PrivacyPage() {
  return (
    <main id="main">
      <article
        className="wrap"
        style={{ paddingBlock: "clamp(40px, 6vw, 72px)", maxWidth: 820 }}
      >
        <p className="label">Privacy</p>
        <h1 className="h1" style={{ marginTop: 12 }}>
          Privacy
        </h1>
        <p className="lede" style={{ marginTop: 18 }}>
          Short version: we store what you type into the form so we can reply,
          we do not track you, and you can ask us to delete it.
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

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Got it — Lumina Webworks",
  description: "Your message reached a real inbox. We reply within one business day.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <main id="main">
      <section
        className="wrap"
        style={{ paddingBlock: "clamp(56px, 10vw, 120px)" }}
      >
        <p className="label">Sent</p>
        <h1 className="display" style={{ marginTop: 16 }}>
          Got it.
        </h1>
        <p className="lede" style={{ marginTop: 24 }}>
          One of us will reply within one business day. If you would rather not
          wait, reply to the confirmation email — it reaches us directly.
        </p>
        <div className="cta-row" style={{ marginTop: 32 }}>
          <Link className="btn btn-secondary" href="/work">
            Read the work while you wait
          </Link>
          <a className="btn btn-secondary" href="mailto:hello@luminawebworks.com">
            hello@luminawebworks.com
          </a>
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Faq, FaqItem } from "@/components/faq";
import { PriceCard } from "@/components/price-card";

export const metadata: Metadata = {
  title: "Services and pricing — Lumina Webworks",
  description:
    "Websites from ₹45,000, storefronts from ₹1,25,000, web and mobile product builds from ₹3,50,000. Fixed quotes, written terms, no lock-in.",
  alternates: { canonical: "/services" },
};

const packages = [
  {
    name: "Launch site",
    price: "From ₹45,000",
    timeline: "3–4 weeks",
    audience: "For a company that needs to exist properly online this month.",
    items: [
      "5–8 pages",
      "Custom design, no template",
      "Responsive to 375px",
      "Technical SEO: metadata, sitemap, schema",
      "Analytics",
      "Contact form with spam protection",
      "Deploy and handover",
      "30-day fix window",
    ],
  },
  {
    name: "Storefront",
    price: "From ₹1,25,000",
    timeline: "5–7 weeks",
    audience: "For a brand already selling, that needs a store it owns.",
    items: [
      "Catalogue to ~100 SKUs",
      "UPI and cards via Razorpay",
      "Orders and fulfilment states",
      "GST invoices",
      "Shipping integration",
      "Admin panel",
      "Analytics",
      "30-day fix window",
    ],
  },
  {
    name: "Product build",
    price: "From ₹3,50,000",
    timeline: "8–12 weeks",
    audience: "For a team that needs software, not a brochure.",
    items: [
      "Web app and native app (iOS + Android) on one backend",
      "Auth and roles",
      "API and database design",
      "Staging environment",
      "Deploy",
      "30-day fix window",
    ],
  },
];

const terms = [
  "40% to start, 30% at design sign-off, 30% before launch.",
  "A revision round is one consolidated written pass, not an open channel.",
  "Changes outside scope are ₹1,500/hour, quoted before anyone starts.",
  "You own the code and the repository on final payment — until then, a licence to use it.",
];

export default function ServicesPage() {
  return (
    <main id="main">
      <section
        className="wrap"
        style={{ paddingBlock: "clamp(40px, 6vw, 72px)" }}
      >
        <p className="label">Services</p>
        <h1 className="h1" style={{ marginTop: 12 }}>
          Services and pricing
        </h1>
        <p className="lede" style={{ marginTop: 20 }}>
          Two tracks and a care plan. Every figure below is a floor, not an
          estimate, and every quote is fixed in writing before work starts. If
          your budget sits under the floor, we will say so on the first call
          instead of quoting something we cannot deliver.
        </p>
      </section>

      <section className="wrap" style={{ paddingBottom: 48 }}>
        <div className="spec-grid">
          {packages.map((item) => (
            <PriceCard key={item.name} {...item} />
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 48 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 24,
            alignItems: "baseline",
            justifyContent: "space-between",
            borderTop: "1px solid var(--color-line)",
            paddingTop: 24,
          }}
        >
          <div style={{ maxWidth: "48ch" }}>
            <h2 className="h2">Care plan — ₹6,000/month</h2>
            <p style={{ marginTop: 10, color: "var(--color-ink-2)" }}>
              For anyone who does not want to think about servers again.
              Hosting, nightly backups with tested restore, dependency and
              security updates, four hours of changes a month,
              one-business-day response. Cancel any month.
            </p>
          </div>
          <Link className="btn btn-secondary" href="/start">
            Ask about it
          </Link>
        </div>
      </section>

      <section className="wrap section">
        <div
          style={{
            display: "grid",
            gap: 32,
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          }}
        >
          <div>
            <h2 className="label">Always included</h2>
            <ul style={{ display: "grid", gap: 8, marginTop: 12, paddingLeft: 18 }}>
              <li>A fixed written quote</li>
              <li>A weekly demo</li>
              <li>Mobile down to 375px</li>
              <li>A staging URL you can share</li>
              <li>Deployment and handover</li>
              <li>The 30-day fix window</li>
            </ul>
          </div>
          <div>
            <h2 className="label">Never included</h2>
            <ul style={{ display: "grid", gap: 8, marginTop: 12, paddingLeft: 18, color: "var(--color-ink-2)" }}>
              <li>Content writing</li>
              <li>Domain, hosting and third-party fees</li>
              <li>GST</li>
              <li>New features after launch</li>
            </ul>
          </div>
          <div>
            <h2 className="label">Terms, in plain language</h2>
            <ul style={{ display: "grid", gap: 8, marginTop: 12, paddingLeft: 18, color: "var(--color-ink-2)" }}>
              {terms.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="h1" style={{ maxWidth: "20ch" }}>
          Questions we actually get asked
        </h2>

        <div style={{ marginTop: 32, maxWidth: 820 }}>
          <Faq>
            <FaqItem question="How much does a website cost?">
              <p>
                ₹45,000 is the floor for a custom five-page site. It moves up
                with page count, custom animation, a CMS, third-party
                integrations, or copywriting. It does not move down, because
                the floor is a real build, not a template.
              </p>
            </FaqItem>
            <FaqItem question="How long does it take?">
              <p>
                3–4 weeks for a launch site, 5–7 for a storefront, 8–12 for a
                product build. The clock starts when the advance clears and we
                have your content — not when the contract is signed.
              </p>
            </FaqItem>
            <FaqItem question="Do I own the code?">
              <p>
                Yes. Full source and IP transfer on final payment, including
                the repository and any infrastructure configuration. Before
                that you hold a licence to review and use it in staging.
              </p>
            </FaqItem>
            <FaqItem question="What happens after launch?">
              <p>
                Thirty days of fixes are included. After that, either the care
                plan or change orders at ₹1,500/hour. Nothing auto-renews.
              </p>
            </FaqItem>
            <FaqItem question="Can you work with our existing site or codebase?">
              <p>
                Yes, after a paid audit — ₹15,000, and it is credited against
                the build if you go ahead. We do not quote on someone else's
                code we have not read.
              </p>
            </FaqItem>
            <FaqItem question="Shouldn't we just use a template or no-code?">
              <p>
                Sometimes you should. If you need a five-page brochure and
                nothing custom, a template is cheaper and faster, and we will
                tell you that on the call. If you need an account system, an
                app, or a design nobody else has, a template is the expensive
                choice.
              </p>
            </FaqItem>
          </Faq>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="h1" style={{ maxWidth: "18ch" }}>
          Tell us what you&apos;re building.
        </h2>
        <div className="cta-row" style={{ marginTop: 24 }}>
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

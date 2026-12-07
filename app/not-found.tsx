import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main">
      <section
        className="wrap"
        style={{ paddingBlock: "clamp(64px, 12vw, 140px)" }}
      >
        <p className="label">404</p>
        <h1 className="h1" style={{ marginTop: 12 }}>
          This page doesn&apos;t exist.
        </h1>
        <p className="lede" style={{ marginTop: 18 }}>
          The work does.
        </p>
        <div className="cta-row" style={{ marginTop: 28 }}>
          <Link className="btn btn-primary" href="/work">
            See the work
          </Link>
          <Link className="btn btn-secondary" href="/">
            Home
          </Link>
        </div>
      </section>
    </main>
  );
}

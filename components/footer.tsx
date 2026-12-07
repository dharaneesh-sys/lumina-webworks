import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <p className="wordmark">
              <span>lumina</span>
              <span className="wordmark-sub">
                webworks
                <span className="wordmark-dot" aria-hidden="true">
                  .
                </span>
              </span>
            </p>
            <p className="mono" style={{ color: "var(--color-ink-2)" }}>
              Design, build and run websites and apps.
            </p>
            <p className="meta" style={{ marginTop: 12 }}>
              Served from a server we run.
            </p>
          </div>

          <nav className="foot-nav" aria-label="Footer">
            <Link href="/work">Work</Link>
            <Link href="/services">Services</Link>
            <Link href="/studio">Studio</Link>
            <Link href="/start">Start a project</Link>
          </nav>

          <div>
            <p className="label">Contact</p>
            <p>
              <a className="link" href="mailto:hello@luminawebworks.com">
                hello@luminawebworks.com
              </a>
            </p>
            <p className="meta" style={{ marginTop: 8 }}>
              Replies within one business day.
            </p>
          </div>
        </div>

        <div className="foot-bottom">
          <p className="meta">© 2026 Lumina Webworks</p>
          <p className="meta">
            <Link className="link" href="/privacy">
              Privacy
            </Link>
            <span className="fact-sep" aria-hidden="true">
              ·
            </span>
            <Link className="link" href="/terms">
              Terms
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

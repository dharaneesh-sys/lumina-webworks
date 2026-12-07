"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/studio", label: "Studio" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Nav() {
  const pathname = usePathname();

  return (
    <header className="site-head">
      <div className="wrap head-inner">
        <Link href="/" className="wordmark" aria-label="Lumina Webworks, home">
          <span>lumina</span>
          <span className="wordmark-sub">
            webworks
            <span className="wordmark-dot" aria-hidden="true">
              .
            </span>
          </span>
        </Link>

        <nav className="nav" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={
                isActive(pathname, link.href) ? "page" : undefined
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link href="/start" className="btn btn-primary head-cta">
          Start a project
        </Link>
      </div>
    </header>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const icon = (d: ReactNode) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);

const TABS: { href: string; label: string; icon: ReactNode }[] = [
  { href: "/", label: "Mavzular", icon: icon(<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01" />) },
  { href: "/bilim", label: "Bilim", icon: icon(<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 21V5M9 8h6" />) },
  {
    href: "/test",
    label: "Test",
    icon: icon(
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M8.5 12.5l2.5 2.5 4.5-5" />
      </>,
    ),
  },
  {
    href: "/malumot",
    label: "Ma'lumot",
    icon: icon(
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v6M12 7.5h.01" />
      </>,
    ),
  },
];

export default function TabBar() {
  const raw = (usePathname() || "/").replace(/\/$/, "") || "/";
  const path = raw.startsWith("/dars") || raw.startsWith("/mavzu") ? "/" : raw;
  return (
    <nav className="tabs" aria-label="Bo'limlar">
      <div className="col">
        {TABS.map((t) => (
          <Link key={t.href} href={t.href} aria-current={path === t.href ? "page" : undefined}>
            <span className="ic">{t.icon}</span>
            {t.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

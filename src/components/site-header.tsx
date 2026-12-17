"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Category } from "@/lib/types";

const INFO = [
  ["About", "/about"],
  ["Contact", "/contact"],
  ["Shipping", "/shipping"],
  ["FAQ", "/faq"],
  ["Privacy", "/privacy"],
  ["Terms", "/terms"],
] as const;

export function SiteHeader({ categories }: { categories: Category[] }) {
  const pathname = usePathname();
  const overlay = pathname === "/";
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [section, setSection] = useState<"root" | "categories" | "info">("root");

  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  function close() {
    setOpen(false);
    setSection("root");
  }

  return (
    <header className={`site-header${overlay ? " is-overlay" : ""}${solid || open ? " is-solid" : ""}`}>
      <button
        className="nav-toggle"
        type="button"
        aria-label="Open navigation menu"
        onClick={() => setOpen(true)}
      >
        <svg width="22" height="14" viewBox="0 0 22 14" fill="none" aria-hidden="true">
          <path d="M0 1h22M0 7h22M0 13h22" stroke="currentColor" />
        </svg>
      </button>
      <Link href="/" className="wordmark">
        AHATI
      </Link>
      <nav className="primary-nav" aria-label="Primary">
        <div className="menu-item">
          <span>Categories</span>
          <div className="dropdown">
            {categories.map((category) => (
              <Link key={category.id} href={`/categories/${category.slug}`}>
                {category.name}
              </Link>
            ))}
          </div>
        </div>
        <Link href="/artists">Artists</Link>
        <Link href="/custom">Custom Art</Link>
        <div className="menu-item">
          <span>Info</span>
          <div className="dropdown">
            {INFO.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
      <Link href="/contact" className="kicker">
        Enquire
      </Link>
      {open ? (
        <div className="menu-drawer">
          <div className="menu-drawer-panel">
            <div className="mb-6 flex items-center justify-between">
              {section === "root" ? (
                <span className="wordmark" style={{ justifySelf: "start" }}>
                  AHATI
                </span>
              ) : (
                <button className="kicker" type="button" onClick={() => setSection("root")}>
                  Back
                </button>
              )}
              <button className="kicker" type="button" onClick={close} aria-label="Close menu">
                Close
              </button>
            </div>
            {section === "root" ? (
              <div>
                <button className="menu-row" type="button" onClick={() => setSection("categories")}>
                  Categories <span aria-hidden="true">›</span>
                </button>
                <Link className="menu-row" href="/artists" onClick={close}>
                  Artists
                </Link>
                <Link className="menu-row" href="/custom" onClick={close}>
                  Custom Art
                </Link>
                <button className="menu-row" type="button" onClick={() => setSection("info")}>
                  Info <span aria-hidden="true">›</span>
                </button>
                <Link className="menu-row" href="/contact" onClick={close}>
                  Enquire
                </Link>
              </div>
            ) : null}
            {section === "categories" ? (
              <div>
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    className="menu-row"
                    href={`/categories/${category.slug}`}
                    onClick={close}
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            ) : null}
            {section === "info" ? (
              <div>
                {INFO.map(([label, href]) => (
                  <Link key={href} className="menu-row" href={href} onClick={close}>
                    {label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
          <button className="menu-drawer-shade" type="button" aria-label="Close menu" onClick={close} />
        </div>
      ) : null}
    </header>
  );
}

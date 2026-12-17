"use client";

import {
  categoryLabel,
  localeLabels,
  localeNames,
  localePath,
  locales,
  type Dictionary,
  type Locale,
} from "@/i18n";
import type { Category } from "@/lib/types";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const INFO = [
  ["about", "/about"],
  ["contact", "/contact"],
  ["shipping", "/shipping"],
  ["faq", "/faq"],
  ["privacy", "/privacy"],
  ["terms", "/terms"],
] as const;

export function SiteHeader({
  locale,
  categories,
  dict,
}: {
  locale: Locale;
  categories: Category[];
  dict: Dictionary;
}) {
  const pathname = usePathname();
  const home = localePath(locale, "/");
  const overlay = pathname === home;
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

  const rest = pathname.replace(/^\/(en|am|om|ti)/, "") || "/";

  return (
    <header className={`site-header${overlay ? " is-overlay" : ""}${solid || open ? " is-solid" : ""}`}>
      <button className="nav-toggle" type="button" aria-label={dict.openMenu} onClick={() => setOpen(true)}>
        <svg width="22" height="14" viewBox="0 0 22 14" fill="none" aria-hidden="true">
          <path d="M0 1h22M0 7h22M0 13h22" stroke="currentColor" />
        </svg>
      </button>
      <Link href={home} className={overlay ? "wordmark" : "wordmark brand"}>
        {overlay ? null : (
          <span className="brand-mark">
            <img src="/mark.jpg" alt="" />
          </span>
        )}
        AHATI
      </Link>
      <nav className="primary-nav" aria-label="Primary">
        <div className="menu-item">
          <span>{dict.nav.categories}</span>
          <div className="dropdown">
            {categories.map((category) => (
              <Link key={category.id} href={localePath(locale, `/categories/${category.slug}`)}>
                {categoryLabel(dict, category.slug, category.name)}
              </Link>
            ))}
          </div>
        </div>
        <Link href={localePath(locale, "/artists")}>{dict.nav.artists}</Link>
        <Link href={localePath(locale, "/custom")}>{dict.nav.custom}</Link>
        <div className="menu-item">
          <span>{dict.nav.info}</span>
          <div className="dropdown">
            {INFO.map(([key, href]) => (
              <Link key={href} href={localePath(locale, href)}>
                {dict.nav[key]}
              </Link>
            ))}
          </div>
        </div>
      </nav>
      <nav className="lang-switch" aria-label={dict.language}>
        {locales.map((code) => (
          <Link key={code} href={localePath(code, rest)} aria-current={code === locale ? "true" : undefined} title={localeNames[code]}>
            {localeLabels[code]}
          </Link>
        ))}
      </nav>
      <Link href={localePath(locale, "/contact")} className="kicker header-enquire">
        {dict.nav.enquire}
      </Link>
      {open ? (
        <div className="menu-drawer">
          <div className="menu-drawer-panel">
            <div className="mb-6 flex items-center justify-between">
              {section === "root" ? (
                <span className="brand">
                  <span className="brand-mark">
                    <img src="/mark.jpg" alt="" />
                  </span>
                  <span className="wordmark" style={{ justifySelf: "start" }}>
                    AHATI
                  </span>
                </span>
              ) : (
                <button className="kicker" type="button" onClick={() => setSection("root")}>
                  {dict.back}
                </button>
              )}
              <button className="kicker" type="button" onClick={close} aria-label={dict.closeMenu}>
                {dict.close}
              </button>
            </div>
            {section === "root" ? (
              <div>
                <button className="menu-row" type="button" onClick={() => setSection("categories")}>
                  {dict.nav.categories} <span aria-hidden="true">›</span>
                </button>
                <Link className="menu-row" href={localePath(locale, "/artists")} onClick={close}>
                  {dict.nav.artists}
                </Link>
                <Link className="menu-row" href={localePath(locale, "/custom")} onClick={close}>
                  {dict.nav.custom}
                </Link>
                <button className="menu-row" type="button" onClick={() => setSection("info")}>
                  {dict.nav.info} <span aria-hidden="true">›</span>
                </button>
                <Link className="menu-row" href={localePath(locale, "/contact")} onClick={close}>
                  {dict.nav.enquire}
                </Link>
              </div>
            ) : null}
            {section === "categories" ? (
              <div>
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    className="menu-row"
                    href={localePath(locale, `/categories/${category.slug}`)}
                    onClick={close}
                  >
                    {categoryLabel(dict, category.slug, category.name)}
                  </Link>
                ))}
              </div>
            ) : null}
            {section === "info" ? (
              <div>
                {INFO.map(([key, href]) => (
                  <Link key={href} className="menu-row" href={localePath(locale, href)} onClick={close}>
                    {dict.nav[key]}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
          <button className="menu-drawer-shade" type="button" aria-label={dict.closeMenu} onClick={close} />
        </div>
      ) : null}
    </header>
  );
}

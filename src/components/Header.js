"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { brand, navMenus } from "../data/content";
import Image from "next/image";

function NavChevron({ open = false }) {
  return (
    <span className={`nav-chevron${open ? " open" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M2.5 4.5L6 8L9.5 4.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => { setOpen(false); setMobileExpanded(null); }, [pathname]);

  const isActive = (href) => pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <div className="header-top">
        <div className="container header-top-inner">
          <span className="header-tagline"><strong>SynovoLabsCare</strong> · {brand.tagline}</span>
          <div className="header-top-links">
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
            <a href={`tel:${brand.phone.replace(/\D/g, "")}`}>{brand.phone}</a>
          </div>
        </div>
      </div>

      <div className="header-main">
        <div className="container header-main-inner">

          {/* ── Brand: logo + name ── */}
          <Link href="/" className="brand" style={{ display: "flex", alignItems: "center", gap: "14px", textDecoration: "none" }}>
            {/* <Logo
              variant="light"
              style={{
                height: "52px",
                width: "auto",
                flexShrink: 0,
                display: "block",
                objectFit: "contain",
              }}
            /> */}
            <Image src="/synovo-logo.png" alt="Synovo Labs Care Logo" width={100} height={40} style={{ height: "52px",
                width: "auto",
                flexShrink: 0,
                display: "block",
                objectFit: "contain", }} />
          <span style={{ display: "flex", flexDirection: "column", lineHeight: 1, minWidth: 0 }}>
  <span
    className="brand-name-text"
    style={{
      color: "#ffffff",
      fontWeight: 800,
      fontSize: "1.15rem",
      letterSpacing: "0.01em",
      whiteSpace: "nowrap",
      textShadow: "0 1px 8px rgba(0,0,0,0.18)",
    }}
  >
    {brand.name}
  </span>
  <span
    className="brand-tagline-text"
    style={{
      color: "rgba(200, 240, 106, 0.92)",
      fontWeight: 500,
      fontSize: "0.7rem",
      letterSpacing: "0.13em",
      textTransform: "uppercase",
      marginTop: "4px",
      whiteSpace: "nowrap",
    }}
  >
    {brand.tagline}
  </span>
</span>
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navMenus.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="nav-dropdown"
                  onMouseEnter={() => setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={`nav-link nav-link--has-menu${isActive(item.href) ? " active" : ""}`}
                  >
                    {item.label}
                    <NavChevron open={activeDropdown === item.label} />
                  </Link>
                  {activeDropdown === item.label && (
                    <div className="dropdown-panel" role="menu">
                      {item.children.map((child) => (
                        <Link key={child.href} href={child.href} className="dropdown-item">
                          <strong>{child.label}</strong>
                          <span>{child.desc}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link${isActive(item.href) ? " active" : ""}`}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="header-actions">
            <Link href="/contact" className="btn-primary">Get a Quote</Link>
            <button
              className={`hamburger${open ? " open" : ""}`}
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </div>

      <div className={`mobile-nav${open ? " open" : ""}`}>
        <div className="mobile-nav-inner">
          {navMenus.map((item) =>
            item.children ? (
              <div key={item.label} className="mobile-accordion">
                <button
                  className="mobile-accordion-btn"
                  onClick={() => setMobileExpanded(mobileExpanded === item.label ? null : item.label)}
                >
                  {item.label}
                  <NavChevron open={mobileExpanded === item.label} />
                </button>
                {mobileExpanded === item.label && (
                  <div className="mobile-submenu">
                    {item.children.map((child) => (
                      <Link key={child.href} href={child.href} onClick={() => setOpen(false)}>
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link key={item.href} href={item.href} className="mobile-nav-link" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            )
          )}
          <Link href="/contact" className="btn-primary btn-full" onClick={() => setOpen(false)}>Get a Quote</Link>
        </div>
      </div>
    </header>
  );
}
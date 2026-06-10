"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { brand, navMenus } from "../data/content";
import Logo from "./Logo";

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
          <Link href="/" className="brand">
            <Logo variant="light" />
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
                    {item.label} <span className="nav-chevron">▾</span>
                  </Link>
                  {activeDropdown === item.label && (
                    <div className="dropdown-panel">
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
          <Logo variant="light" size="mobile" className="mobile-nav-logo" />
          {navMenus.map((item) =>
            item.children ? (
              <div key={item.label} className="mobile-accordion">
                <button
                  className="mobile-accordion-btn"
                  onClick={() => setMobileExpanded(mobileExpanded === item.label ? null : item.label)}
                >
                  {item.label}
                  <span className={`nav-chevron${mobileExpanded === item.label ? " up" : ""}`}>▾</span>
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

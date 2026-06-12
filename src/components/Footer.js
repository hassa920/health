import Link from "next/link";
import { brand, navMenus } from "../data/content";
import Image from "next/image";

export default function Footer() {
  const services = navMenus.find((m) => m.label === "Services");
  const specialties = navMenus.find((m) => m.label === "Specialties");
  const resources = navMenus.find((m) => m.label === "Resources");

  return (
    <footer className="site-footer">
      <div className="footer-wave" aria-hidden="true" />
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" className="brand brand--footer">
            {/* <Logo variant="dark" size="footer" /> */}
            <Image src="/synovo-logo.png" alt="Synovo Labs Care Logo" width={120} height={40} style={{ objectFit: "contain" }} />
          </Link>
          <p>
            SynovoLabsCare delivers precision medical billing and revenue cycle
            management — science meets compassionate care for practices nationwide.
          </p>
          <a href={`https://${brand.domain}`} className="footer-domain">{brand.domain}</a>
        </div>

        <div>
          <h4>Services</h4>
          <ul className="footer-links">
            {services?.children?.map((l) => (
              <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Specialties</h4>
          <ul className="footer-links">
            {specialties?.children?.map((l) => (
              <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Company</h4>
          <ul className="footer-links">
            <li><Link href="/about">About SynovoLabsCare</Link></li>
            {resources?.children?.map((l) => (
              <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
            ))}
            <li><Link href="/contact">Contact</Link></li>
            <li><a href={`tel:${brand.phone.replace(/\D/g, "")}`}>{brand.phone}</a></li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} SynovoLabsCare. All rights reserved.</p>
        <div className="footer-legal">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </footer>
  );
}

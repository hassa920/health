import Image from "next/image";
import { brand, faqs } from "../../data/content";
import ContactForm from "../../components/ContactForm";

export const metadata = {
  title: "Contact",
  description: "Get in touch with SynovoLabsCare for a free billing audit or custom quote.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero page-hero--compact">
        <div className="container page-hero-inner">
          <div className="page-hero-text">
            <h1>Contact SynovoLabsCare</h1>
            <p>Tell us about your practice. A billing specialist will respond within one business day.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <ContactForm />

          <aside className="contact-aside">
            <div className="contact-image">
              <Image src="/images/contact.jpg" alt="" width={500} height={340} className="rounded-img" />
            </div>
            <div className="contact-info-card">
              <h3>Reach SynovoLabsCare</h3>
              <ul>
                <li>
                  <strong>Sales</strong>
                  <a href={`tel:${brand.phone.replace(/\D/g, "")}`}>{brand.phone}</a>
                </li>
                <li>
                  <strong>Support</strong>
                  <a href={`tel:${brand.support.replace(/\D/g, "")}`}>{brand.support}</a>
                </li>
                <li>
                  <strong>Email</strong>
                  <a href={`mailto:${brand.email}`}>{brand.email}</a>
                </li>
                <li>
                  <strong>Office</strong>
                  <span>{brand.address}</span>
                </li>
                <li>
                  <strong>Hours</strong>
                  <span>Mon – Fri, 8:00 AM – 6:00 PM CT</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2>Common questions</h2>
          </div>
          <div className="faq-list">
            {faqs.map((item) => (
              <details key={item.q} className="faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

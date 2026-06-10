import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { testimonials } from "../data/content";

export default function TestimonialsSection({ limit = 3, showCta = true }) {
  const items = testimonials.slice(0, limit);

  return (
    <section className="section testimonials-section section--gradient">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Testimonials</span>
          <h2>Trusted by physicians &amp; practice leaders</h2>
          <p>SynovoLabsCare partners with practices nationwide — hear what they say.</p>
        </Reveal>
        <div className="testimonials-grid">
          {items.map((t, i) => (
            <Reveal key={t.name} delay={i * 120}>
              <article className="testimonial-card glass-card">
                <div className="testimonial-stars">{"★".repeat(t.rating)}</div>
                <p className="testimonial-quote">&ldquo;{t.quote}&rdquo;</p>
                <div className="testimonial-author">
                  <Image src={t.image} alt={t.name} width={56} height={56} className="testimonial-avatar" />
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        {showCta && (
          <Reveal className="section-cta">
            <Link href="/testimonials" className="btn-outline">Read All Testimonials</Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}

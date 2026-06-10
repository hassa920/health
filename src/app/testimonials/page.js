import Image from "next/image";
import { testimonials } from "../../data/content";

export const metadata = {
  title: "Testimonials",
  description: "What physicians and practice leaders say about SynovoLabsCare.",
};

export default function TestimonialsPage() {
  return (
    <>
      <section className="page-hero page-hero--compact">
        <div className="container page-hero-inner">
          <div className="page-hero-text">
            <span className="eyebrow">Client Stories</span>
            <h1>What our partners say about SynovoLabsCare</h1>
            <p>Real practices. Measurable results. Long-term partnerships.</p>
          </div>
          <div className="page-hero-image">
            <Image src="/images/testimonials-hero.jpg" alt="" width={600} height={400} className="rounded-img" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container testimonials-grid testimonials-grid--full">
          {testimonials.map((t) => (
            <article key={t.name} className="testimonial-card testimonial-card--large">
              <div className="testimonial-stars">{"★".repeat(t.rating)}</div>
              <p className="testimonial-quote">&ldquo;{t.quote}&rdquo;</p>
              <div className="testimonial-author">
                <Image src={t.image} alt={t.name} width={64} height={64} className="testimonial-avatar" />
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

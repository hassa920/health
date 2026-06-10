import Image from "next/image";
import Link from "next/link";
import LottieHero from "../components/LottieHero";
import TestimonialsSection from "../components/TestimonialsSection";
import BlogSection from "../components/BlogSection";
import Reveal from "../components/Reveal";
import GradientBg from "../components/GradientBg";
import { homeFeatures, stats } from "../data/content";

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <GradientBg />
        <div className="container home-hero-inner">
          <Reveal className="home-hero-content">
            <span className="eyebrow">SynovoLabsCare</span>
            <h1>Medical billing built on science, delivered with care</h1>
            <p>
              Accurate claims, aggressive denial recovery, and transparent analytics —
              so your practice gets paid faster and your team stays focused on patients.
            </p>
            <div className="btn-row">
              <Link href="/contact" className="btn-primary btn-shimmer">Get a Free Audit</Link>
              <Link href="/services" className="btn-outline">Our Services</Link>
            </div>
          </Reveal>
          <Reveal className="home-hero-visual" delay={200}>
            <div className="home-hero-image image-glow-wrap">
              <Image src="/images/hero.jpg" alt="Healthcare professional" width={520} height={400} className="rounded-img" priority />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="stats-bar stats-bar--animated">
        <div className="container stats-grid">
          {stats.map((s, i) => (
            <Reveal key={s.label} className="stat-item" delay={i * 80}>
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Why SynovoLabsCare</span>
            <h2>Revenue cycle management that actually works</h2>
          </Reveal>
          <div className="feature-grid">
            {homeFeatures.map((f, i) => (
              <Reveal key={f.title} delay={i * 100}>
                <Link href={f.href} className="feature-card glass-card">
                  <div className="feature-card-img">
                    <Image src={f.image} alt="" width={400} height={260} />
                  </div>
                  <div className="feature-card-body">
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                    <span className="card-arrow">Learn more →</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection limit={3} />
      <BlogSection limit={3} />

      <section className="cta-band cta-band--animated">
        <div className="container cta-band-inner">
          <Reveal>
            <h2>Ready to partner with SynovoLabsCare?</h2>
            <p>Free revenue cycle audit. No obligation. Results you can measure.</p>
          </Reveal>
          <Link href="/contact" className="btn-white btn-shimmer">Schedule Your Audit</Link>
        </div>
      </section>
    </>
  );
}

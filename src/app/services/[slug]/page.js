import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { servicePages } from "../../../data/content";

export async function generateStaticParams() {
  return Object.keys(servicePages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const svc = servicePages[slug];
  if (!svc) return {};
  return { title: svc.title, description: svc.intro };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const svc = servicePages[slug];
  if (!svc) notFound();

  return (
    <>
      <section className="page-hero page-hero--compact">
        <div className="gradient-bg" aria-hidden="true">
          <div className="gradient-bg__orb gradient-bg__orb--1" />
          <div className="gradient-bg__orb gradient-bg__orb--2" />
        </div>
        <div className="container page-hero-inner">
          <div className="page-hero-text">
            <span className="eyebrow">SynovoLabsCare · {svc.title}</span>
            <h1>{svc.headline}</h1>
            <p>{svc.intro}</p>
            <Link href="/contact" className="btn-primary btn-shimmer" style={{ marginTop: 20, display: "inline-flex" }}>Get a Quote</Link>
          </div>
          <div className="page-hero-image">
            <div className="image-glow-wrap">
              <Image src={svc.image} alt="" width={600} height={400} className="rounded-img" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container detail-grid">
          <div>
            <h2>What SynovoLabsCare delivers</h2>
            <ul className="check-list">
              {svc.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
          <div className="benefits-card">
            <h3>Key outcomes</h3>
            {svc.benefits.map((b) => <p key={b}>✓ {b}</p>)}
          </div>
        </div>
      </section>
    </>
  );
}

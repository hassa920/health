import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { specialtyPages } from "../../../data/content";

export async function generateStaticParams() {
  return Object.keys(specialtyPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const spec = specialtyPages[slug];
  if (!spec) return {};
  return { title: spec.title, description: spec.intro };
}

export default async function SpecialtyDetailPage({ params }) {
  const { slug } = await params;
  const spec = specialtyPages[slug];
  if (!spec) notFound();

  return (
    <>
      <section className="page-hero page-hero--compact">
        <div className="container page-hero-inner">
          <div className="page-hero-text">
            <span className="eyebrow">SynovoLabsCare Specialties</span>
            <h1>{spec.headline}</h1>
            <p>{spec.intro}</p>
            <Link href="/contact" className="btn-primary" style={{ marginTop: 20, display: "inline-flex" }}>Talk to a Specialist</Link>
          </div>
          <div className="page-hero-image">
            <Image src={spec.image} alt="" width={600} height={400} className="rounded-img" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container detail-grid">
          <div>
            <h2>Physicians we support</h2>
            <div className="doctor-tags doctor-tags--large">
              {spec.doctors.map((d) => <span key={d}>{d}</span>)}
            </div>
            <h2 style={{ marginTop: 32 }}>Specialty billing capabilities</h2>
            <ul className="check-list">
              {spec.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
          <div className="benefits-card">
            <h3>Why specialists choose SynovoLabsCare</h3>
            <p>✓ Dedicated coder familiar with your specialty</p>
            <p>✓ Payer-specific rules for your procedure mix</p>
            <p>✓ Monthly benchmarking against peer practices</p>
            <p>✓ Direct line to your account manager</p>
            <Link href="/testimonials" className="btn-outline" style={{ marginTop: 20, display: "inline-flex" }}>Read Testimonials</Link>
          </div>
        </div>
      </section>
    </>
  );
}

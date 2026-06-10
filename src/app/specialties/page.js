import Image from "next/image";
import Link from "next/link";
import { specialtyPages } from "../../data/content";

export const metadata = { title: "Specialties", description: "Medical billing for every specialty — SynovoLabsCare." };

export default function SpecialtiesPage() {
  const items = Object.entries(specialtyPages);

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="page-hero-text">
            <span className="eyebrow">Physician Specialties</span>
            <h1>Billing expertise for every type of doctor</h1>
            <p>SynovoLabsCare codes, submits, and collects for specialists who demand precision.</p>
          </div>
          <div className="page-hero-image">
            <Image src="/images/about.jpg" alt="" width={600} height={400} className="rounded-img" priority />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container specialty-overview-grid">
          {items.map(([slug, spec]) => (
            <Link key={slug} href={`/specialties/${slug}`} className="specialty-overview-card">
              <Image src={spec.image} alt="" width={400} height={240} />
              <div>
                <h2>{spec.title}</h2>
                <p>{spec.headline}</p>
                <div className="doctor-tags">
                  {spec.doctors.slice(0, 3).map((d) => <span key={d}>{d}</span>)}
                </div>
                <span className="card-arrow">View specialty →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

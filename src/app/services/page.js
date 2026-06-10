import Image from "next/image";
import Link from "next/link";
import { processSteps, servicePages } from "../../data/content";

export const metadata = { title: "Services", description: "Medical billing services from SynovoLabsCare." };

export default function ServicesPage() {
  const services = Object.entries(servicePages);

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="page-hero-text">
            <span className="eyebrow">SynovoLabsCare Services</span>
            <h1>Full revenue cycle management for modern practices</h1>
            <p>From claim submission to denial recovery — one partner, complete transparency.</p>
          </div>
          <div className="page-hero-image">
            <Image src="/images/services.jpg" alt="" width={600} height={400} className="rounded-img" priority />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container services-overview-grid">
          {services.map(([slug, svc]) => (
            <Link key={slug} href={`/services/${slug}`} className="service-overview-card">
              <Image src={svc.image} alt="" width={400} height={220} />
              <div>
                <h2>{svc.title}</h2>
                <p>{svc.intro.slice(0, 100)}…</p>
                <span className="card-arrow">Explore →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2>How SynovoLabsCare works with you</h2>
          </div>
          <div className="process-grid">
            {processSteps.map((s) => (
              <div key={s.step} className="process-card">
                <span className="process-num">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

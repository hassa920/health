import Image from "next/image";
import Link from "next/link";
import PageHero from "../../components/PageHero";
import { team, values } from "../../data/content";

export const metadata = {
  title: "About",
  description: "Learn about SynovoLabsCare — our mission, team, and commitment to healthcare billing excellence.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About SynovoLabsCare"
        subtitle="Born in the lab. Built for the clinic. Trusted by practices nationwide."
        image="/images/about.jpg"
        compact
      />

      <section className="section">
        <div className="container story-grid">
          <div className="story-text">
            <h2>Our story</h2>
            <p>
              SynovoLabsCare started with a simple observation: healthcare providers
              spend too much time fighting payers and too little time healing patients.
              We combined laboratory-grade precision with compassionate service to build
              a billing partner practices actually enjoy working with.
            </p>
            <p>
              Today, SynovoLabsCare serves over 450 practices across the country —
              from solo family medicine offices to multi-specialty groups — with the
              same commitment to transparency and results.
            </p>
          </div>
          <div className="story-image">
            <Image src="/images/about.jpg" alt="SynovoLabsCare laboratory workspace" width={560} height={400} className="rounded-img" />
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2>What drives SynovoLabsCare</h2>
          </div>
          <div className="values-grid">
            {values.map((v) => (
              <div key={v.title} className="value-card">
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Leadership team</h2>
            <p>The people behind the SynovoLabsCare platform.</p>
          </div>
          <div className="team-grid">
            {team.map((member) => (
              <article key={member.name} className="team-card">
                <Image src={member.image} alt={member.name} width={300} height={300} className="team-photo" />
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band-inner">
          <div>
            <h2>Join the SynovoLabsCare network</h2>
            <p>Partner with a billing team that shares your standards for excellence.</p>
          </div>
          <Link href="/contact" className="btn-white">Contact Us</Link>
        </div>
      </section>
    </>
  );
}

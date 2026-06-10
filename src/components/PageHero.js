import Image from "next/image";
import GradientBg from "./GradientBg";
import Reveal from "./Reveal";

export default function PageHero({ title, subtitle, image, compact = false }) {
  return (
    <section className={`page-hero${compact ? " page-hero--compact" : ""}`}>
      <GradientBg />
      <div className="container page-hero-inner">
        <Reveal className="page-hero-text">
          <span className="eyebrow">SynovoLabsCare</span>
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </Reveal>
        {image && (
          <Reveal className="page-hero-image" delay={150}>
            <div className="image-glow-wrap">
              <Image src={image} alt="" width={600} height={400} className="rounded-img" priority />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

import GradientBg from "./GradientBg";

export default function AnimatedSection({ children, className = "", gradient = false }) {
  return (
    <section className={className}>
      {gradient && <GradientBg />}
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {children}
      </div>
    </section>
  );
}

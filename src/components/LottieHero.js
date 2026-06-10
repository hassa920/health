"use client";

import { useEffect, useState } from "react";
import Lottie from "lottie-react";

export default function LottieHero({ src = "/lottie/health-pulse.json", className = "" }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(src)
      .then((r) => r.json())
      .then(setData)
      .catch(() => {});
  }, [src]);

  if (!data) return <div className={`lottie-hero-placeholder ${className}`} />;

  return (
    <div className={`lottie-hero-wrap ${className}`}>
      <Lottie animationData={data} loop className="lottie-hero" />
    </div>
  );
}

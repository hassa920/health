"use client";

import { useEffect, useState } from "react";
import Lottie from "lottie-react";
import Logo from "./Logo";

export default function LottieSplash() {
  const [phase, setPhase] = useState("hidden");
  const [data, setData] = useState(null);

  useEffect(() => {
    if (sessionStorage.getItem("synovo-splash-seen")) return;

    fetch("/lottie/medical-lab.json")
      .then((r) => r.json())
      .then((json) => {
        setData(json);
        setPhase("enter");
      })
      .catch(() => {});

    const exitTimer = setTimeout(() => setPhase("exit"), 3200);
    const hideTimer = setTimeout(() => {
      setPhase("hidden");
      sessionStorage.setItem("synovo-splash-seen", "1");
    }, 3800);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (phase === "hidden" || !data) return null;

  return (
    <div className={`lottie-splash lottie-splash--${phase}`} role="presentation" aria-hidden="true">
      <div className="splash-gradient-bg" />
      <div className="splash-orb splash-orb--1" />
      <div className="splash-orb splash-orb--2" />
      <div className="lottie-splash-inner">
        <Logo variant="light" size="splash" />
        <div className="splash-lottie-ring">
          <Lottie animationData={data} loop className="splash-lottie" />
        </div>
        <p className="splash-text">SynovoLabsCare</p>
        <p className="splash-tagline">Science Meets Compassionate Care</p>
        <div className="splash-progress">
          <div className="splash-progress-bar" />
        </div>
      </div>
    </div>
  );
}

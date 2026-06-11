"use client";

import { useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import Lottie from "lottie-react";

const SPLASH_DURATION = 4000;
const FADE_DURATION = 600;

export default function LottieSplash() {
  const [phase, setPhase] = useState("idle");
  const [data, setData] = useState(null);
  const [ringEl, setRingEl] = useState(null);

  useLayoutEffect(() => {
    const html = document.documentElement;
    const instant = document.getElementById("splash-instant");
    const ring = instant?.querySelector(".splash-lottie-ring");

    if (sessionStorage.getItem("synovo-splash-seen")) {
      html.classList.remove("splash-active");
      instant?.remove();
      setPhase("done");
      return;
    }

    if (ring) {
      ring.classList.remove("splash-lottie-ring--loading");
      setRingEl(ring);
    }

    setPhase("active");
    instant?.classList.add("splash-instant--active");

    const exitTimer = setTimeout(() => {
      instant?.classList.add("splash-instant--exit");
    }, SPLASH_DURATION - FADE_DURATION);

    const hideTimer = setTimeout(() => {
      sessionStorage.setItem("synovo-splash-seen", "1");
      html.classList.remove("splash-active");
      instant?.remove();
      setPhase("done");
    }, SPLASH_DURATION);

    fetch("/lottie/medical-lab.json")
      .then((r) => r.json())
      .then((json) => setData(json))
      .catch(() => {});

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (phase === "done" || !ringEl) return null;

  if (!data) return null;

  return createPortal(
    <Lottie animationData={data} loop className="splash-lottie" />,
    ringEl
  );
}

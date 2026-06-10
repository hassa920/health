"use client";

import { useEffect, useState } from "react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("SynovoLabsCare-cookies")) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem("SynovoLabsCare-cookies", "1");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie-banner">
      <p>SynovoLabsCare uses cookies to improve your experience. <a href="#">Privacy Policy</a></p>
      <button className="btn-primary btn-sm" onClick={accept}>Accept</button>
    </div>
  );
}

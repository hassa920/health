"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function PageTransition({ children }) {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(false);
    const frame = requestAnimationFrame(() => {
      setShow(true);
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return (
    <div className={`page-transition${show ? " page-transition--active" : ""}`}>
      {children}
    </div>
  );
}

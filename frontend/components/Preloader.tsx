"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Preloader({
  logoSrc = "/images/logo.png",
  brandName = "EL MORDJANE",
  duration = 2000,
}: {
  logoSrc?: string;
  brandName?: string;
  duration?: number;
}) {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, Math.max(duration - 450, 500));

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, duration);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [duration]);

  if (!visible) return null;

  return (
    <div
      className={`preloader ${fading ? "preloader--fade-out" : ""}`}
      aria-hidden="true"
    >
      <div className="preloader__glow" />
      <div className="preloader__ring" />

      <div className="preloader__center">
        <div className="preloader__logo-box">
          <Image
            src={logoSrc}
            alt={brandName}
            width={112}
            height={112}
            priority
            className="preloader__logo"
          />
        </div>
        <span className="preloader__brand">{brandName}</span>
        <span className="preloader__bar">
          <i />
        </span>
      </div>
    </div>
  );
}
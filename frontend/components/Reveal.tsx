"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Direction = "left" | "right" | "up" | "zoom";

export default function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  from,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: Direction;
  from?: Direction;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const dir = from ?? direction;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal reveal--${dir} ${seen ? "reveal--in" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
"use client";
import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";

type Item = { src: string; alt: string; w: number; h: number };

export default function Zoomable({
  src,
  alt,
  w,
  h,
  sizes,
  className,
  priority,
}: {
  src: string;
  alt: string;
  w: number;
  h: number;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={`zoom ${className ?? ""}`}
        onClick={() => setOpen(true)}
        aria-label={`Agrandir : ${alt}`}
      >
        <Image
          src={src}
          alt={alt}
          width={w}
          height={h}
          sizes={sizes ?? "(max-width: 900px) 100vw, 50vw"}
          priority={priority}
        />
      </button>

      {open && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setOpen(false)}
        >
          <button
            className="lightbox__close"
            aria-label="Fermer"
            onClick={() => setOpen(false)}
          >
            ×
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  );
}

export type { Item };
export function Group({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
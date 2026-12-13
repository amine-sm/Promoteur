"use client";
import { useState } from "react";
import Zoomable from "@/components/Lightbox";

export type GalleryItem = {
  src: string;
  w: number;
  h: number;
  alt: string;
  caption?: string;
};

export default function DayNightGallery({
  jour,
  nuit,
}: {
  jour: GalleryItem[];
  nuit: GalleryItem[];
}) {
  const [mode, setMode] = useState<"jour" | "nuit">("jour");
  const items = mode === "jour" ? jour : nuit;

  return (
    <div className={`dn dn--${mode}`}>
      <div className="dn__tabs" role="tablist" aria-label="Ambiance">
        <button
          role="tab"
          aria-selected={mode === "jour"}
          className={mode === "jour" ? "is-on" : ""}
          onClick={() => setMode("jour")}
        >
          ☀ Jour <em>{jour.length}</em>
        </button>
        <button
          role="tab"
          aria-selected={mode === "nuit"}
          className={mode === "nuit" ? "is-on" : ""}
          onClick={() => setMode("nuit")}
        >
          ☾ Nuit <em>{nuit.length}</em>
        </button>
      </div>

      <div className="masonry" key={mode}>
        {items.map((i, idx) => (
          <figure
            key={i.src}
            className="masonry__item"
            style={{ animationDelay: `${idx * 70}ms` }}
          >
            <Zoomable
              src={i.src}
              alt={i.alt}
              w={i.w}
              h={i.h}
              sizes="(max-width: 700px) 95vw, (max-width: 1100px) 48vw, 380px"
            />
            {i.caption && <figcaption>{i.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </div>
  );
}
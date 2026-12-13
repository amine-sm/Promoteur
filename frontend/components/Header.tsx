"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export type NavLink = { href: string; label: string };

export default function Header({
  links,
  backLink = false,
  contactHref = "#contact",
  logoSrc = "/images/logo.png",
  brandName = "EL MORDJANE",
  brandSubtitle = "Immobilier & Architecture",
}: {
  links: NavLink[];
  backLink?: boolean;
  contactHref?: string;
  logoSrc?: string;
  brandName?: string;
  brandSubtitle?: string;
}) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const hashLinks = links.filter((l) => l.href.startsWith("#"));
    if (hashLinks.length === 0) return;

    const sections = hashLinks
      .map((l) => ({
        href: l.href,
        el: document.querySelector(l.href),
      }))
      .filter((item): item is { href: string; el: Element } => item.el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach(({ el }) => observer.observe(el));

    const handleClear = () => {
      if (window.scrollY < 180) setActiveHref("");
    };
    window.addEventListener("scroll", handleClear, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleClear);
    };
  }, [links]);

  const close = () => setOpen(false);

  return (
    <header
      className={`hdr ${solid || open ? "hdr--solid" : ""} ${open ? "hdr--open" : ""}`}
    >
      <div className="hdr__top-accent" aria-hidden="true" />
      <div className="container hdr__inner">
        <Link href="/" className="hdr__brand group" onClick={close}>
          <span
            className="hdr__brand-mark flex h-[80px] w-[80px] items-center justify-center overflow-hidden rounded-full border border-[#E0BE6A]/65 bg-white p-1.5 shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:border-[#E0BE6A]"
            aria-hidden="true"
          >
            <Image
              src={logoSrc}
              alt={brandName}
              width={70}
              height={70}
              priority
              className="h-full w-full rounded-full object-contain"
            />
          </span>
          <span className="hdr__brand-text">
            <strong>{brandName}</strong>
            <span>{brandSubtitle}</span>
          </span>
        </Link>

        <nav
          className={`hdr__nav ${open ? "hdr__nav--open" : ""}`}
          aria-label="Navigation principale"
        >
          {backLink && (
            <Link href="/#promotions" onClick={close} className="hdr__back">
              <span aria-hidden="true">←</span>
              <span>Promotions</span>
            </Link>
          )}

          <ul className="hdr__list">
            {links.map((l) => {
              const isActive = activeHref === l.href;
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={isActive ? "is-active" : undefined}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => {
                      setActiveHref(l.href);
                      close();
                    }}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href={contactHref}
            className="btn btn--gold btn--sm hdr__cta"
            onClick={close}
          >
            <span>Contact</span>
            <span className="hdr__cta-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </nav>

        <button
          type="button"
          className={`hdr__burger ${open ? "is-open" : ""}`}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
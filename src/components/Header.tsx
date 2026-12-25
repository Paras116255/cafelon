"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site, venues } from "@/data/site";
import { BookMenu } from "./BookMenu";
import styles from "./Header.module.css";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const main = document.getElementById("main");
    const footer = document.querySelector("footer");
    const desktop = window.matchMedia("(min-width: 56rem)");
    const close = () => setMenuOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      toggle.current?.focus();
    };
    document.documentElement.style.overflow = "hidden";
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.documentElement.style.overflow = "";
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [menuOpen]);

  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <header className={`${styles.header} dark`} data-solid={scrolled || menuOpen}>
      <div className={styles.bar}>
        <Link href="/" className={styles.logo} aria-label="Cafelon, home">
          <Image src="/images/logo.png" alt="" width={1000} height={337} sizes="12rem" preload />
        </Link>

        <nav className={styles.nav} aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={current(n.href)}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className={styles.end}>
          <BookMenu align="end" compact />
          <button
            ref={toggle}
            type="button"
            className={styles.toggle}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={styles.mobile} data-open={menuOpen} inert={!menuOpen}>
        <nav aria-label="Mobile">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={current(n.href)}
              onClick={() => setMenuOpen(false)}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className={styles.mobileFoot}>
          <p>{site.hours.label}</p>
          <p>
            Café <a href={`tel:${venues.cafe.tel}`}>{venues.cafe.phone}</a>
          </p>
          <p>
            Salon <a href={`tel:${venues.salon.tel}`}>{venues.salon.phone}</a>
          </p>
        </div>
      </div>
    </header>
  );
}

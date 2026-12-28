"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import type { MenuChapter, MenuItem, MenuSection, Price } from "@/data/menu";
import styles from "./MenuBrowser.module.css";

const normalise = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function PriceCells({ price, columns }: { price?: Price; columns?: string[] }) {
  if (price === undefined) return <span className={styles.ask}>Ask us</span>;
  if (!Array.isArray(price)) return <span className={styles.price}>₹{price}</span>;
  if (!columns) return <span className={styles.either}>₹{price.join(" / ₹")}</span>;
  return price.map((p, i) => (
    <span key={i} className={styles.price}>
      <span className="sr-only">{columns[i]}: </span>₹{p}
    </span>
  ));
}

function Item({ item, columns }: { item: MenuItem; columns?: string[] }) {
  return (
    <li className={styles.item}>
      <div>
        <h4>{item.name}</h4>
        {item.description && <p>{item.description}</p>}
      </div>
      <PriceCells price={item.price} columns={columns} />
    </li>
  );
}

function Section({ section }: { section: MenuSection }) {
  return (
    <section className={styles.section}>
      <header className={styles.sectionHead}>
        <h3 className="subtitle">{section.title}</h3>
        {section.columns?.map((c) => (
          <span key={c} className={styles.column} aria-hidden="true">{c}</span>
        ))}
      </header>
      <ul>
        {section.items.map((i) => (
          <Item key={i.name} item={i} columns={section.columns} />
        ))}
      </ul>
    </section>
  );
}

export function MenuBrowser({ menu }: { menu: MenuChapter[] }) {
  const [active, setActive] = useState(menu[0].id);
  const [query, setQuery] = useState("");
  const top = useRef<HTMLDivElement>(null);
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Links such as /cafe#pizza open that part of the menu.
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      if (!menu.some((c) => c.id === id)) return;
      setQuery("");
      setActive(id);
      top.current?.scrollIntoView();
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [menu]);

  // Keep the chosen tab in view inside the scrolling bar.
  useEffect(() => {
    const tab = tabs.current[active];
    const bar = tab?.parentElement;
    if (tab && bar) bar.scrollTo({ left: tab.offsetLeft - bar.clientWidth / 2 + tab.offsetWidth / 2, behavior: "smooth" });
  }, [active]);

  const choose = (id: string) => {
    setQuery("");
    setActive(id);
    window.history.replaceState(null, "", `#${id}`);
    // Only move the page if the reader is already deep in a chapter.
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView();
  };

  const onTabKey = (e: KeyboardEvent) => {
    const at = menu.findIndex((c) => c.id === active);
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: menu.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const { id } = menu[(to + menu.length) % menu.length];
    choose(id);
    tabs.current[id]?.focus({ preventScroll: true });
  };

  const q = normalise(query.trim());
  const results = useMemo(() => {
    if (!q) return null;
    return menu.flatMap((c) =>
      c.sections.flatMap((s) => {
        const whole = normalise(s.title).includes(q);
        const items = whole
          ? s.items
          : s.items.filter((i) => normalise(`${i.name} ${i.description ?? ""}`).includes(q));
        return items.length ? [{ key: `${c.id}-${s.title}`, section: { ...s, items } }] : [];
      }),
    );
  }, [q, menu]);
  const count = results?.reduce((n, r) => n + r.section.items.length, 0) ?? 0;

  return (
    <section className={styles.root} aria-labelledby="menu-title" id="menu">
      <div className={`${styles.head} wrap`}>
        <h2 id="menu-title" className="title">The menu</h2>
        <label className={styles.search}>
          <span className="sr-only">Search the menu</span>
          <input
            type="search"
            placeholder="Search the menu"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      <div ref={top} className={styles.anchor} />
      <div className={styles.bar}>
        <div className={styles.tabs} role="tablist" aria-label="Menu categories" onKeyDown={onTabKey}>
          {menu.map((c) => (
            <button
              key={c.id}
              ref={(el) => {
                tabs.current[c.id] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${c.id}`}
              aria-controls={`panel-${c.id}`}
              aria-selected={!results && c.id === active}
              tabIndex={c.id === active ? 0 : -1}
              onClick={() => choose(c.id)}
            >
              {c.title}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" role="status">
        {results ? `${count} menu items found` : ""}
      </p>

      {results && (
        <div className={`${styles.results} wrap`}>
          {results.length ? (
            results.map((r) => <Section key={r.key} section={r.section} />)
          ) : (
            <p className="lede">
              Nothing on the menu matches “{query.trim()}”. Try an ingredient, such as paneer or
              hazelnut.
            </p>
          )}
        </div>
      )}

      {menu.map((c) => (
        <div
          key={c.id}
          role="tabpanel"
          id={`panel-${c.id}`}
          aria-labelledby={`tab-${c.id}`}
          hidden={!!results || c.id !== active}
          className={`${styles.chapter} wrap`}
        >
          <div className={styles.aside}>
            <div className={`${styles.photo} frame`}>
              <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 64rem) 30vw, 100vw" />
            </div>
            <p className={styles.chapterIntro}>{c.intro}</p>
          </div>
          <div>
            {c.sections.map((s) => (
              <Section key={s.title} section={s} />
            ))}
          </div>
        </div>
      ))}

      <p className={`${styles.small} wrap`}>
        Prices are in rupees and may change. Drinks come in two sizes, regular and medium. Please tell us about any allergies when you order.
      </p>
    </section>
  );
}

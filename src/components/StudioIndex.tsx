"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Studio } from "@/data/salon";
import styles from "./StudioIndex.module.css";

/** List of studios; pointing at or focusing a name brings up its photograph. */
export function StudioIndex({ studios }: { studios: Pick<Studio, "id" | "title" | "image">[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className={styles.grid}>
      <ul className={styles.list}>
        {studios.map((s, i) => (
          <li key={s.id}>
            <Link
              href={`/salon#${s.id}`}
              data-active={i === active}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <span className={styles.thumb}>
                <Image src={s.image.src} alt="" fill sizes="5rem" />
              </span>
              {s.title}
            </Link>
          </li>
        ))}
      </ul>
      <div className={styles.stage} aria-hidden="true">
        {studios.map((s, i) => (
          <Image key={s.id} src={s.image.src} alt="" fill sizes="(min-width: 64rem) 40vw, 1px" data-active={i === active} />
        ))}
      </div>
    </div>
  );
}

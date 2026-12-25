"use client";

import { useId } from "react";
import { useDisclosure } from "@/lib/useDisclosure";
import { BookingOptions } from "./BookingOptions";
import { ChevronIcon } from "./icons";
import styles from "./BookMenu.module.css";

type Props = {
  /** Which way the panel opens, and which edge it lines up with. */
  side?: "down" | "up";
  align?: "start" | "end";
  compact?: boolean;
};

export function BookMenu({ side = "down", align = "start", compact }: Props) {
  const { open, setOpen, trigger, rootProps } = useDisclosure();
  const id = useId();

  return (
    <div className={styles.root} {...rootProps}>
      <button
        ref={trigger}
        type="button"
        className={`btn btn-solid ${compact ? styles.compact : ""}`}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        Book Now
        <span className={styles.chevron} data-open={open}>
          <ChevronIcon />
        </span>
      </button>
      <div
        id={id}
        className={styles.panel}
        data-panel
        data-open={open}
        data-side={side}
        data-align={align}
        inert={!open}
      >
        <BookingOptions onChoose={() => setOpen(false)} />
      </div>
    </div>
  );
}

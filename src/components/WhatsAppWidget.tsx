"use client";

import { useId } from "react";
import { useDisclosure } from "@/lib/useDisclosure";
import { BookingOptions } from "./BookingOptions";
import { CloseIcon, WhatsAppIcon } from "./icons";
import styles from "./WhatsAppWidget.module.css";

export function WhatsAppWidget() {
  const { open, setOpen, trigger, rootProps } = useDisclosure();
  const id = useId();

  return (
    <div className={styles.root} {...rootProps}>
      <button
        ref={trigger}
        type="button"
        className={styles.button}
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? "Close WhatsApp booking" : "Book on WhatsApp"}
        onClick={() => setOpen(!open)}
      >
        {open ? <CloseIcon /> : <WhatsAppIcon size={24} />}
      </button>
      <div id={id} className={styles.panel} data-panel data-open={open} inert={!open}>
        <p className={styles.heading}>Book on WhatsApp</p>
        <BookingOptions onChoose={() => setOpen(false)} />
      </div>
    </div>
  );
}

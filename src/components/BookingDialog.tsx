"use client";

import { useRef, type ComponentProps } from "react";
import { CloseIcon } from "./icons";
import { ReservationForm } from "./ReservationForm";
import styles from "./BookingDialog.module.css";

/** The reservation popup. A native modal dialog, so focus, Escape and the backdrop come built in. */
export function BookingDialog(props: ComponentProps<typeof ReservationForm>) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      id="booking"
      className={styles.dialog}
      aria-labelledby="booking-title"
      // The dialog has no padding of its own, so a press on it is a press on the backdrop.
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <div className={styles.body}>
        <div className={styles.head}>
          <h2 id="booking-title">Make a reservation</h2>
          <button type="button" className={styles.close} aria-label="Close" onClick={close}>
            <CloseIcon size={22} />
          </button>
        </div>
        <ReservationForm {...props} />
      </div>
    </dialog>
  );
}

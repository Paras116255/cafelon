"use client";

import styles from "./BookNow.module.css";

/** Opens the reservation popup, which the layout renders once for every page. */
export function BookNow({ compact }: { compact?: boolean }) {
  return (
    <button
      type="button"
      className={`btn btn-solid ${compact ? styles.compact : ""}`}
      aria-haspopup="dialog"
      onClick={() => (document.getElementById("booking") as HTMLDialogElement | null)?.showModal()}
    >
      Book Now
    </button>
  );
}

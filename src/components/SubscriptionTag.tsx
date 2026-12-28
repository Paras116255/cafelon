"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./SubscriptionTag.module.css";

/** Tag on the right edge of every page. The only link to /subscription, which is not in the menu. */
export function SubscriptionTag() {
  if (usePathname() === "/subscription") return null;
  return (
    <Link href="/subscription" className={styles.tag}>
      Subscriptions
    </Link>
  );
}

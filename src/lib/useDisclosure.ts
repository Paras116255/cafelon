"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";

/**
 * Open/close behaviour shared by the Book Now dropdown and the WhatsApp widget:
 * closes on Escape, outside press and focus leaving; arrow keys move between links.
 */
export function useDisclosure() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  /** Which link to focus once an arrow key has opened the panel. */
  const focusOnOpen = useRef<0 | -1 | null>(null);

  const links = () =>
    Array.from(root.current?.querySelectorAll<HTMLAnchorElement>("[data-panel] a") ?? []);

  useEffect(() => {
    if (!open) return;
    if (focusOnOpen.current !== null) links().at(focusOnOpen.current)?.focus();
    focusOnOpen.current = null;
    const onPress = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPress);
    return () => document.removeEventListener("pointerdown", onPress);
  }, [open]);

  const onKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        e.stopPropagation();
        setOpen(false);
        trigger.current?.focus();
        return;
      }
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      if (!open) {
        focusOnOpen.current = step === 1 ? 0 : -1;
        setOpen(true);
        return;
      }
      const all = links();
      const at = all.indexOf(document.activeElement as HTMLAnchorElement);
      const next = at === -1 ? (step === 1 ? 0 : all.length - 1) : (at + step + all.length) % all.length;
      all[next]?.focus();
    },
    [open],
  );

  const onBlur = useCallback((e: React.FocusEvent) => {
    if (e.relatedTarget && !root.current?.contains(e.relatedTarget as Node)) setOpen(false);
  }, []);

  return { open, setOpen, trigger, rootProps: { ref: root, onKeyDown, onBlur } };
}

"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./HeroVideo.module.css";

type Props = {
  /** File name in public/videos, which also has a "-small" version, and public/images/poster-<name>.jpg */
  name: string;
  /** Describes the scene; carried by the poster image. */
  alt: string;
  sizes: string;
  position?: string;
};

/**
 * Silent looping banner video. The poster paints first and stays in place for
 * visitors who prefer reduced motion or are saving data, who never download the clip.
 */
export function HeroVideo({ name, alt, sizes, position }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string>();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduced || saveData) return;
    const small = window.matchMedia("(max-width: 48rem)").matches;
    setSrc(`/videos/${name}${small ? "-small" : ""}.mp4`);
  }, [name]);

  // Play only while on screen, and never against the visitor's pause.
  useEffect(() => {
    const el = video.current;
    if (!src || !el) return;
    const observer = new IntersectionObserver(([entry]) => {
      const paused = el.closest<HTMLElement>("section")?.dataset.videoPaused === "true";
      if (entry.isIntersecting && !paused) el.play().catch(() => {}); // autoplay refused: poster stays
      else el.pause();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [src]);

  return (
    <div className={styles.media}>
      <Image src={`/images/poster-${name}.jpg`} alt={alt} fill preload sizes={sizes} style={{ objectPosition: position }} />
      {src && (
        <video
          ref={video}
          src={src}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          data-playing={playing}
          onPlaying={() => setPlaying(true)}
          style={{ objectPosition: position }}
        />
      )}
    </div>
  );
}

/** Pauses every banner video in the section it sits in. */
export function VideoToggle() {
  const button = useRef<HTMLButtonElement>(null);
  const [available, setAvailable] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const section = button.current?.closest("section");
    const show = () => setAvailable(true);
    section?.addEventListener("playing", show, true);
    return () => section?.removeEventListener("playing", show, true);
  }, []);

  const toggle = () => {
    const section = button.current?.closest("section");
    if (!section) return;
    const next = !paused;
    section.dataset.videoPaused = String(next);
    section.querySelectorAll("video").forEach((v) => (next ? v.pause() : v.play().catch(() => {})));
    setPaused(next);
  };

  return (
    <button
      ref={button}
      type="button"
      className={styles.toggle}
      data-available={available}
      aria-label={paused ? "Play background video" : "Pause background video"}
      onClick={toggle}
    >
      <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
        {paused ? <path d="M2.5 1 11 6l-8.500 5z" /> : <path d="M2 1h2.500v10H2zM7.500 1H10v10H7.500z" />}
      </svg>
    </button>
  );
}

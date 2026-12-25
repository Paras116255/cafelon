import Image from "next/image";
import type { ReactNode } from "react";
import { HeroVideo, VideoToggle } from "./HeroVideo";
import styles from "./PageHero.module.css";

type Props = {
  title: string;
  text: string;
  /** Still image, or a clip by name (see HeroVideo). */
  image?: { src: string; alt: string; position?: string };
  video?: { name: string; alt: string; position?: string };
  children?: ReactNode;
  short?: boolean;
};

export function PageHero({ title, text, image, video, children, short }: Props) {
  return (
    <section className={`${styles.hero} dark`} data-short={short}>
      <div className={styles.media}>
        {video && <HeroVideo {...video} sizes="100vw" />}
        {image && (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            preload
            sizes="100vw"
            style={{ objectPosition: image.position }}
          />
        )}
      </div>
      <div className={`${styles.content} wrap`}>
        <h1 className="display enter">{title}</h1>
        <div className={`${styles.side} enter`} style={{ "--i": 2 } as React.CSSProperties}>
          <p className="lede">{text}</p>
          {children && <div className="actions">{children}</div>}
        </div>
      </div>
      {video && <VideoToggle />}
    </section>
  );
}

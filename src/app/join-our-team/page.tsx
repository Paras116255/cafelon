import type { Metadata } from "next";
import Image from "next/image";
import { ApplicationForm } from "@/components/ApplicationForm";
import { careers } from "@/data/site";
import styles from "./join.module.css";

export const metadata: Metadata = {
  title: "Join Our Team",
  description:
    "Work at Cafelon in Kharadi, Pune. We are looking for friendly, energetic people to join our Food & Beverage team.",
  alternates: { canonical: "/join-our-team" },
};

export default function JoinOurTeamPage() {
  return (
    <section className={`${styles.page} dark`}>
      <div className={styles.column}>
        <div className={`${styles.intro} enter`}>
          <h1 className={styles.heading}>Join Our Team</h1>
          <p>Are you passionate about great coffee, good vibes, and unforgettable service?</p>
          <p>
            At Cafelon, we’re always on the lookout for friendly, energetic individuals to join our
            Food &amp; Beverage team. Whether you’re a service superstar or just love making people
            smile, we’d love to meet you. Come be part of a café that’s all about quality,
            creativity, and community served with style.
          </p>
          <p>Sound like your kind of place? Send us your resume or drop by and say hi!</p>
          <p>
            Ph: <a className="link" href={`tel:${careers.tel}`}>{careers.phone}</a>
          </p>
          {careers.email && (
            <p>
              Email: <a className="link" href={`mailto:${careers.email}`}>{careers.email}</a>
            </p>
          )}
        </div>

        <ApplicationForm />

        <div className={`${styles.photo} reveal`}>
          <Image
            src="/images/team.jpg"
            alt="Two smiling café workers in aprons standing behind the counter"
            fill
            sizes="(min-width: 44rem) 42rem, 92vw"
          />
        </div>
      </div>
    </section>
  );
}

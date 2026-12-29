import type { Metadata } from "next";
import Image from "next/image";
import { WhatsAppIcon } from "@/components/icons";
import { period, plans, rules, rupees, type Plan } from "@/data/subscriptions";
import { whatsappUrl } from "@/lib/booking";
import styles from "./subscription.module.css";

export const metadata: Metadata = {
  title: "Subscriptions",
  description: `Cafelon subscriptions in Kharadi, Pune. ${plans
    .map((p) => `${p.name} ${rupees(p.price)}`)
    .join(", ")} for ${period}.`,
  alternates: { canonical: "/subscription" },
};

const steps = [
  { title: "Choose", text: "Pick the café, the salon, or both." },
  { title: "Send", text: "Your request opens in WhatsApp, already written." },
  { title: "Start", text: "Our team replies with how to pay and your start date." },
];

const joinMessage = (p: Plan) =>
  `Hello Cafelon, I would like the ${p.name} subscription at ${rupees(p.price)} for ${period}. Please tell me how to get started.`;

/** The cup for the café, the mirror for the salon, and the two overlapping for both. */
function Shapes({ id }: { id: Plan["id"] }) {
  return (
    <div className={styles.shapes} data-plan={id}>
      {id !== "salon" && (
        <div className={`${styles.cup} frame`}>
          <Image src={id === "cafe" ? "/images/latte-reflection.jpg" : "/images/iced-coffee.jpg"} alt="" fill sizes="12rem" />
        </div>
      )}
      {id !== "cafe" && (
        <div className={`${styles.oval} frame`}>
          <Image src={id === "salon" ? "/images/hair-colour.jpg" : "/images/makeup.jpg"} alt="" fill sizes="9rem" />
        </div>
      )}
    </div>
  );
}

export default function SubscriptionPage() {
  return (
    <>
      <section className={`${styles.top} dark`}>
        <div className="wrap">
          <div className={`${styles.head} enter`}>
            <h1 className="display">Make it a ritual.</h1>
            <p className="lede">
              Six months of the café, the salon, or both. Taken together, they cost less.
            </p>
          </div>

          <ul className={styles.plans}>
            {plans.map((p, i) => (
              <li
                key={p.id}
                className={`${styles.plan} enter`}
                data-plan={p.id}
                style={{ "--i": i + 1 } as React.CSSProperties}
              >
                <Shapes id={p.id} />
                <h2 className={styles.name}>{p.name}</h2>
                <p className={styles.summary}>{p.summary}</p>
                <p className={styles.price}>
                  <span>{rupees(p.price)}</span> for {period}
                </p>
                <ul className={styles.includes}>
                  {p.includes.map((x) => (
                    <li key={x.text}>
                      {x.label && <span className={styles.label}>{x.label}</span>}
                      {x.text}
                    </li>
                  ))}
                </ul>
                <a
                  className={`btn ${p.id === "both" ? "btn-solid" : ""}`}
                  href={whatsappUrl(p.venue, joinMessage(p))}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon />
                  Subscribe
                  <span className="sr-only"> to {p.name} (opens WhatsApp in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className={`${styles.split} wrap`}>
          <h2 className="title reveal">How it works</h2>
          <ol className={styles.steps}>
            {steps.map((s) => (
              <li key={s.title} className="reveal">
                <h3 className="subtitle">{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${styles.rules} section`}>
        <div className={`${styles.split} wrap`}>
          <h2 className="title reveal">Good to know</h2>
          <dl>
            {rules.map((r) => (
              <div key={r.title} className="reveal">
                <dt className="subtitle">{r.title}</dt>
                <dd>{r.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}

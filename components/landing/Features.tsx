import Icon, { type IconName } from "../Icon";
import styles from "./Features.module.css";

type Feature = { icon: IconName | "money"; tone: string; title: string; text: string };

const features: Feature[] = [
  { icon: "heart", tone: "tone-indigo", title: "Wishlists for every occasion", text: "Build a list in seconds with a link from any store. Add a note, a photo and a price." },
  { icon: "people", tone: "tone-yellow", title: "See what friends want", text: "Browse your friends’ wishes, save ideas and stop guessing." },
  { icon: "calendar", tone: "tone-pink", title: "Never miss a birthday", text: "Get a heads-up before every occasion, with their wishlist one tap away." },
  { icon: "checkCircle", tone: "tone-green", title: "Chip in together", text: "Friends pay in full or chip in. Watch each wish fill up as you confirm the payments." },
  { icon: "gift", tone: "tone-violet", title: "Gift someone", text: "Open a mystery box and we pick someone to surprise. Send a gift or money." },
  { icon: "money", tone: "tone-amber", title: "Prices in $, £ and ₦", text: "Add an estimated price in dollars and see pounds and naira right underneath." },
];

export default function Features() {
  return (
    <section className={`band ${styles.features}`} id="features" aria-labelledby="features-title">
      <div className="wrap">
        <div className="section-head">
          <span className="badge badge--indigo">What we offer</span>
          <h2 className="display" id="features-title">Everything you need to give better gifts</h2>
          <p>From wishlists to surprise gifts, here’s what you can do.</p>
        </div>
        <ul className={styles.grid}>
          {features.map((f) => (
            <li key={f.title} className={styles.card}>
              <span className={`${styles.disc} ${f.tone}`}>
                {f.icon === "money" ? <span className={styles.money} aria-hidden="true">$£₦</span> : <Icon name={f.icon} />}
              </span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import type { ReactNode } from "react";
import styles from "./Features.module.css";

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

const features: { icon: ReactNode; tone: string; title: string; text: string }[] = [
  {
    icon: icon("M12 20s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 10c0 5.65-7 10-7 10z"),
    tone: "tone-indigo",
    title: "Wishlists for every occasion",
    text: "Birthday, Christmas, wedding. Add a note, a photo and a price to each wish.",
  },
  {
    icon: icon("M12 15V4m0 0L8 8m4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"),
    tone: "tone-yellow",
    title: "Add a wish from any app",
    text: "See something in a shop’s app or site? Share it to Wiftly and it lands on your list.",
  },
  {
    icon: icon("M3 10h18M5 10v8m4-8v8m6-8v8m4-8v8M3 20h18M12 3l9 5H3l9-5z"),
    tone: "tone-green",
    title: "Paid straight to you",
    text: "Friends send money to your bank account in naira, pounds or dollars. Wiftly never holds it.",
  },
  {
    icon: icon("M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z"),
    tone: "tone-pink",
    title: "Reserve a gift",
    text: "A friend can reserve a wish and buy it themselves, so nobody gets you the same thing twice.",
  },
  {
    icon: icon("M8 3v3m8-3v3M4 9h16M5 6h14v14H5z"),
    tone: "tone-violet",
    title: "Never miss a birthday",
    text: "A countdown to every occasion and a heads-up before your friends’ big days.",
  },
  {
    icon: icon("M5 5h14v10H9l-4 4V5z"),
    tone: "tone-amber",
    title: "Chat and say thanks",
    text: "Message friends, drop a wish into the chat, and thank them when a gift lands.",
  },
];

export default function Features() {
  return (
    <section className={styles.features} id="features" aria-labelledby="features-title">
      <div className="wrap">
        <div className="section-head">
          <span className="badge badge--indigo">What you can do</span>
          <h2 className="display" id="features-title">Everything for giving better gifts</h2>
          <p>From your first wishlist to the gift arriving.</p>
        </div>
        <ul className={styles.grid}>
          {features.map((f) => (
            <li key={f.title} className={styles.card}>
              <span className={`${styles.disc} ${f.tone}`}>{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

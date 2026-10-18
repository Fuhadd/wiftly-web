import type { ReactNode } from "react";
import { site } from "@/lib/site";
import styles from "./Faq.module.css";

const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "How do I add a gift to my wishlist?",
    answer: "Paste a link from any store or type the item’s name, then add a note, a photo and an estimated price.",
  },
  {
    question: "What currency are prices shown in?",
    answer: "You add an estimated price in US dollars, and the app shows the amount in pounds and naira right underneath.",
  },
  {
    question: "Will I get two of the same gift?",
    answer: "No. When a friend picks a gift, they reserve it quietly so nobody else buys the same one. You see how many gifts are taken, never which.",
  },
  {
    question: "How does the monthly draw work?",
    answer: (
      <>
        It’s free to enter. Every month we pick one winner at random and grant one wish from their wishlist.{" "}
        <a href={site.links.drawRules}>Read the draw rules</a>.
      </>
    ),
  },
  {
    question: "Can I send money instead of a gift?",
    answer: "Yes. With Gift someone, you can send a gift from their wishlist or send money in naira with a message.",
  },
];

export default function Faq() {
  return (
    <section className={`band ${styles.faq}`} id="faq" aria-labelledby="faq-title">
      <div className="wrap">
        <h2 className={`display ${styles.title}`} id="faq-title">Questions, answered</h2>
        <div className={styles.list}>
          {faqs.map((item, i) => (
            <details key={item.question} className={styles.item} open={i === 0}>
              <summary className={styles.question}>
                {item.question}
                <span className={styles.icon} aria-hidden="true" />
              </summary>
              <p className={styles.answer}>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

import styles from "./Faq.module.css";

const faqs = [
  {
    question: "How do friends pay for a gift?",
    answer: "One friend can cover the whole gift or several can chip in. They pay from their bank app straight to your account, then mark it as sent. You confirm each payment. Wiftly never holds the money.",
  },
  {
    question: "How do I add a gift to my wishlist?",
    answer: "Share a product from any shop’s app or website to Wiftly, paste a link, or type what you want. Then add a note, a photo and a price.",
  },
  {
    question: "What currency are prices shown in?",
    answer: "Prices are set in US dollars, with the rough amount in naira and pounds underneath. Friends send money in the currency of the bank account you added. Wiftly doesn’t convert anything.",
  },
  {
    question: "Will two friends pay for the same thing?",
    answer: "Each wish shows what’s already covered, including money on its way, and asks only for what’s left. A reserved wish is locked, so nobody else can pay for it or reserve it.",
  },
  {
    question: "Can a friend buy the gift themselves?",
    answer: "Yes. They can reserve the wish so it shows as reserved to everyone else, buy it, then mark it bought. They choose whether you see it was them.",
  },
  {
    question: "Can I send money without a wish?",
    answer: "Yes. With Gift someone, you can send money straight to a friend’s bank account, no wish needed.",
  },
];

export default function Faq() {
  return (
    <section className={styles.faq} id="faq" aria-labelledby="faq-title">
      <div className="wrap">
        <div className="section-head">
          <span className="badge badge--indigo">FAQ</span>
          <h2 className="display" id="faq-title">Questions, answered</h2>
        </div>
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

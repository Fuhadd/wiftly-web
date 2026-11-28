import styles from "./Money.module.css";

const steps = [
  { title: "Add your bank account", text: "In naira, pounds or dollars. Friends see it only when they pay." },
  { title: "A friend sends the money", text: "From their own banking app, then taps that they have sent it." },
  { title: "You confirm it arrived", text: "The wish fills up, and everyone can see what is covered." },
];

export default function Money() {
  return (
    <section className={styles.money} aria-labelledby="money-title">
      <div className="wrap">
        <div className="section-head">
          <span className="badge badge--dark">Your money, your bank</span>
          <h2 className={`display ${styles.title}`} id="money-title">Wiftly never holds the money</h2>
          <p className={styles.sub}>Gifts go from your friend’s bank to yours. We only keep track.</p>
        </div>
        <ol className={styles.steps}>
          {steps.map((step, i) => (
            <li key={step.title} className={styles.card}>
              <span className={styles.step}>Step {i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

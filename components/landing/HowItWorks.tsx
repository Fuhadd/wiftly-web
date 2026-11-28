import PhoneShot from "./PhoneShot";
import styles from "./HowItWorks.module.css";

const steps = [
  {
    title: "Make your wishlist",
    text: "Add what you would love from any shop.",
    src: "/screens/create.png",
    alt: "Adding a wish in the Wiftly app",
  },
  {
    title: "Share one link",
    text: "Friends open it in a browser. No app needed to look.",
    src: "/screens/share.png",
    alt: "Sharing a Christmas wishlist with a countdown card",
  },
  {
    title: "Get what you want",
    text: "They pay you directly or reserve it. You confirm.",
    src: "/screens/wish.png",
    alt: "A friend choosing to send money or buy the wish themselves",
  },
];

export default function HowItWorks() {
  return (
    <section className={styles.how} id="how-it-works" aria-labelledby="how-title">
      <div className="wrap">
        <div className="section-head">
          <span className={`badge ${styles.badge}`}>How it works</span>
          <h2 className="display" id="how-title">Three steps to the right gift</h2>
        </div>
        <ol className={styles.steps}>
          {steps.map((step, i) => (
            <li key={step.title} className={styles.step}>
              <div className={styles.card}>
                <span className={styles.number}>{i + 1}</span>
                <PhoneShot className={styles.phone} src={step.src} alt={step.alt} crop />
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

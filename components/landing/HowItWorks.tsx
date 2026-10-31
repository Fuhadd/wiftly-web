import Icon, { type IconName } from "../Icon";
import styles from "./HowItWorks.module.css";

type Step = { icon: IconName; tone: string; numberColor: string; title: string; text: string };

const steps: Step[] = [
  { icon: "heart", tone: "tone-indigo", numberColor: "#6366F1", title: "Make your wishlist", text: "Add what you’d love from any store, with a note, photo and price." },
  { icon: "people", tone: "tone-yellow", numberColor: "#A16207", title: "Share it with friends", text: "Friends see your wishes and get a reminder before your birthday." },
  { icon: "checkCircle", tone: "tone-green", numberColor: "#15803D", title: "Get gifts you’ll love", text: "Friends pay for a gift or chip in together, straight to your bank. You confirm each payment." },
];

export default function HowItWorks() {
  return (
    <section className={`band ${styles.how}`} id="how-it-works" aria-labelledby="how-title">
      <div className="wrap">
        <div className="section-head">
          <span className="badge badge--cream">How it works</span>
          <h2 className="display" id="how-title">Gift-giving, made simple</h2>
        </div>
        <ol className={styles.steps}>
          {steps.map((step, i) => (
            <li key={step.title}>
              <div className={`${styles.art} ${step.tone}`}>
                <span className={styles.disc}>
                  <Icon name={step.icon} />
                </span>
                <span className={styles.number} style={{ background: step.numberColor }} aria-hidden="true">
                  {i + 1}
                </span>
              </div>
              <h3>
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

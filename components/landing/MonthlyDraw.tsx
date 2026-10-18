import Icon from "../Icon";
import Confetti from "../Confetti";
import Countdown from "./Countdown";
import { site } from "@/lib/site";
import split from "./Split.module.css";
import styles from "./MonthlyDraw.module.css";

const chips = ["Free to enter", "One winner a month", "One wish granted"];
const bars = [[0, 3], [7, 2], [12, 5], [21, 2], [26, 4], [34, 2], [39, 6], [49, 2], [54, 3], [61, 5], [70, 2], [75, 4], [83, 2], [88, 6], [98, 3], [104, 2]];

export default function MonthlyDraw() {
  return (
    <section className={`band ${styles.draw}`} id="monthly-draw" aria-labelledby="draw-title">
      <Confetti kind="dot" x="7%" y="13%" color="#6366F1" />
      <Confetti kind="plus" x="48%" y="12%" color="#FFFFFF" hideOnSmall />
      <Confetti kind="dot" x="95%" y="13%" color="#6366F1" />
      <Confetti kind="wave" x="89%" y="80%" color="#FFFFFF" hideOnSmall />

      <div className={`wrap ${split.split} ${split.wideCopy}`}>
        <div className={split.copy}>
          <span className="badge badge--dark">
            <Icon name="gift" />
            Monthly draw
          </span>
          <h2 className="display" id="draw-title">
            Win a wish <span className={`squiggle ${styles.highlight}`}>come true</span>, every month.
          </h2>
          <p className={`${split.sub} ${styles.muted}`}>
            It’s free to join. Every month we pick one winner at random and grant one wish from their list.
          </p>
          <ul className={styles.chips}>
            {chips.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
          <a className={`btn btn--dark ${styles.action}`} href={site.links.download}>
            Join the draw
            <Icon name="arrow" />
          </a>
          <p className={styles.terms}>
            Terms apply. <a href={site.links.drawRules}>Read the draw rules</a>.
          </p>
        </div>

        <div className={`${split.art} ${styles.art}`}>
          <div className={styles.ticket} aria-hidden="true">
            <div className={styles.ticketTop}>
              <div>
                <span className={styles.kicker}>MONTHLY DRAW</span>
                <span className={styles.ticketTitle}>Win a wish</span>
              </div>
              <span className={styles.free}>Free</span>
            </div>
            <div className={styles.tear} />
            <div className={styles.ticketBottom}>
              <div>
                <span className={styles.entryLabel}>Entry no.</span>
                <span className={styles.entryNumber}>#1285</span>
              </div>
              <svg className={styles.barcode} viewBox="0 0 106 40">
                {bars.map(([x, w]) => (
                  <rect key={x} x={x} width={w} height="40" fill="#2B2B30" />
                ))}
              </svg>
            </div>
          </div>
          <Countdown />
        </div>
      </div>
    </section>
  );
}

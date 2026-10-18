import Icon from "../Icon";
import Confetti from "../Confetti";
import { site } from "@/lib/site";
import styles from "./FinalCta.module.css";

export default function FinalCta() {
  return (
    <section className={`band ${styles.cta}`} aria-labelledby="cta-title">
      <Confetti kind="dot" x="14%" y="22%" color="#FACC15" />
      <Confetti kind="plus" x="85%" y="22%" color="#FFFFFF" hideOnSmall />
      <Confetti kind="wave" x="10%" y="80%" color="#FFFFFF" hideOnSmall />
      <div className={styles.ring} aria-hidden="true" />
      <div className="wrap">
        <h2 className={styles.title} id="cta-title">Ready to give better gifts?</h2>
        <p className={styles.text}>Make your first wishlist in a minute.</p>
        <a className={`btn btn--yellow ${styles.action}`} href={site.links.download}>
          Get the app
          <Icon name="arrow" />
        </a>
      </div>
    </section>
  );
}

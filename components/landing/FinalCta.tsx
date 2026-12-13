import StoreButtons from "./StoreButtons";
import styles from "./FinalCta.module.css";

export default function FinalCta() {
  return (
    <section className={styles.cta} id="get-the-app" aria-labelledby="cta-title">
      <div className={styles.ring} aria-hidden="true" />
      <div className="wrap">
        <h2 className={styles.title} id="cta-title">Ready to give better gifts?</h2>
        <p className={styles.text}>Make your first wishlist in a minute.</p>
        <StoreButtons className={styles.stores} />
      </div>
    </section>
  );
}

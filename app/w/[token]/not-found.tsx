import Brand from "@/components/Brand";
import Icon from "@/components/Icon";
import { site } from "@/lib/site";
import styles from "./page.module.css";

export default function WishlistNotFound() {
  return (
    <header className={`${styles.hero} ${styles.missing}`}>
      <div className={styles.ring} aria-hidden="true" />
      <div className="wrap">
        <nav className={styles.nav} aria-label="Main">
          <Brand />
        </nav>
        <div className={styles.missingBody}>
          <h1 className={styles.title}>This wishlist isn’t available</h1>
          <p className={styles.by}>
            The link may be wrong, or its owner has made the list private. Ask them to share it again.
          </p>
          <div className={styles.ctaActions}>
            <a className="btn btn--yellow" href={site.links.download}>
              Get the app
              <Icon name="arrow" />
            </a>
            <a className="btn btn--ghost" href="/">
              About Wiftly
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

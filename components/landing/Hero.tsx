import Nav from "../Nav";
import Icon from "../Icon";
import PhoneShot from "./PhoneShot";
import StoreButtons from "./StoreButtons";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <header className={styles.hero} id="top">
      <div className="wrap">
        <Nav />
        <div className={styles.grid}>
          <div className={styles.copy}>
            <span className="badge badge--yellow">
              <Icon name="gift" />
              Free wishlist app
            </span>
            <h1 className={styles.title}>
              <span>Gifts people</span>
              <span className={styles.highlight}>actually want.</span>
            </h1>
            <svg className={styles.wave} viewBox="0 0 320 16" aria-hidden="true">
              <path d="M2 10c26-8 52-8 78 0s52 8 78 0 52-8 78 0 52 8 82-2" fill="none" stroke="#FACC15" strokeWidth="5" strokeLinecap="round" />
            </svg>
            <p className={styles.lead}>
              Make a wishlist, share one link, and let friends pay you directly or reserve a gift. No more guessing.
            </p>
            <StoreButtons className={styles.stores} />
            <p className={styles.note}>Add wishes from any shop · Get gifted in ₦, £ or $</p>
          </div>

          <div className={styles.art}>
            <div className={styles.circle} aria-hidden="true" />
            <PhoneShot
              className={styles.phone}
              src="/screens/home.png"
              alt="The Wiftly app home screen: a Christmas wishlist 27 days away and friends’ wishes"
              priority
            />
            <div className={`${styles.float} ${styles.floatA}`}>
              <span className={`${styles.floatIcon} tone-indigo`}><Icon name="calendar" /></span>
              <span className={styles.floatText}>
                <b>Sarah’s birthday</b>
                <span>In 5 days · 4 wishes left</span>
              </span>
            </div>
            <div className={`${styles.float} ${styles.floatB}`}>
              <span className={`${styles.floatIcon} tone-green`}><Icon name="check" /></span>
              <span className={styles.floatText}>
                <b>Tolu sent ₦20,000</b>
                <span>Confirm it arrived</span>
              </span>
            </div>
            <div className={`${styles.float} ${styles.floatC}`}>
              <span className={`${styles.floatIcon} tone-amber`}><Icon name="lock" /></span>
              <span className={styles.floatText}>
                <b>AirPods Pro reserved</b>
                <span>Someone is getting this</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

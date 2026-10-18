import Nav from "../Nav";
import Icon from "../Icon";
import Confetti from "../Confetti";
import { site } from "@/lib/site";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <header className={styles.hero} id="top">
      <Confetti kind="dot" x="46%" y="15%" color="#FACC15" />
      <Confetti kind="plus" x="95%" y="14%" color="#FFFFFF" />
      <Confetti kind="dot" x="92%" y="78%" color="#FFFFFF" />
      <Confetti kind="wave" x="51%" y="88%" color="#FACC15" hideOnSmall />
      <Confetti kind="plus" x="45%" y="85%" color="#FFFFFF" hideOnSmall />
      <Confetti kind="dot" x="97%" y="54%" color="#FACC15" hideOnSmall />

      <div className="wrap wrap--wide">
        <Nav />
        <div className={styles.grid}>
          <div className={styles.copy}>
            <span className="badge badge--yellow">
              <Icon name="gift" />
              New · Free monthly draw is live
            </span>
            <h1 className={styles.title}>
              <span>Gifts people</span>
              <span>
                <span className={`squiggle ${styles.highlight}`}>actually want.</span>
              </span>
            </h1>
            <p className={styles.lead}>
              Make a wishlist, share it with friends, and get gifts you’ll love. No more guessing.
            </p>
            <div className={styles.actions}>
              <a className="btn btn--yellow" href={site.links.download}>
                Get the app
                <Icon name="arrow" />
              </a>
              <a className="btn btn--ghost" href="#how-it-works">
                See how it works
              </a>
            </div>
            <p className={styles.note}>Add wishes from any store · Prices in $, £ and ₦</p>
          </div>
          <HeroArt />
        </div>
      </div>
    </header>
  );
}

/** The phone mockup with floating cards. Drawn on a fixed grid and scaled to fit. */
function HeroArt() {
  return (
    <div
      className={styles.art}
      role="img"
      aria-label={`${site.name} on a phone: a Birthday 2026 wishlist with 5 of 8 wishes reserved, a reminder that Sarah’s birthday is in 5 days, and AirPods Pro priced at $249, about £184 or ₦338,640.`}
    >
      <div className={styles.ring} />
      <div className={styles.phone}>
        <div className={styles.screen}>
          <div className={styles.appTop}>
            <span className={styles.avatar}>AO</span>
            <span className={styles.greeting}>Hi, Amaka</span>
            <span className={styles.bell} />
          </div>
          <div className={styles.search}>
            <Icon name="search" />
            <span>Search gifts, lists, friends...</span>
          </div>
          <div className={styles.event}>
            <span className={styles.date}>
              <span className={styles.month}>OCT</span>
              <span className={styles.day}>23</span>
            </span>
            <span className={styles.eventText}>
              <b>Sarah’s Birthday</b>
              <span>In 5 days · 4 wishes left</span>
            </span>
          </div>
          <div className={styles.appHeading}>My wishlists</div>
          <div className={styles.wishlist}>
            <b>Birthday 2026</b>
            <span>5 of 8 wishes reserved</span>
            <div className={styles.bar}>
              <i />
            </div>
          </div>
          <div className={styles.appHeading}>Friends’ wishes</div>
          <div className={styles.product}>
            <div className={styles.productImage}>
              <Icon name="bag" />
            </div>
            <div className={styles.productRow}>
              <span>Apple AirPods Pro</span>
              <b>$249</b>
            </div>
          </div>
        </div>
      </div>

      <div className={`${styles.float} ${styles.floatA}`}>
        <span className={styles.floatIcon}>
          <Icon name="calendar" />
        </span>
        <span className={styles.floatText}>
          <b>Sarah’s birthday</b>
          <span>In 5 days · 4 wishes left</span>
        </span>
      </div>
      <div className={`${styles.float} ${styles.floatB}`}>
        <span className={`${styles.floatIcon} ${styles.floatIconOk}`}>
          <Icon name="checkCircle" />
        </span>
        <span className={styles.floatText}>
          <b>A friend reserved one</b>
          <span>No double gifts</span>
        </span>
      </div>
      <div className={`${styles.float} ${styles.floatC}`}>
        <span className={styles.priceName}>Apple AirPods Pro</span>
        <span className={styles.price}>$249</span>
        <span className={styles.priceConverted}>≈ £184 · ₦338,640</span>
      </div>
    </div>
  );
}

import Icon from "../Icon";
import styles from "./GiftSomeone.module.css";

const points = ["We pick someone for you", "Grant one of their wishes", "Or send money to their bank account"];

export default function GiftSomeone() {
  return (
    <section className={styles.gift} id="gift-someone" aria-labelledby="gift-title">
      <div className={`wrap ${styles.split}`}>
        <div className={styles.art}>
          <svg viewBox="0 0 520 440" role="img" aria-label="Three wrapped mystery boxes">
            <circle cx="60" cy="70" r="6" fill="#FACC15" />
            <path d="M452 80h16M460 72v16" stroke="#6366F1" strokeWidth="4" strokeLinecap="round" fill="none" />
            <circle cx="470" cy="380" r="5" fill="#FACC15" />
            <path d="M54 370h12M60 364v12" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" fill="none" />
            <svg x="10" y="60" width="500" height="358" viewBox="0 0 390 280">
              <ellipse cx="78" cy="204" rx="50" ry="7" fill="#000" fillOpacity=".3" />
              <g transform="translate(22 70) rotate(-7 56 66)">
                <rect x="8" y="52" width="96" height="76" rx="14" fill="#6366F1" />
                <rect x="2" y="34" width="108" height="28" rx="10" fill="#818CF8" />
                <rect x="48" y="34" width="16" height="94" rx="3" fill="#FACC15" />
                <ellipse cx="40" cy="24" rx="18" ry="11" fill="#FACC15" transform="rotate(-25 40 24)" />
                <ellipse cx="72" cy="24" rx="18" ry="11" fill="#FACC15" transform="rotate(25 72 24)" />
                <circle cx="56" cy="30" r="9" fill="#EAB308" />
              </g>
              <ellipse cx="195" cy="164" rx="50" ry="7" fill="#000" fillOpacity=".3" />
              <g transform="translate(139 30)">
                <rect x="8" y="52" width="96" height="76" rx="14" fill="#FACC15" />
                <rect x="2" y="34" width="108" height="28" rx="10" fill="#FDE047" />
                <rect x="48" y="34" width="16" height="94" rx="3" fill="#6366F1" />
                <ellipse cx="40" cy="24" rx="18" ry="11" fill="#6366F1" transform="rotate(-25 40 24)" />
                <ellipse cx="72" cy="24" rx="18" ry="11" fill="#6366F1" transform="rotate(25 72 24)" />
                <circle cx="56" cy="30" r="9" fill="#4F46E5" />
              </g>
              <ellipse cx="312" cy="204" rx="50" ry="7" fill="#000" fillOpacity=".3" />
              <g transform="translate(256 70) rotate(7 56 66)">
                <rect x="8" y="52" width="96" height="76" rx="14" fill="#F9A8D4" />
                <rect x="2" y="34" width="108" height="28" rx="10" fill="#FBCFE8" />
                <rect x="48" y="34" width="16" height="94" rx="3" fill="#FFFFFF" />
                <ellipse cx="40" cy="24" rx="18" ry="11" fill="#FFFFFF" transform="rotate(-25 40 24)" />
                <ellipse cx="72" cy="24" rx="18" ry="11" fill="#FFFFFF" transform="rotate(25 72 24)" />
                <circle cx="56" cy="30" r="9" fill="#E5E7EB" />
              </g>
            </svg>
          </svg>
        </div>
        <div className={styles.copy}>
          <span className="badge badge--yellow">
            <Icon name="gift" />
            Gift someone
          </span>
          <h2 className={styles.title} id="gift-title">Not sure who to surprise? Tap a box.</h2>
          <p className={styles.sub}>Pick a mystery box and we choose a friend for you.</p>
          <ul className="ticks">
            {points.map((point) => (
              <li key={point}>
                <span className="tick"><Icon name="check" /></span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

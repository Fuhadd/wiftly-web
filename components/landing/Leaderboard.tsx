import Icon from "../Icon";
import { site } from "@/lib/site";
import split from "./Split.module.css";
import styles from "./Leaderboard.module.css";

const points = ["Friends and Everyone boards", "Weekly and monthly rankings", "Keep your streak going"];

export default function Leaderboard() {
  return (
    <section className={`band ${styles.leaders}`} id="leaderboard" aria-labelledby="leaders-title">
      <div className={`wrap ${split.split} ${split.artFirst}`}>
        <div className={split.copy}>
          <span className="badge badge--indigo">Top gifters</span>
          <h2 className="display" id="leaders-title">Climb the leaderboard.</h2>
          <p className={`${split.sub} ${styles.muted}`}>
            Every gift moves you up the board. See who’s giving the most among friends, or everyone.
          </p>
          <ul className="ticks">
            {points.map((point) => (
              <li key={point}>
                <span className="tick"><Icon name="check" /></span>
                {point}
              </li>
            ))}
          </ul>
          <a className={`btn btn--indigo ${split.action}`} href={site.links.download}>
            Get the app
            <Icon name="arrow" />
          </a>
        </div>

        <div className={`${split.art} ${styles.podium}`}>
          <svg viewBox="0 0 520 440" role="img" aria-label="Leaderboard podium: Amaka in first place, Joe second, Sarah third">
            <circle cx="40" cy="60" r="6" fill="#FACC15" />
            <circle cx="480" cy="90" r="5" fill="#6366F1" />
            <path d="M63 150h14M70 143v14" stroke="#6366F1" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M443 200h14M450 193v14" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M30 250q8-10 16 0t16 0t16 0" fill="none" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" />
            <circle cx="490" cy="300" r="4" fill="#FACC15" />

            <path d="M60 440V318a18 18 0 0 1 18-18h84a18 18 0 0 1 18 18v122z" fill="#C7D2FE" />
            <path d="M200 440V268a18 18 0 0 1 18-18h84a18 18 0 0 1 18 18v172z" fill="#FACC15" />
            <path d="M340 440V348a18 18 0 0 1 18-18h84a18 18 0 0 1 18 18v92z" fill="#A5B4FC" />
            <g fontWeight="800" textAnchor="middle">
              <text x="120" y="356" fontSize="48" fill="#4338CA">2</text>
              <text x="260" y="314" fontSize="56" fill="#3F3F46">1</text>
              <text x="400" y="378" fontSize="40" fill="#312E81">3</text>
            </g>

            <circle cx="120" cy="232" r="36" fill="#FFFFFF" />
            <circle cx="120" cy="232" r="32" fill="#DDF4EC" />
            <circle cx="260" cy="146" r="36" fill="#FACC15" />
            <circle cx="260" cy="146" r="32" fill="#FDE8E1" />
            <circle cx="400" cy="272" r="36" fill="#FFFFFF" />
            <circle cx="400" cy="272" r="32" fill="#FCE7F0" />
            <g fontSize="21" fontWeight="700" textAnchor="middle">
              <text x="120" y="239.5" fill="#0F5F4A">JT</text>
              <text x="260" y="153.5" fill="#9A3412">AO</text>
              <text x="400" y="279.5" fill="#9D174D">SA</text>
            </g>
            <g transform="translate(226 76) scale(2.8333)">
              <path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5L3 8z" fill="#FACC15" />
              <rect x="5" y="19" width="14" height="2.5" rx="1.25" fill="#EAB308" />
            </g>
            <g fontSize="15" fontWeight="700" textAnchor="middle" className={styles.names}>
              <text x="120" y="288">Joe</text>
              <text x="260" y="236">Amaka</text>
              <text x="400" y="324">Sarah</text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { site } from "@/lib/site";
import styles from "./Brand.module.css";

export default function Brand() {
  return (
    <Link className={styles.brand} href="/">
      <svg className={styles.mark} viewBox="0 0 1024 1024" aria-hidden="true">
        <rect width="1024" height="1024" rx="230" fill="#FACC15" />
        <g transform="translate(512 528) rotate(-12) scale(1.18)">
          <polygon points="-140,-290 140,-290 210,-220 210,270 -210,270 -210,-220" fill="#fff" stroke="#fff" strokeWidth="44" strokeLinejoin="round" />
          <path d="M-150 -90 L-76 190 L0 40 L76 190 L150 -90" fill="none" stroke="#6366F1" strokeWidth="92" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
      {site.name}
    </Link>
  );
}

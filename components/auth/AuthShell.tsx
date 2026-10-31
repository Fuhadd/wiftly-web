import type { ReactNode } from "react";
import Brand from "../Brand";
import Confetti from "../Confetti";
import styles from "./AuthShell.module.css";

type Props = {
  /** The big headline: a white line, then a yellow word with a wavy underline. */
  title: string;
  highlight: string;
  text: string;
  /** Above the form: a back button, "Step 1 of 2". */
  top?: ReactNode;
  children: ReactNode;
};

/** Log in, sign up and friends: an indigo panel beside the form. */
export default function AuthShell({ title, highlight, text, top, children }: Props) {
  return (
    <div className={styles.page}>
      <aside className={styles.panel}>
        <Confetti kind="wave" x="52%" y="12%" color="#FACC15" />
        <Confetti kind="dot" x="77%" y="16%" color="#FACC15" hideOnSmall />
        <Confetti kind="plus" x="87%" y="27%" color="#FFFFFF" />
        <Confetti kind="dot" x="91%" y="57%" color="#FFFFFF" hideOnSmall />
        <Confetti kind="plus" x="7%" y="70%" color="#FACC15" hideOnSmall />
        <Confetti kind="dot" x="12%" y="86%" color="#FFFFFF" hideOnSmall />
        <div className={styles.ring} aria-hidden="true" />
        <div className={styles.brand}>
          <Brand />
        </div>
        <div className={styles.pitch}>
          <p className={styles.headline}>
            {title}
            <br />
            <span className={styles.highlight}>{highlight}</span>
          </p>
          <p className={styles.text}>{text}</p>
        </div>
      </aside>
      <main className={styles.side}>
        <div className={styles.top}>{top}</div>
        <div className={styles.form}>{children}</div>
      </main>
    </div>
  );
}

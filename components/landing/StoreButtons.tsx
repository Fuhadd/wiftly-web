import type { ReactNode } from "react";
import { appStoreLive, site } from "@/lib/site";
import styles from "./StoreButtons.module.css";

/** App Store and Google Play buttons. */
export default function StoreButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`${styles.row} ${className}`}>
      <AppStoreLink>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.19-1.72-1.36-.14-2.65.8-3.34.8-.69 0-1.75-.78-2.88-.76-1.48.02-2.85.86-3.61 2.19-1.54 2.67-.39 6.62 1.11 8.79.73 1.06 1.6 2.25 2.75 2.2 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.71.71 2.88.69 1.19-.02 1.94-1.08 2.67-2.14.84-1.23 1.19-2.42 1.21-2.48-.03-.01-2.32-.89-2.33-3.55zM14.18 6.13c.61-.74 1.02-1.76.91-2.78-.88.04-1.94.59-2.57 1.32-.56.65-1.06 1.69-.93 2.69.98.08 1.98-.5 2.59-1.23z" fill="currentColor" />
        </svg>
        <span>
          <small>{appStoreLive ? "Download on the" : "Coming soon to the"}</small>
          <b>App Store</b>
        </span>
      </AppStoreLink>
      <a className={styles.store} href={site.app.googlePlay} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4.2 2.6c-.2.2-.3.5-.3.9v17c0 .4.1.7.3.9l9.5-9.4L4.2 2.6z" fill="#34D399" />
          <path d="M16.9 15.2 13.7 12l3.2-3.2 3.8 2.2c1.1.6 1.1 1.6 0 2.2l-3.8 2z" fill="#FACC15" />
          <path d="M16.9 15.2 13.7 12l-9.5 9.4c.4.4.9.4 1.6.1l11.1-6.3z" fill="#F87171" />
          <path d="M16.9 8.8 5.8 2.5c-.7-.4-1.2-.3-1.6.1l9.5 9.4 3.2-3.2z" fill="#60A5FA" />
        </svg>
        <span>
          <small>Get it on</small>
          <b>Google Play</b>
        </span>
      </a>
    </div>
  );
}

/** A link once the iOS app is live; until then a dimmed, unclickable badge. */
function AppStoreLink({ children }: { children: ReactNode }) {
  if (appStoreLive) {
    return (
      <a className={styles.store} href={site.app.appStore}>
        {children}
      </a>
    );
  }
  return (
    <span className={`${styles.store} ${styles.soon}`} aria-disabled="true">
      {children}
    </span>
  );
}

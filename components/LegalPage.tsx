import type { ReactNode } from "react";
import Brand from "./Brand";
import Footer from "./Footer";
import { site } from "@/lib/site";
import styles from "./LegalPage.module.css";

/** A plain reading page for the privacy policy and terms. */
export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <header className={styles.header}>
        <div className="wrap">
          <Brand />
        </div>
      </header>
      {/* The site's body is dark, so the reading area needs its own light surface. */}
      <div className={styles.page}>
        <main className={`wrap ${styles.main}`}>
          <article className={styles.article}>
            <h1>{title}</h1>
            <p className={styles.updated}>Last updated {site.legalUpdated}</p>
            {children}
          </article>
        </main>
      </div>
      <Footer />
    </>
  );
}

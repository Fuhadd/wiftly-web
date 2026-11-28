import Brand from "./Brand";
import { homeSections } from "./navLinks";
import { site } from "@/lib/site";
import styles from "./Nav.module.css";

const links = [...homeSections, { label: "FAQ", href: "/#faq" }];

/** Logo, the home page's sections (wide screens only) and Get the app. */
export default function Nav() {
  return (
    <nav className={styles.nav} aria-label="Main">
      <Brand />
      <div className={styles.links}>
        {links.map((link) => (
          <a key={link.href} className={styles.link} href={link.href}>
            {link.label}
          </a>
        ))}
        <a className={styles.pill} href={site.links.download}>
          Get the app
        </a>
      </div>
    </nav>
  );
}

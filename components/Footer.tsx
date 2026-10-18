import Brand from "./Brand";
import { sectionLinks, site } from "@/lib/site";
import styles from "./Footer.module.css";

const columns = [
  { title: "Product", links: sectionLinks },
  {
    title: "Company",
    links: [
      { label: "About", href: site.links.about },
      { label: "Contact", href: site.links.contact },
      { label: "Careers", href: site.links.careers },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: site.links.terms },
      { label: "Privacy", href: site.links.privacy },
      { label: "Draw rules", href: site.links.drawRules },
    ],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <div className={styles.top}>
          <div className={styles.brand}>
            <Brand />
            <p>{site.tagline}</p>
          </div>
          <div className={styles.columns}>
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className={styles.label}>{column.title}</h2>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <p className={styles.bottom}>
          © {new Date().getFullYear()} {site.company}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

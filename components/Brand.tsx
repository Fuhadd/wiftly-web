import Link from "next/link";
import Icon from "./Icon";
import { site } from "@/lib/site";
import styles from "./Brand.module.css";

export default function Brand() {
  return (
    <Link className={styles.brand} href="/">
      <span className={styles.mark}>
        <Icon name="gift" />
      </span>
      {site.name}
    </Link>
  );
}

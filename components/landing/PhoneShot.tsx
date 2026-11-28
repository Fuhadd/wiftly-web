import Image from "next/image";
import styles from "./PhoneShot.module.css";

/** An app screenshot in a simple phone frame. `crop` shows only the top part. */
export default function PhoneShot({ src, alt, crop = false, priority = false, className = "" }: {
  src: string;
  alt: string;
  crop?: boolean;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`${styles.phone} ${crop ? styles.crop : ""} ${className}`}>
      <div className={styles.screen}>
        <Image src={src} alt={alt} width={590} height={1278} sizes="(max-width: 640px) 70vw, 280px" priority={priority} />
      </div>
    </div>
  );
}

import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <span className={styles.logo}>
          뉴스 인 트렌드 <span className={styles.logoEn}>News in Trend</span>
        </span>
      </div>
    </header>
  );
}

import styles from "./ArticleSkeleton.module.css";

const SKELETON_COUNT = 6;

export function ArticleSkeleton() {
  return (
    <>
      {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
        <div className={styles.card} key={i} aria-hidden="true">
          <div className={styles.meta} />
          <div className={styles.title} />
          <div className={styles.titleShort} />
          <div className={styles.line} />
          <div className={styles.line} />
          <div className={styles.lineShort} />
        </div>
      ))}
    </>
  );
}

import styles from "./StatusScreens.module.css";

export function IdleState() {
  return (
    <div className={styles.panel}>
      <p className={styles.heading}>무엇이 궁금하세요?</p>
      <p className={styles.body}>키워드를 검색하거나, 위에서 관심 있는 주제를 선택해보세요.</p>
    </div>
  );
}

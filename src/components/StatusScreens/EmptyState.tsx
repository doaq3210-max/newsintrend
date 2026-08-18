import styles from "./StatusScreens.module.css";

interface EmptyStateProps {
  query: string;
  onClear: () => void;
}

export function EmptyState({ query, onClear }: EmptyStateProps) {
  return (
    <div className={styles.panel}>
      <p className={styles.heading}>&apos;{query}&apos; 검색 결과가 없어요</p>
      <p className={styles.body}>
        철자가 정확한지 확인하거나, 더 짧은 단어로 다시 검색해보세요.
      </p>
      <button type="button" className={styles.action} onClick={onClear}>
        검색어 지우기
      </button>
    </div>
  );
}

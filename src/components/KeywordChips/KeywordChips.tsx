import { POPULAR_KEYWORDS } from "@/lib/constants";
import styles from "./KeywordChips.module.css";

interface KeywordChipsProps {
  currentQuery: string;
  onSelect: (keyword: string) => void;
}

export function KeywordChips({ currentQuery, onSelect }: KeywordChipsProps) {
  return (
    <div className={styles.wrapper}>
      <h2 className={styles.label}>요즘 많이 찾는 주제</h2>
      <div className={styles.scroller}>
        {POPULAR_KEYWORDS.map((keyword, index) => {
          const isActive = keyword === currentQuery.trim();
          return (
            <button
              key={keyword}
              type="button"
              className={styles.chip}
              aria-pressed={isActive}
              data-active={isActive || undefined}
              onClick={() => onSelect(keyword)}
            >
              <span className={styles.rank}>{index + 1}</span>
              {keyword}
            </button>
          );
        })}
      </div>
    </div>
  );
}

import type { SortOption } from "@/lib/types";
import styles from "./SortToggle.module.css";

interface SortToggleProps {
  sort: SortOption;
  disabled: boolean;
  onChange: (sort: SortOption) => void;
}

const OPTIONS: { value: SortOption; label: string }[] = [
  { value: "sim", label: "정확도순" },
  { value: "date", label: "최신순" },
];

export function SortToggle({ sort, disabled, onChange }: SortToggleProps) {
  return (
    <div className={styles.group} role="group" aria-label="정렬 방식">
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          className={styles.button}
          aria-pressed={sort === option.value}
          data-active={sort === option.value || undefined}
          disabled={disabled}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

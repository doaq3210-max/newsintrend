"use client";

import { forwardRef } from "react";
import { MAX_QUERY_LENGTH } from "@/lib/constants";
import styles from "./SearchBar.module.css";

interface SearchBarProps {
  value: string;
  onValueChange: (value: string) => void;
  onSubmit: () => void;
}

export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(function SearchBar(
  { value, onValueChange, onSubmit },
  ref
) {
  return (
    <form
      className={styles.form}
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <input
        ref={ref}
        className={styles.input}
        type="search"
        value={value}
        onChange={(e) => onValueChange(e.target.value.slice(0, MAX_QUERY_LENGTH))}
        maxLength={MAX_QUERY_LENGTH}
        enterKeyHint="search"
        placeholder="궁금한 키워드를 검색해보세요"
        aria-label="뉴스 검색"
      />
      {value.length > 0 && (
        <button
          type="button"
          className={styles.clear}
          onClick={() => onValueChange("")}
          aria-label="검색어 지우기"
        >
          ×
        </button>
      )}
      <button type="submit" className={styles.submit}>
        검색
      </button>
    </form>
  );
});

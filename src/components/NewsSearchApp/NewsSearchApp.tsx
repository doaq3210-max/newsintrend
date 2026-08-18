"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArticleList } from "@/components/ArticleList/ArticleList";
import { KeywordChips } from "@/components/KeywordChips/KeywordChips";
import { SearchBar } from "@/components/SearchBar/SearchBar";
import { SortToggle } from "@/components/SortToggle/SortToggle";
import { EmptyState } from "@/components/StatusScreens/EmptyState";
import { ErrorState } from "@/components/StatusScreens/ErrorState";
import { IdleState } from "@/components/StatusScreens/IdleState";
import { useNewsSearch } from "@/hooks/useNewsSearch";
import { parseUrlState, serializeUrlState } from "@/lib/urlState";
import type { SortOption } from "@/lib/types";
import styles from "./NewsSearchApp.module.css";

export function NewsSearchApp() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const inputRef = useRef<HTMLInputElement>(null);
  const hasRestoredFromUrl = useRef(false);

  const [inputValue, setInputValue] = useState("");
  const {
    status,
    articles,
    hasMore,
    total,
    errorCode,
    committed,
    commitSearch,
    loadMore,
    reset,
  } = useNewsSearch();

  const sort: SortOption = committed?.sort ?? "sim";

  const runCommit = useCallback(
    (query: string, nextSort: SortOption) => {
      const trimmed = query.trim();
      if (!trimmed) {
        inputRef.current?.focus();
        return;
      }
      const didCommit = commitSearch(trimmed, nextSort);
      if (didCommit) {
        router.replace(`${pathname}${serializeUrlState({ query: trimmed, sort: nextSort })}`, {
          scroll: false,
        });
      }
    },
    [commitSearch, pathname, router]
  );

  // Restore query/sort from URL on first mount (share/refresh support).
  useEffect(() => {
    if (hasRestoredFromUrl.current) return;
    hasRestoredFromUrl.current = true;

    const restored = parseUrlState(searchParams);
    if (restored) {
      setInputValue(restored.query);
      commitSearch(restored.query, restored.sort);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Global "/" shortcut focuses the search input.
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "/") return;
      const target = event.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);
      if (isEditable) return;
      event.preventDefault();
      inputRef.current?.focus();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  function handleSubmit() {
    runCommit(inputValue, sort);
  }

  function handleChipSelect(keyword: string) {
    setInputValue(keyword);
    runCommit(keyword, sort);
  }

  function handleSortChange(nextSort: SortOption) {
    if (!committed) return;
    runCommit(committed.query, nextSort);
  }

  function handleRetry() {
    if (committed) runCommit(committed.query, committed.sort);
  }

  function handleClear() {
    setInputValue("");
    reset();
    router.replace(pathname, { scroll: false });
    inputRef.current?.focus();
  }

  const showResultBar =
    committed !== null &&
    (status === "loading" || status === "loading-more" || status === "success");
  const showCount = status === "success" || status === "loading-more";

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.tagline}>지금 흐름 안에 있는 뉴스를 검색해보세요</p>
        <SearchBar ref={inputRef} value={inputValue} onValueChange={setInputValue} onSubmit={handleSubmit} />
        <KeywordChips currentQuery={committed?.query ?? ""} onSelect={handleChipSelect} />
      </section>

      <section className={styles.results}>
        {status === "idle" && <IdleState />}

        {status === "empty" && (
          <EmptyState query={committed?.query ?? inputValue} onClear={handleClear} />
        )}

        {status === "error" && errorCode && (
          <ErrorState errorCode={errorCode} onRetry={handleRetry} />
        )}

        {(status === "loading" ||
          status === "loading-more" ||
          status === "success") && (
          <>
            {showResultBar && (
              <div className={styles.resultBar}>
                <span className={styles.count}>
                  {showCount ? `총 ${total.toLocaleString()}건` : " "}
                </span>
                <SortToggle
                  sort={sort}
                  disabled={status === "loading" || status === "loading-more"}
                  onChange={handleSortChange}
                />
              </div>
            )}
            <ArticleList status={status} articles={articles} hasMore={hasMore} onLoadMore={loadMore} />
          </>
        )}
      </section>
    </div>
  );
}

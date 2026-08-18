"use client";

import { useCallback, useRef, useState } from "react";
import { REQUEST_TIMEOUT_MS } from "@/lib/constants";
import type { Article, ErrorCode, NewsApiResponse, SearchStatus, SortOption } from "@/lib/types";

interface CommittedSearch {
  query: string;
  sort: SortOption;
}

interface NewsSearchState {
  status: SearchStatus;
  articles: Article[];
  hasMore: boolean;
  total: number;
  errorCode: ErrorCode | null;
  committed: CommittedSearch | null;
  page: number;
}

const initialState: NewsSearchState = {
  status: "idle",
  articles: [],
  hasMore: false,
  total: 0,
  errorCode: null,
  committed: null,
  page: 1,
};

export function useNewsSearch() {
  const [state, setState] = useState<NewsSearchState>(initialState);
  const abortRef = useRef<AbortController | null>(null);

  const fetchPage = useCallback(
    async (query: string, sort: SortOption, page: number, append: boolean, force: boolean) => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;
      const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

      setState((prev) => ({
        ...prev,
        status: append ? "loading-more" : "loading",
        errorCode: null,
      }));

      const params = new URLSearchParams({ query, sort, page: String(page) });
      if (force) params.set("force", "1");

      try {
        const res = await fetch(`/api/news?${params.toString()}`, {
          signal: controller.signal,
        });
        const data: NewsApiResponse = await res.json();

        if (abortRef.current !== controller) return; // superseded by a newer request

        if (!data.ok) {
          setState((prev) => ({ ...prev, status: "error", errorCode: data.code }));
          return;
        }

        setState((prev) => {
          const base = append ? prev.articles : [];
          const seenIds = new Set(base.map((a) => a.id));
          const deduped = data.items.filter((item) => {
            if (seenIds.has(item.id)) return false;
            seenIds.add(item.id);
            return true;
          });
          const nextArticles = [...base, ...deduped];
          return {
            ...prev,
            status: nextArticles.length === 0 ? "empty" : "success",
            articles: nextArticles,
            hasMore: data.hasMore,
            total: data.total,
            errorCode: null,
            committed: { query, sort },
            page,
          };
        });
      } catch {
        if (abortRef.current !== controller) return; // superseded by a newer request
        setState((prev) => ({ ...prev, status: "error", errorCode: "NETWORK_ERROR" }));
      } finally {
        clearTimeout(timeoutId);
      }
    },
    []
  );

  const commitSearch = useCallback(
    (query: string, sort: SortOption) => {
      const trimmed = query.trim();
      if (!trimmed) return false;

      const isSameSearch = state.committed?.query === trimmed && state.committed?.sort === sort;
      fetchPage(trimmed, sort, 1, false, isSameSearch);
      return true;
    },
    [state.committed, fetchPage]
  );

  const loadMore = useCallback(() => {
    if (!state.committed) return;
    if (state.status === "loading" || state.status === "loading-more") return;
    fetchPage(state.committed.query, state.committed.sort, state.page + 1, true, false);
  }, [state.committed, state.status, state.page, fetchPage]);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setState(initialState);
  }, []);

  return {
    status: state.status,
    articles: state.articles,
    hasMore: state.hasMore,
    total: state.total,
    errorCode: state.errorCode,
    committed: state.committed,
    commitSearch,
    loadMore,
    reset,
  };
}

export type SortOption = "sim" | "date";

export type SearchStatus =
  | "idle"
  | "loading"
  | "loading-more"
  | "success"
  | "empty"
  | "error";

export type ErrorCode =
  | "CONFIG_MISSING"
  | "AUTH_FAILED"
  | "RATE_LIMITED"
  | "NETWORK_ERROR"
  | "UPSTREAM_ERROR";

export interface Article {
  id: string;
  title: string;
  description: string;
  link: string;
  originallink: string;
  source: string;
  pubDateISO: string | null;
}

export interface NewsApiSuccess {
  ok: true;
  items: Article[];
  total: number;
  hasMore: boolean;
}

export interface NewsApiFailure {
  ok: false;
  code: ErrorCode;
}

export type NewsApiResponse = NewsApiSuccess | NewsApiFailure;

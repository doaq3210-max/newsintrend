import type { SortOption } from "@/lib/types";

export interface CommittedSearch {
  query: string;
  sort: SortOption;
}

export function parseUrlState(params: URLSearchParams): CommittedSearch | null {
  const query = params.get("q")?.trim();
  if (!query) return null;
  const sort: SortOption = params.get("sort") === "date" ? "date" : "sim";
  return { query, sort };
}

export function serializeUrlState({ query, sort }: CommittedSearch): string {
  const params = new URLSearchParams();
  params.set("q", query);
  params.set("sort", sort);
  return `/?${params.toString()}`;
}

import { ArticleCard } from "@/components/ArticleCard/ArticleCard";
import { ArticleSkeleton } from "@/components/ArticleSkeleton/ArticleSkeleton";
import type { Article, SearchStatus } from "@/lib/types";
import styles from "./ArticleList.module.css";

interface ArticleListProps {
  status: SearchStatus;
  articles: Article[];
  hasMore: boolean;
  onLoadMore: () => void;
}

export function ArticleList({ status, articles, hasMore, onLoadMore }: ArticleListProps) {
  const isBusy = status === "loading" || status === "loading-more";
  const showLoadMore = hasMore && (status === "success" || status === "loading-more");

  return (
    <div
      className={styles.region}
      aria-live="polite"
      aria-busy={isBusy}
    >
      <div className={styles.grid}>
        {status === "loading" && <ArticleSkeleton />}
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
      {showLoadMore && (
        <button
          type="button"
          className={styles.loadMore}
          onClick={onLoadMore}
          disabled={status === "loading-more"}
        >
          {status === "loading-more" ? "불러오는 중…" : "기사 더 보기"}
        </button>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { formatRelativeTime } from "@/lib/relativeTime";
import type { Article } from "@/lib/types";
import styles from "./ArticleCard.module.css";

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const [relativeTime, setRelativeTime] = useState(() =>
    formatRelativeTime(article.pubDateISO)
  );

  useEffect(() => {
    setRelativeTime(formatRelativeTime(article.pubDateISO));
  }, [article.pubDateISO]);

  return (
    <a
      className={styles.card}
      href={article.link || article.originallink}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className={styles.meta}>
        <span className={styles.source}>{article.source}</span>
        <span className={styles.time}>{relativeTime}</span>
      </div>
      <h3 className={styles.title}>{article.title}</h3>
      <p className={styles.description}>{article.description}</p>
      <span className={styles.link}>기사 전문 보기</span>
    </a>
  );
}

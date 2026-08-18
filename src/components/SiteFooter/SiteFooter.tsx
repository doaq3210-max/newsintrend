import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>
          데이터 출처: <a href="https://developers.naver.com/docs/serviceapi/search/news/news.md" target="_blank" rel="noopener noreferrer">네이버 검색 오픈 API</a>
        </p>
        <p>기사 저작권은 각 언론사에 있으며, 본 서비스는 제목·요약·링크만 제공합니다.</p>
      </div>
    </footer>
  );
}

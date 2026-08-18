const NAVER_NEWS_HOSTS = new Set(["news.naver.com", "n.news.naver.com"]);

function hostnameOf(url: string): string | null {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

export function extractSource(originallink: string, link: string): string {
  const originalHost = originallink ? hostnameOf(originallink) : null;
  if (originalHost && !NAVER_NEWS_HOSTS.has(originalHost)) {
    return originalHost;
  }

  const linkHost = link ? hostnameOf(link) : null;
  if (linkHost && NAVER_NEWS_HOSTS.has(linkHost)) {
    return "네이버뉴스";
  }

  return originalHost ?? linkHost ?? "출처 미상";
}

import type { Article } from "@/lib/types";
import { stripAndDecode } from "./sanitize";
import { extractSource } from "./source";

interface NaverNewsItem {
  title: string;
  link: string;
  originallink: string;
  description: string;
  pubDate: string;
}

function toISODate(pubDate: string): string | null {
  const date = new Date(pubDate);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

export function transformItem(item: NaverNewsItem): Article {
  return {
    id: item.link || item.originallink || `${item.title}-${item.pubDate}`,
    title: stripAndDecode(item.title),
    description: stripAndDecode(item.description),
    link: item.link,
    originallink: item.originallink,
    source: extractSource(item.originallink, item.link),
    pubDateISO: toISODate(item.pubDate),
  };
}

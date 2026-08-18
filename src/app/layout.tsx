import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "뉴스 인 트렌드 | News in Trend",
  description: "키워드 하나로 관련 뉴스를 모아 보고, 걸러내고, 모아두는 뉴스 검색 서비스",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

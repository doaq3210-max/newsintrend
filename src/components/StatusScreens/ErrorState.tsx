import type { ErrorCode } from "@/lib/types";
import styles from "./StatusScreens.module.css";

interface ErrorStateProps {
  errorCode: ErrorCode;
  onRetry: () => void;
}

const COPY: Record<ErrorCode, { heading: string; body: string; showRetry: boolean }> = {
  CONFIG_MISSING: {
    heading: "API 키가 설정되지 않았습니다",
    body: ".env.local 파일에 NCP_APIGW_API_KEY_ID / NCP_APIGW_API_KEY를 설정해주세요.",
    showRetry: false,
  },
  AUTH_FAILED: {
    heading: "API 인증에 실패했습니다",
    body: "발급받은 키 값과 네이버 검색 API 사용 설정을 확인해주세요.",
    showRetry: false,
  },
  RATE_LIMITED: {
    heading: "일일 호출 한도를 초과했습니다",
    body: "잠시 후 다시 시도해주세요.",
    showRetry: false,
  },
  NETWORK_ERROR: {
    heading: "뉴스를 불러오지 못했어요",
    body: "네트워크 상태를 확인한 뒤 다시 시도해주세요.",
    showRetry: true,
  },
  UPSTREAM_ERROR: {
    heading: "뉴스를 불러오지 못했어요",
    body: "잠시 후 다시 시도해주세요.",
    showRetry: true,
  },
};

export function ErrorState({ errorCode, onRetry }: ErrorStateProps) {
  const copy = COPY[errorCode];

  return (
    <div className={styles.panel} role="alert">
      <p className={styles.heading}>{copy.heading}</p>
      <p className={styles.body}>{copy.body}</p>
      {copy.showRetry && (
        <button type="button" className={styles.action} onClick={onRetry}>
          다시 시도
        </button>
      )}
    </div>
  );
}

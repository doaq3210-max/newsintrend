import { NextRequest, NextResponse } from "next/server";
import { PAGE_SIZE, MAX_QUERY_LENGTH, NAVER_START_LIMIT, REQUEST_TIMEOUT_MS } from "@/lib/constants";
import { getCache, setCache } from "@/lib/naver/cache";
import { transformItem } from "@/lib/naver/transform";
import type { ErrorCode, NewsApiResponse } from "@/lib/types";

export const runtime = "nodejs";

const NAVER_ENDPOINT = "https://naverapihub.apigw.ntruss.com/search/v1/news";

function errorResponse(code: ErrorCode, status: number) {
  const body: NewsApiResponse = { ok: false, code };
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;

  const rawQuery = (params.get("query") ?? "").trim();
  if (!rawQuery) {
    return errorResponse("NETWORK_ERROR", 400);
  }
  const query = rawQuery.slice(0, MAX_QUERY_LENGTH);

  const sortParam = params.get("sort");
  const sort = sortParam === "date" ? "date" : "sim";

  const pageParam = Number.parseInt(params.get("page") ?? "1", 10);
  const page = Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1;
  const start = (page - 1) * PAGE_SIZE + 1;
  const force = params.get("force") === "1";

  if (start > NAVER_START_LIMIT) {
    const body: NewsApiResponse = { ok: true, items: [], total: 0, hasMore: false };
    return NextResponse.json(body, { headers: { "Cache-Control": "no-store" } });
  }

  const clientId = process.env.NCP_APIGW_API_KEY_ID;
  const clientSecret = process.env.NCP_APIGW_API_KEY;
  if (!clientId || !clientSecret) {
    console.error("[api/news] NCP_APIGW_API_KEY_ID / NCP_APIGW_API_KEY is not configured");
    return errorResponse("CONFIG_MISSING", 500);
  }

  const cacheKey = `${query}|${sort}|${page}`;
  if (!force) {
    const cached = getCache(cacheKey);
    if (cached) {
      return NextResponse.json(cached, { headers: { "Cache-Control": "no-store" } });
    }
  }

  const upstreamUrl = new URL(NAVER_ENDPOINT);
  upstreamUrl.searchParams.set("query", query);
  upstreamUrl.searchParams.set("display", String(PAGE_SIZE));
  upstreamUrl.searchParams.set("start", String(start));
  upstreamUrl.searchParams.set("sort", sort);

  let upstreamRes: Response;
  try {
    upstreamRes = await fetch(upstreamUrl, {
      headers: {
        "X-NCP-APIGW-API-KEY-ID": clientId,
        "X-NCP-APIGW-API-KEY": clientSecret,
      },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      cache: "no-store",
    });
  } catch (err) {
    console.error("[api/news] upstream fetch failed:", err);
    return errorResponse("NETWORK_ERROR", 504);
  }

  if (!upstreamRes.ok) {
    const status = upstreamRes.status;
    console.error(`[api/news] naver api responded with status ${status}`);
    if (status === 401 || status === 403) {
      return errorResponse("AUTH_FAILED", status);
    }
    if (status === 429) {
      return errorResponse("RATE_LIMITED", 429);
    }
    if (status >= 500) {
      return errorResponse("UPSTREAM_ERROR", 502);
    }
    return errorResponse("NETWORK_ERROR", 502);
  }

  let payload: { total: number; items: unknown[] };
  try {
    payload = await upstreamRes.json();
  } catch (err) {
    console.error("[api/news] failed to parse naver response:", err);
    return errorResponse("NETWORK_ERROR", 502);
  }

  const items = (payload.items as Parameters<typeof transformItem>[0][]).map(transformItem);
  const total = payload.total ?? 0;
  const hasMore = start + PAGE_SIZE - 1 < Math.min(total, NAVER_START_LIMIT);

  const body: NewsApiResponse = { ok: true, items, total, hasMore };
  setCache(cacheKey, body);

  return NextResponse.json(body, { headers: { "Cache-Control": "no-store" } });
}

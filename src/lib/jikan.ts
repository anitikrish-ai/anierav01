const BASE = "https://api.jikan.moe/v4";

export interface AnimeImage {
  jpg: { image_url: string; large_image_url: string };
  webp?: { image_url: string; large_image_url: string };
}

export interface Anime {
  mal_id: number;
  url: string;
  images: AnimeImage;
  title: string;
  title_english: string | null;
  title_japanese: string | null;
  type: string | null;
  episodes: number | null;
  status: string | null;
  score: number | null;
  scored_by: number | null;
  rank: number | null;
  popularity: number | null;
  synopsis: string | null;
  year: number | null;
  season: string | null;
  genres: { mal_id: number; name: string }[];
  studios: { mal_id: number; name: string }[];
  duration: string | null;
  rating: string | null;
  trailer?: { youtube_id: string | null; url: string | null; embed_url: string | null };
}

export interface Episode {
  mal_id: number;
  title: string;
  title_japanese?: string | null;
  aired?: string | null;
  filler?: boolean;
  recap?: boolean;
}

interface JikanList<T> {
  data: T[];
  pagination?: { has_next_page: boolean; current_page: number; last_visible_page: number };
}
interface JikanItem<T> {
  data: T;
}

/* ------------------------------------------------------------------
 * Resilient Jikan client
 * Jikan v4 allows ~3 req/s and 60 req/min. The app fires many parallel
 * queries, so requests are funnelled through a serialised queue with a
 * minimum gap, retried with backoff on 429/5xx, de-duplicated while in
 * flight, and cached in memory (+ sessionStorage) for the TTL.
 * ---------------------------------------------------------------- */

const MIN_GAP_MS = 400; // ~2.5 req/s, under Jikan's 3/s limit
const MAX_RETRIES = 1;
const CACHE_TTL_MS = 1000 * 60 * 10;
const MAX_CACHE_ENTRIES = 200;

type CacheRec = { t: number; v: unknown };

const memCache = new Map<string, CacheRec>();
const inflight = new Map<string, Promise<unknown>>();

function setMemCache(key: string, rec: CacheRec) {
  if (memCache.has(key)) memCache.delete(key);
  memCache.set(key, rec);
  if (memCache.size > MAX_CACHE_ENTRIES) {
    const oldestKey = memCache.keys().next().value;
    if (oldestKey !== undefined) memCache.delete(oldestKey);
  }
}

let chain: Promise<void> = Promise.resolve();
let lastSent = 0;

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

function readSession(key: string): CacheRec | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(`jikan:${key}`);
    return raw ? (JSON.parse(raw) as CacheRec) : null;
  } catch {
    return null;
  }
}

function writeSession(key: string, rec: CacheRec) {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(`jikan:${key}`, JSON.stringify(rec));
  } catch {
    /* quota exceeded — memory cache still applies */
  }
}

/** Queue one fetch so calls never burst past Jikan's rate limit. */
function schedule<T>(task: () => Promise<T>): Promise<T> {
  const run = chain.then(async () => {
    const wait = MIN_GAP_MS - (Date.now() - lastSent);
    if (wait > 0) await sleep(wait);
    lastSent = Date.now();
  });
  chain = run.catch(() => {});
  return run.then(task);
}

/** Fail fast when Jikan/MAL is unreachable so the AniList fallback kicks in. */
const FETCH_TIMEOUT_MS = 4000;

function fetchWithTimeout(url: string): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  return fetch(url, { headers: { Accept: "application/json" }, signal: controller.signal }).finally(
    () => clearTimeout(timer),
  );
}

async function fetchWithRetry(url: string): Promise<Response> {
  let lastErr: unknown;
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    if (Date.now() < jikanDownUntil) {
      lastErr = new Error("Jikan unavailable");
      break;
    }
    try {
      const res = await schedule(() => fetchWithTimeout(url));
      if (res.ok) return res;
      // 429 = rate limited, 5xx = upstream hiccup → both worth retrying
      if (res.status === 429 || res.status >= 500) {
        lastErr = new Error(`Jikan ${res.status}`);
        const retryAfter = Number(res.headers.get("retry-after"));
        const backoff =
          Number.isFinite(retryAfter) && retryAfter > 0
            ? Math.min(retryAfter * 1000, 2500)
            : Math.min(500 * 2 ** attempt, 2000) + Math.random() * 150;
        if (attempt < MAX_RETRIES) {
          await sleep(backoff);
          continue;
        }
      }
      throw new Error(`Jikan ${res.status}`);
    } catch (e) {
      lastErr = e;
      const retryableStatus =
        e instanceof Error && /^Jikan (?:429|5\d\d)$/.test(e.message);
      if (!retryableStatus || attempt >= MAX_RETRIES) break;
      await sleep(Math.min(500 * 2 ** attempt, 2000) + Math.random() * 150);
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error("Jikan request failed");
}

/**
 * Once Jikan has failed hard (MAL outage → HTTP 504), stop paying the retry
 * cost on every subsequent call for a while and go straight to AniList.
 */
let jikanDownUntil = 0;
const JIKAN_COOLDOWN_MS = 1000 * 60 * 5;

/** 4xx (bad query, not found) means Jikan is healthy — don't trip the breaker. */
function isOutage(err: unknown): boolean {
  const m = err instanceof Error ? err.message : "";
  const code = Number(/Jikan (\d+)/.exec(m)?.[1]);
  return !Number.isFinite(code) || code >= 500 || code === 429;
}

async function jget<T>(path: string): Promise<T> {
  const now = Date.now();

  const cached = memCache.get(path) ?? readSession(path);
  if (cached && now - cached.t < CACHE_TTL_MS) {
    setMemCache(path, cached);
    return cached.v as T;
  }

  const pending = inflight.get(path);
  if (pending) return pending as Promise<T>;

  const p = (async () => {
    let json: T;
    try {
      if (Date.now() < jikanDownUntil) throw new Error("Jikan unavailable");
      const res = await fetchWithRetry(`${BASE}${path}`);
      json = (await res.json()) as T;
    } catch (err) {
      // Jikan is a MyAnimeList proxy and goes down with it. Re-serve the same
      // shapes from AniList so no page ends up empty.
      if (isOutage(err)) jikanDownUntil = Date.now() + JIKAN_COOLDOWN_MS;
      const { anilistFallback } = await import("./anilist-fallback");
      const alt = await anilistFallback(path);
      if (alt == null) throw err;
      json = alt as T;
    }
    const rec: CacheRec = { t: Date.now(), v: json };
    setMemCache(path, rec);
    writeSession(path, rec);
    return json;
  })().finally(() => {
    inflight.delete(path);
  });

  inflight.set(path, p);
  return p;
}

export interface SearchFilters {
  q?: string;
  page?: number;
  genres?: string;
  year?: string;
  status?: string;
  type?: string;
  minScore?: string;
  orderBy?: string;
  sort?: "asc" | "desc";
  limit?: number;
}

export const jikan = {
  topAiring: (page = 1) => jget<JikanList<Anime>>(`/top/anime?filter=airing&page=${page}`),
  topPopular: (page = 1) => jget<JikanList<Anime>>(`/top/anime?filter=bypopularity&page=${page}`),
  topRated: (page = 1) => jget<JikanList<Anime>>(`/top/anime?page=${page}`),
  seasonNow: (page = 1) => jget<JikanList<Anime>>(`/seasons/now?page=${page}`),
  seasonUpcoming: (page = 1) => jget<JikanList<Anime>>(`/seasons/upcoming?page=${page}`),
  schedules: (filter?: string, page = 1) => {
    const params = new URLSearchParams({ page: String(page), sfw: "true", limit: "25" });
    if (filter) params.set("filter", filter);
    return jget<JikanList<Anime>>(`/schedules?${params.toString()}`);
  },
  /** Advanced search — every field optional, empty values are dropped. */
  search: (f: SearchFilters) => {
    const params = new URLSearchParams({
      page: String(f.page ?? 1),
      sfw: "true",
      limit: String(f.limit ?? 24),
    });
    if (f.q) params.set("q", f.q);
    if (f.genres) params.set("genres", f.genres);
    if (f.year) params.set("start_date", `${f.year}-01-01`);
    if (f.status) params.set("status", f.status);
    if (f.type) params.set("type", f.type);
    if (f.minScore) params.set("min_score", f.minScore);
    if (f.orderBy) params.set("order_by", f.orderBy);
    if (f.sort) params.set("sort", f.sort);
    return jget<JikanList<Anime>>(`/anime?${params.toString()}`);
  },
  anime: (id: number) => jget<JikanItem<Anime>>(`/anime/${id}/full`),
  episodes: (id: number, page = 1) =>
    jget<JikanList<Episode>>(`/anime/${id}/episodes?page=${page}`),
  recommendations: (id: number) =>
    jget<JikanList<{ entry: Anime }>>(`/anime/${id}/recommendations`),
  relations: (id: number) =>
    jget<
      JikanList<{
        relation: string;
        entry: { mal_id: number; type: string; name: string; url: string }[];
      }>
    >(`/anime/${id}/relations`),
  genres: () => jget<JikanList<{ mal_id: number; name: string; count: number }>>(`/genres/anime`),
};

export function bestTitle(a?: Partial<Anime> | null) {
  return a?.title_english || a?.title || "Untitled";
}

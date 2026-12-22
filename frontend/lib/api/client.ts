import type { components, operations } from "./schema";

export type Gender = components["schemas"]["Gender"];
export type CastingRoleType = components["schemas"]["CastingRoleType"];
export type TalentImage = components["schemas"]["Image"];
export type TalentCard = components["schemas"]["TalentCard"];
export type TalentDetail = components["schemas"]["TalentDetail"];
export type TalentPage = components["schemas"]["Page_TalentCard_"];
export type HealthResponse = components["schemas"]["Health"];

export type TalentListParams = NonNullable<
  operations["list_talents_api_v1_talents_get"]["parameters"]["query"]
>;

const DEFAULT_API_BASE_URL = "http://localhost:8000/api/v1";

export function getApiBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  const base = raw && raw.length > 0 ? raw : DEFAULT_API_BASE_URL;
  return base.replace(/\/+$/, "");
}

export class ApiError extends Error {
  status: number;
  detail?: unknown;

  constructor(status: number, message: string, detail?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.detail = detail;
  }
}

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const url = `${getApiBaseUrl()}${path}`;
  let response: Response;

  try {
    response = await fetch(url, {
      ...init,
      headers: {
        Accept: "application/json",
        ...(init?.headers ?? {}),
      },
      cache: "no-store",
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw err;
    }
    throw new ApiError(
      0,
      "Không thể kết nối tới máy chủ API. Vui lòng kiểm tra backend hoặc thử lại sau.",
    );
  }

  if (!response.ok) {
    let message = `Yêu cầu thất bại (HTTP ${response.status})`;
    let detail: unknown;
    try {
      const body = (await response.json()) as { detail?: unknown };
      detail = body?.detail;
      if (typeof body?.detail === "string" && body.detail.trim()) {
        message = body.detail;
      }
    } catch {
      // ignore non-JSON error body
    }
    throw new ApiError(response.status, message, detail);
  }

  return (await response.json()) as T;
}

export function getHealth(signal?: AbortSignal): Promise<HealthResponse> {
  return fetchJson<HealthResponse>("/health", { signal });
}

export function listTalents(
  params?: TalentListParams,
  signal?: AbortSignal,
): Promise<TalentPage> {
  const search = new URLSearchParams();

  if (params) {
    if (params.q && params.q.trim()) search.set("q", params.q.trim());
    if (params.gender) search.set("gender", params.gender);
    if (params.role_type) search.set("role_type", params.role_type);
    if (typeof params.age_min === "number") search.set("age_min", String(params.age_min));
    if (typeof params.age_max === "number") search.set("age_max", String(params.age_max));
    if (typeof params.height_min === "number") search.set("height_min", String(params.height_min));
    if (typeof params.height_max === "number") search.set("height_max", String(params.height_max));
    if (params.region && params.region.trim()) search.set("region", params.region.trim());
    if (params.tags?.length) {
      for (const tag of params.tags) {
        if (tag.trim()) search.append("tags", tag.trim());
      }
    }
    if (typeof params.page === "number") search.set("page", String(params.page));
    if (typeof params.page_size === "number") search.set("page_size", String(params.page_size));
  }

  const query = search.toString();
  return fetchJson<TalentPage>(`/talents${query ? `?${query}` : ""}`, { signal });
}

export function getTalentBySlug(
  slug: string,
  signal?: AbortSignal,
): Promise<TalentDetail> {
  return fetchJson<TalentDetail>(`/talents/${encodeURIComponent(slug)}`, { signal });
}

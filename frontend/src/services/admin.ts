export interface Content {
  id?: number;
  kind: string;
  slug: string;
  status: string;
  sort_order: number;
  parent_id?: number | null;
  semester?: number | null;
  category?: string | null;
  skill_evidence?: string | null;
  source_url?: string | null;
  demo_url?: string | null;
  event_date?: string | null;
  issuer?: string | null;
  course_completion?: string | null;
  development_status?: string | null;
  translations: Record<
    string,
    { title: string; summary: string; body: string; contribution: string }
  >;
  skill_ids?: number[];
  media?: { media_id: number; role: string; position?: number }[];
}
export interface Message {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  received_at: string;
}
let csrf = "";
export async function adminRequest<T>(
  path: string,
  method = "GET",
  body?: unknown,
): Promise<T> {
  // Admin requests are always same-origin; public API URL never changes this boundary.
  const response = await fetch("/api/v1/" + path, {
    method,
    credentials: "same-origin",
    headers: {
      Accept: "application/json",
      ...(body ? { "Content-Type": "application/json" } : {}),
      ...(method !== "GET" ? { "X-CSRF-Token": csrf } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) {
    const result = await response.json().catch(() => null);
    throw new Error(result?.error?.message || "Request failed");
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}
export function setCsrf(value: string) {
  csrf = value;
}

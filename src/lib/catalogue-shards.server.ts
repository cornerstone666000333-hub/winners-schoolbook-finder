import { getRequestHeader, getRequestUrl } from "@tanstack/react-start/server";
import { compareBooks, departments, matchesBook } from "./catalogue-shards";
import type { BookDetail, BookFilter, BookPage, BookSummary } from "./catalogue-shards";

async function asset<T>(path: string): Promise<T | null> {
  const url = new URL(`/catalogue-data/${path}.json`, getRequestUrl());
  // The private preview requires its access cookie on same-origin asset requests.
  // Forward only that cookie; never send it to a third-party host.
  const cookie = getRequestHeader("cookie");
  let response: Response;
  try {
    response = await fetch(url, cookie ? { headers: { cookie } } : {});
  } catch (error) {
    console.error(`[catalogue] ${path}: request failed`, error);
    throw new Error("The catalog could not be loaded. Please try again.", { cause: error });
  }
  if (response.status === 404) return null;
  if (!response.ok) {
    console.error(`[catalogue] ${path}: HTTP ${response.status}`);
    throw new Error("The catalog could not be loaded. Please try again.");
  }
  try {
    return await response.json() as T;
  } catch (error) {
    console.error(`[catalogue] ${path}: invalid JSON`, error);
    throw new Error("The catalog could not be loaded. Please try again.", { cause: error });
  }
}
export async function browseBooks(department: string, filter: BookFilter): Promise<BookPage> {
  const manifest = await asset<{ collections: Record<string, number> }>("manifest");
  if (!manifest) throw new Error("The catalog is not available yet. Please try again.");
  const key = department === "all" ? "all" : `department/${department}`;
  const total = manifest.collections[key] ?? 0;
  const requested = Math.max(1, Math.floor(filter.page ?? 1));
  if (!filter.q?.trim() && !filter.class && !filter.subject && !filter.sort) {
    const totalPages = Math.max(1, Math.ceil(total / 24));
    const page = Math.min(requested, totalPages);
    return await asset<BookPage>(`browse/${key}/${page}`) ?? { items: [], total: 0, page: 1, totalPages: 1 };
  }
  // Read compact indexes one at a time. Retain only the requested page's leading
  // candidates, not complete details or the entire catalog, in request memory.
  const capacity = Math.min(requested, Math.ceil(total / 24) || 1) * 24;
  let candidates: BookSummary[] = []; let count = 0;
  for (const dept of department === "all" ? departments : [department]) {
    const rows = await asset<BookSummary[]>(`search/${dept}`) ?? [];
    for (const row of rows) {
      if (department === "all" && row.departments[0] !== dept) continue;
      if (!matchesBook(row, filter)) continue;
      count++;
      candidates.push(row);
      if (candidates.length > capacity + 24) {
        candidates.sort((a, b) => compareBooks(a, b, filter.sort));
        candidates.length = capacity;
      }
    }
  }
  candidates.sort((a, b) => compareBooks(a, b, filter.sort));
  const totalPages = Math.max(1, Math.ceil(count / 24));
  const page = Math.min(requested, totalPages);
  return { items: candidates.slice((page - 1) * 24, page * 24), total: count, page, totalPages };
}
export async function findBook(key: string): Promise<BookDetail | null> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(key));
  const prefix = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("").slice(0, 3);
  const lookup = await asset<Record<string, [string, string]>>(`lookup/${prefix}`);
  const location = lookup?.[key];
  if (!location) return null;
  const details = await asset<Record<string, BookDetail>>(`books/${location[0]}`);
  return details?.[location[1]] ?? null;
}
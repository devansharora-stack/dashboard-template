/**
 * Data loading utilities for dashboard components.
 *
 * For static JSON in public/data/:
 *   const data = await loadJSON<MyType>("organizations.json");
 *
 * For data behind API routes (when auth is needed):
 *   const data = await fetchAPI<MyType>("/api/data/organizations");
 */

export async function loadJSON<T>(filename: string): Promise<T> {
  const res = await fetch(`/data/${filename}`);
  if (!res.ok) throw new Error(`Failed to load ${filename}: ${res.status}`);
  return res.json();
}

export async function fetchAPI<T>(path: string): Promise<T> {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`API error ${path}: ${res.status}`);
  return res.json();
}

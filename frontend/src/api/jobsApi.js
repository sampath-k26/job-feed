const API_BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

export async function fetchCities({ signal } = {}) {
  const response = await fetch(`${API_BASE}/api/cities`, { signal });
  if (!response.ok) {
    throw new Error(`Failed to load cities (${response.status})`);
  }
  return response.json();
}

export async function fetchJobs(
  { city = "", roleContains = "", fresherOnly = true } = {},
  { signal } = {}
) {
  const params = new URLSearchParams();
  if (city && city.trim()) {
    params.set("city", city.trim());
  }
  if (roleContains && roleContains.trim()) {
    params.set("q", roleContains.trim());
  }
  params.set("fresher_only", String(Boolean(fresherOnly)));

  const response = await fetch(`${API_BASE}/jobs?${params.toString()}`, {
    signal,
  });
  if (!response.ok) {
    throw new Error(`Failed to load jobs (${response.status})`);
  }
  return response.json();
}

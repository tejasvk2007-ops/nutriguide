export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export async function api(path, options) {
  const res = await fetch(API_URL + path, options);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || ("Request failed: " + res.status));
  }
  return res.json();
}

export const BAND_LABEL = { green: "Green", amber: "Amber", red: "Red" };

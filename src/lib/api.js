export const API_URL = import.meta.env.VITE_API_URL || "/api";

export const API_ORIGIN = /^https?:\/\//i.test(API_URL)
  ? new URL(API_URL).origin
  : window.location.origin;

export function resolveAsset(path) {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  return `${API_ORIGIN}${path}`;
}

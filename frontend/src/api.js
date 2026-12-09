const BASE = import.meta.env.VITE_API_URL || "http://localhost:8080/api";
export const token = () => localStorage.getItem("scms_token");
export const user = () => {
  try {
    return JSON.parse(localStorage.getItem("scms_user") || "null");
  } catch {
    return null;
  }
};
export const save = (t, u) => {
  localStorage.setItem("scms_token", t);
  localStorage.setItem("scms_user", JSON.stringify(u));
};
export const logout = () => {
  localStorage.removeItem("scms_token");
  localStorage.removeItem("scms_user");
};
export async function api(path, opts = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...(opts.headers || {}),
  };
  if (token()) headers.Authorization = `Bearer ${token()}`;
  const r = await fetch(BASE + path, { ...opts, headers });
  const data = r.status === 204 ? null : await r.json().catch(() => null);
  if (!r.ok)
    throw new Error(data?.message || data?.error || `HTTP ${r.status}`);
  return data;
}

/**
 * Central API Client configuration
 */

// Use VITE_API_URL when provided.
// Otherwise, try host-aware candidates first to avoid localhost-only failures.
const BASE_URL = import.meta.env.VITE_API_URL || "";

const getApiBaseCandidates = () => {
  const candidates: string[] = [];

  if (BASE_URL) {
    candidates.push(BASE_URL);
  } else {
    // Prefer same-origin /api calls when frontend is served behind a proxy.
    candidates.push("");
  }

  if (typeof window !== "undefined") {
    const { protocol, hostname } = window.location;
    candidates.push(`${protocol}//${hostname}:8081`);
    candidates.push(`${protocol}//${hostname}:8080`);
  }

  // Keep localhost fallbacks for local development.
  candidates.push("http://localhost:8081");
  candidates.push("http://localhost:8080");

  // De-duplicate while preserving order.
  return [...new Set(candidates)];
};

export const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
  // Ensure endpoint starts with /
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;

  const headers = new Headers(options.headers || {});
  const isFormData = typeof FormData !== "undefined" && options.body instanceof FormData;
  const token = localStorage.getItem("token");

  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  // Let the browser set multipart boundary for FormData bodies.
  if (!isFormData && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const requestInit: RequestInit = {
    ...options,
    headers,
  };

  let lastNetworkError: unknown = null;
  const candidates = getApiBaseCandidates();

  for (const base of candidates) {
    const url = `${base}${path}`;
    try {
      const response = await fetch(url, requestInit);
      if (response.status === 401) {
        // Only redirect if user was already authenticated (token exists)
        // This prevents redirecting on failed login attempts
        const hasToken = localStorage.getItem("token");
        if (hasToken) {
          // Token is invalid/expired - user was logged in
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          localStorage.removeItem("tokenExpiry");
          window.location.href = "/login";
        }
        // If no token exists, it's a failed login attempt - let the component handle the error
      }
      return response;
    } catch (error) {
      // Retry next base URL only for network-level failures.
      lastNetworkError = error;
    }
  }

  throw lastNetworkError ?? new Error('Network request failed.');
};

export default apiFetch;

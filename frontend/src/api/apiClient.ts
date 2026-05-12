/**
 * Central API Client configuration
 */

// Use VITE_API_URL when provided.
// Default to backend port 8081 (docker mapping in this project).
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8081";

const FALLBACK_BASE_URL = "http://localhost:8080";

const getApiBaseCandidates = () => {
  const candidates = [BASE_URL];
  if (!candidates.includes(FALLBACK_BASE_URL)) {
    candidates.push(FALLBACK_BASE_URL);
  }
  return candidates;
};

export const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
  // Ensure endpoint starts with /
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;

  const requestInit: RequestInit = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  let lastNetworkError: unknown = null;
  const candidates = getApiBaseCandidates();

  for (const base of candidates) {
    const url = `${base}${path}`;
    try {
      return await fetch(url, requestInit);
    } catch (error) {
      // Retry next base URL only for network-level failures.
      lastNetworkError = error;
    }
  }

  throw lastNetworkError ?? new Error('Network request failed.');
};

export default apiFetch;

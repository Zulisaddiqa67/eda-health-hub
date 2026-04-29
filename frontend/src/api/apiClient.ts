/**
 * Central API Client configuration
 */

// Use host.docker.internal for development if running in Docker, 
// or the environment variable VITE_API_URL if provided.
// Default to an empty string for production if using a reverse proxy.
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8081';

export const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
  // Ensure endpoint starts with /
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  
  // Combine base URL and path
  const url = `${BASE_URL}${path}`;

  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  return response;
};

export default apiFetch;

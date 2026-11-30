import axios from 'axios';

// Automatically uses VITE_API_URL if configured (e.g. Render backend URL on Vercel),
// otherwise defaults to empty string so local Vite dev proxy (/api) continues to work.
const API_BASE_URL = import.meta.env.VITE_API_URL || '';

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true
});

export const getApiUrl = (endpoint) => {
  if (endpoint.startsWith('http')) return endpoint;
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${API_BASE_URL}${cleanEndpoint}`;
};

export default api;

import axios from 'axios';

const configuredBaseUrl = String(import.meta.env.VITE_API_URL || '').trim();
if (!configuredBaseUrl) {
  throw new Error('VITE_API_URL is required. Copy .env.example to .env and configure the backend API URL.');
}

const baseURL = configuredBaseUrl.replace(/\/$/, '');

export const api = axios.create({
  baseURL,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

let accessToken = null;
let refreshPromise = null;
let onSessionExpired = null;

export const setAccessToken = (token) => { accessToken = token || null; };
export const getAccessToken = () => accessToken;
export const setSessionExpiredHandler = (handler) => { onSessionExpired = handler; };

export async function refreshAccessToken() {
  // All requests that discover the same expired token share one refresh call.
  if (!refreshPromise) {
    refreshPromise = api.post('/auth/refresh', undefined, { _skipAuthHeader: true })
      .then((response) => {
        const token = response.data?.data?.accessToken;
        if (!token) throw new Error('Refresh response did not include an access token');
        setAccessToken(token);
        return token;
      })
      .catch((error) => {
        setAccessToken(null);
        // Called once because only the shared refresh promise owns expiry handling.
        onSessionExpired?.();
        throw error;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

api.interceptors.request.use((config) => {
  if (accessToken && !config._skipAuthHeader) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  const canteenId = localStorage.getItem('canteen_current_id');
  if (canteenId && !config._skipCanteen) { config.headers = config.headers || {}; config.headers['x-canteen-id'] = canteenId; }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    const status = error.response?.status;
    const url = String(original?.url || '');
    const isAuthEndpoint = url.includes('/auth/');
    const skipRefresh = Boolean(original?._skipAuthRefresh);

    // Only authentication failure (401) on a protected request can trigger refresh.
    // 403 and other authorization/business errors are returned untouched.
    if (status !== 401 || !original || original._authRefreshAttempted || isAuthEndpoint || skipRefresh) {
      return Promise.reject(error);
    }

    original._authRefreshAttempted = true;
    try {
      const token = await refreshAccessToken();
      original.headers = original.headers || {};
      original.headers.Authorization = `Bearer ${token}`;
      return api(original);
    } catch (refreshError) {
      return Promise.reject(refreshError);
    }
  },
);

export default api;

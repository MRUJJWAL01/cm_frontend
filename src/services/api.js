import axios from 'axios';

const configuredBaseUrl = String(import.meta.env.VITE_API_URL || '').trim();
if (!configuredBaseUrl) {
  throw new Error('VITE_API_URL is required. Copy .env.example to .env and configure the backend API URL.');
}

const baseURL = configuredBaseUrl.replace(/\/$/, '');
export const apiBaseURL = baseURL;

export const api = axios.create({
  baseURL,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});


// One logical UI submission keeps the same request key across rapid duplicate
// submissions and auth/network retries. The backend remains the authority.
const recentMutationKeys = new Map(); // retained until a definitive success; protects timeout/manual retry
const stable = (value) => {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map((k) => [k, stable(value[k])]));
  return value;
};
const tinyHash = (text) => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0).toString(36);
};
const newRequestKey = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
const criticalMutation = (method, url) => {
  if (!['post','put','patch','delete'].includes(String(method || '').toLowerCase())) return false;
  return [/^\/canteens(?:\/|$)/,/^\/contracts(?:\/|$)/,/^\/purchases(?:\/|$)/,/^\/vendor-payments(?:\/|$)/,/^\/ingredients\/(receive|adjust|wastage)(?:\/|$)/,/^\/consumption(?:\/|$)/,/^\/daily-sales(?:\/|$)/,/^\/expenses(?:\/|$)/,/^\/(?:managers|staff|suppliers)(?:\/|$)/,/^\/auth\/(forgot-password|reset-password|change-password)(?:\/|$)/,/^\/gas(?:\/|$)/].some((r) => r.test(String(url || '')));
};

let activeCanteenId = null;
let accessToken = null;
let refreshPromise = null;
let refreshBlocked = false;
let onSessionExpired = null;
const RECOVERY_REFRESH_TOKEN_KEY = 'krishnaFacility.refreshToken';

export const setAccessToken = (token) => { accessToken = token || null; if (accessToken) refreshBlocked = false; };
export const setRecoveryRefreshToken = (token) => {
  try {
    if (token) localStorage.setItem(RECOVERY_REFRESH_TOKEN_KEY, token);
    else localStorage.removeItem(RECOVERY_REFRESH_TOKEN_KEY);
    console.info('Refresh recovery token state updated');
  } catch (error) {
    console.error('Refresh recovery token storage failed', { message: error?.message });
  }
};
export const getRecoveryRefreshToken = () => {
  try { return localStorage.getItem(RECOVERY_REFRESH_TOKEN_KEY) || ''; }
  catch (error) { console.error('Refresh recovery token read failed', { message: error?.message }); return ''; }
};
export const invalidateSession = () => { accessToken = null; refreshBlocked = true; setRecoveryRefreshToken(''); };
export const allowSessionRefresh = () => { refreshBlocked = false; };
export const getAccessToken = () => accessToken;
export const setSessionExpiredHandler = (handler) => { onSessionExpired = handler; };

// Collapse only concurrent identical GETs. This avoids StrictMode/component overlap
// causing duplicate reads without caching stale business data after the request settles.
const inFlightGets = new Map();
const axiosGet = api.get.bind(api);
api.get = (url, config = {}) => {
  const params = config?.params ? JSON.stringify(stable(config.params)) : '';
  const key = `${activeCanteenId || ''}|${String(url)}|${params}`;
  const existing = inFlightGets.get(key);
  if (existing) return existing;
  const request = axiosGet(url, config).finally(() => inFlightGets.delete(key));
  inFlightGets.set(key, request);
  return request;
};

const safeApiError = (error) => ({
  method: String(error?.config?.method || 'GET').toUpperCase(),
  url: String(error?.config?.url || ''),
  status: error?.response?.status || null,
  code: error?.code || null,
  requestId: error?.response?.data?.requestId || null,
  message: error?.response?.data?.message || error?.message || 'Request failed',
});

export async function refreshAccessToken() {
  // A terminal refresh failure means there is no usable session. Do not let later
  // 401s start a new refresh/replay chain until an explicit login succeeds.
  if (refreshBlocked) {
    const error = new Error('Session is not available');
    error.code = 'SESSION_EXPIRED';
    throw error;
  }
  // All requests that discover the same expired token share one refresh call.
  if (!refreshPromise) {
    const recoveryToken = getRecoveryRefreshToken();
    refreshPromise = api.post('/auth/refresh', recoveryToken ? { refreshToken: recoveryToken } : undefined, { _skipAuthHeader: true })
      .then((response) => {
        const token = response.data?.data?.accessToken;
        if (!token) throw new Error('Refresh response did not include an access token');
        setAccessToken(token);
        if (response.data?.data?.refreshToken) setRecoveryRefreshToken(response.data.data.refreshToken);
        console.info('Access token refreshed');
        return token;
      })
      .catch((error) => {
        invalidateSession();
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
  if (criticalMutation(config.method, config.url)) {
    if(config.url?.startsWith('/staff')){const logs=console;logs.info('Preparing idempotent staff request');if(!globalThis.crypto?.randomUUID)logs.error('Secure UUID unavailable for request key')} 
    config.headers = config.headers || {};
    if (!config.headers['Idempotency-Key']) {
      const signature = tinyHash(JSON.stringify(stable({ method: config.method, url: config.url, data: config.data, canteen: activeCanteenId })));
      const prior = recentMutationKeys.get(signature);
      // Keep the same key for the same unresolved logical operation. In particular,
      // a timeout/network failure may have happened after the server committed stock/money.
      // A controlled manual retry must therefore replay that operation, not create a new one.
      const requestKey = prior?.key || newRequestKey();
      recentMutationKeys.set(signature, { key: requestKey });
      config._mutationSignature = signature;
      config.headers['Idempotency-Key'] = requestKey;
      if (recentMutationKeys.size > 250) {
        // Bound memory without expiring the newest unresolved operations by time.
        const oldest = recentMutationKeys.keys().next().value;
        if (oldest && oldest !== signature) recentMutationKeys.delete(oldest);
      }
    }
  }
  if (accessToken && !config._skipAuthHeader) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => {
    // A definitive successful response completes this UI operation. A later, intentional
    // identical business action gets a fresh key. Network/timeout failures intentionally
    // do NOT clear the key, so manual retry cannot double-apply stock or money.
    const signature = response.config?._mutationSignature;
    if (signature) recentMutationKeys.delete(signature);
    return response;
  },
  async (error) => {
    const original = error.config;
    const status = error.response?.status;
    const url = String(original?.url || '');
    const isAuthEndpoint = url.includes('/auth/');
    const skipRefresh = Boolean(original?._skipAuthRefresh);

    if (!(status === 401 && url.includes('/auth/refresh'))) {
      console.error('[API ERROR]', safeApiError(error));
    }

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

export const setActiveCanteenId = (id) => { activeCanteenId = id || null; };
api.interceptors.request.use((config) => {
  const requestedCanteenId = config.headers?.get?.('X-Canteen-ID') || config.headers?.['X-Canteen-ID'];
  if (requestedCanteenId) console.info('Using explicit canteen scope for request', { url: String(config.url || '') });
  if (activeCanteenId && !requestedCanteenId && !String(config.url || '').startsWith('/canteens') && !String(config.url || '').startsWith('/auth')) {
    config.headers = config.headers || {};
    config.headers['X-Canteen-ID'] = activeCanteenId;
  }
  return config;
});

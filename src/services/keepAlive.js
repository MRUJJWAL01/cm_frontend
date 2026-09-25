const KEEP_ALIVE_INTERVAL_MS = 12 * 60 * 1000;
const KEEP_ALIVE_LOCK_TTL_MS = 90 * 1000;
const KEEP_ALIVE_LOCK_KEY = 'krishnaFacility.keepAlive.leader';
const KEEP_ALIVE_CLIENT_KEY = 'krishnaFacility.keepAlive.clientId';
const logs = console;

function getClientId() {
  try {
    const existing = localStorage.getItem(KEEP_ALIVE_CLIENT_KEY);
    if (existing) return existing;
    const next = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    localStorage.setItem(KEEP_ALIVE_CLIENT_KEY, next);
    logs.info('Keep-alive client id created');
    return next;
  } catch (error) {
    logs.error('Keep-alive client id storage failed', { message: error?.message });
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }
}

function healthUrlFromApiBase(apiBaseUrl) {
  return `${String(apiBaseUrl || '').replace(/\/+$/, '').replace(/\/api\/v1$/i, '')}/health`;
}

function readLock() {
  try {
    return JSON.parse(localStorage.getItem(KEEP_ALIVE_LOCK_KEY) || 'null');
  } catch (error) {
    logs.error('Keep-alive lock read failed', { message: error?.message });
    return null;
  }
}

function writeLock(clientId) {
  try {
    localStorage.setItem(KEEP_ALIVE_LOCK_KEY, JSON.stringify({ clientId, expiresAt: Date.now() + KEEP_ALIVE_LOCK_TTL_MS }));
    return true;
  } catch (error) {
    logs.error('Keep-alive lock write failed', { message: error?.message });
    return false;
  }
}

function ownsLock(clientId) {
  const lock = readLock();
  return !lock || lock.expiresAt < Date.now() || lock.clientId === clientId;
}

export function startKeepAlive(apiBaseUrl) {
  const healthUrl = healthUrlFromApiBase(apiBaseUrl);
  const clientId = getClientId();
  let stopped = false;
  let timer = null;

  const ping = async () => {
    if (stopped) return;
    if (!ownsLock(clientId) || !writeLock(clientId)) return;
    try {
      logs.info('Sending keep-alive ping');
      await fetch(healthUrl, { method: 'GET', cache: 'no-store', credentials: 'omit' });
      logs.info('Keep-alive ping completed');
    } catch (error) {
      logs.error('Keep-alive ping failed', { message: error?.message });
    }
  };

  ping();
  timer = window.setInterval(ping, KEEP_ALIVE_INTERVAL_MS);
  logs.info('Keep-alive started', { intervalMinutes: KEEP_ALIVE_INTERVAL_MS / 60000 });

  return () => {
    stopped = true;
    if (timer) window.clearInterval(timer);
    const lock = readLock();
    if (lock?.clientId === clientId) {
      try {
        localStorage.removeItem(KEEP_ALIVE_LOCK_KEY);
      } catch (error) {
        logs.error('Keep-alive lock cleanup failed', { message: error?.message });
      }
    }
    logs.info('Keep-alive stopped');
  };
}

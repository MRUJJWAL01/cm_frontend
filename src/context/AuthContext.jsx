import {clearAllDrafts} from '../utils/canteenDraft';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { allowSessionRefresh, invalidateSession, refreshAccessToken, setAccessToken, setRecoveryRefreshToken, setSessionExpiredHandler } from '../services/api';
import { authApi } from '../services/domainApi';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const hydrationStarted = useRef(false);

  const clearSession = useCallback(() => {
    clearAllDrafts();
    invalidateSession();
    setUser(null);
  }, []);

  const hydrate = useCallback(async () => {
    try {
      // Hydration is the one deliberate attempt to recover an existing cookie session.
      allowSessionRefresh();
      // The backend reads and rotates the HttpOnly refreshToken cookie.
      await refreshAccessToken();

      const meResponse = await authApi.me();
      setUser(meResponse.data?.data?.user || null);
    } catch {
      clearSession();
    } finally {
      setReady(true);
    }
  }, [clearSession]);

  useEffect(() => {
    setSessionExpiredHandler(clearSession);
    // React StrictMode intentionally re-runs effects in development. Session
    // hydration must still perform only one refresh attempt.
    if (!hydrationStarted.current) {
      hydrationStarted.current = true;
      hydrate();
    }
    return () => setSessionExpiredHandler(null);
  }, [clearSession, hydrate]);

  const login = useCallback(async (email, password) => {
    // A previous expired session must not prevent a new explicit login.
    allowSessionRefresh();
    const response = await authApi.login({ email, password });
    const data = response.data?.data;
    if (!data?.accessToken || !data?.user) throw new Error('Invalid login response from server');
    setAccessToken(data.accessToken);
    setRecoveryRefreshToken(data.refreshToken || '');
    setUser(data.user);
    return data.user;
  }, []);

  const changePassword = useCallback(async (currentPassword, newPassword) => {
    await authApi.changePassword({ currentPassword, newPassword });
    clearSession();
  }, [clearSession]);

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } finally {
      clearSession();
    }
  }, [clearSession]);

  const value = useMemo(() => ({ user, ready, isAuthenticated: Boolean(user), login, logout, changePassword }), [user, ready, login, logout, changePassword]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}

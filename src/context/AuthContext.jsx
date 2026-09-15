import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { refreshAccessToken, setAccessToken, setSessionExpiredHandler } from '../services/api';
import { authApi } from '../services/domainApi';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  const clearSession = useCallback(() => {
    setAccessToken(null);
    setUser(null);
  }, []);

  const hydrate = useCallback(async () => {
    try {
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
    hydrate();
    return () => setSessionExpiredHandler(null);
  }, [clearSession, hydrate]);

  const login = useCallback(async (email, password) => {
    const response = await authApi.login({ email, password });
    const data = response.data?.data;
    if (!data?.accessToken || !data?.user) throw new Error('Invalid login response from server');
    setAccessToken(data.accessToken);
    setUser(data.user);
    return data.user;
  }, []);

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } finally {
      clearSession();
    }
  }, [clearSession]);

  const value = useMemo(() => ({ user, ready, isAuthenticated: Boolean(user), login, logout }), [user, ready, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}

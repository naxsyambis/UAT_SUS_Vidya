import { useState, useEffect, useCallback } from 'react';
import { AuthContext } from './AuthContext';
import * as authApi from '../api/auth';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  const applySession = useCallback((res) => {
    const nextUser = res?.user ?? res?.data?.user ?? res;
    const token = res?.token ?? res?.data?.token ?? 'mock-token';
    if (nextUser && typeof nextUser === 'object') {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(nextUser));
      setUser(nextUser);
    }
    return nextUser;
  }, []);

  useEffect(() => {
    let active = true;
    const init = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          const current = await authApi.getCurrentUser();
          if (active && current) {
            setUser(current);
          }
        }
      } catch {
        // abaikan jika belum login
      } finally {
        if (active) setLoading(false);
      }
    };
    init();
    return () => {
      active = false;
    };
  }, []);

  const login = async (credentials) => applySession(await authApi.login(credentials));
  const register = async (payload) => applySession(await authApi.register(payload));

  const completeOnboarding = async (payload) => {
    const data = await authApi.completeOnboarding(payload);
    return applySession(data);
  };

  const updateUser = (patch) => {
    setUser((prev) => {
      const updated = { ...(prev || {}), ...patch };
      localStorage.setItem('user', JSON.stringify(updated));
      return updated;
    });
  };

  const logout = async () => {
    await authApi.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        completeOnboarding,
        updateUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
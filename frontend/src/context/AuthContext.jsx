import { useCallback, useEffect, useState } from "react";

import { AuthContext } from "./authContextInstance";
import {
  getCurrentAdminRequest,
  loginAdminRequest,
  logoutAdminRequest,
} from "../services/authService";

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);

  const refreshSession = useCallback(async () => {
    try {
      const response = await getCurrentAdminRequest();
      setAdmin(response?.data || null);
      return response?.data || null;
    } catch {
      setAdmin(null);
      return null;
    } finally {
      setCheckingSession(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    getCurrentAdminRequest()
      .then((response) => {
        if (active) setAdmin(response?.data || null);
      })
      .catch(() => {
        if (active) setAdmin(null);
      })
      .finally(() => {
        if (active) setCheckingSession(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (credentials) => {
    const response = await loginAdminRequest(credentials);
    setAdmin(response?.data || null);
    return response?.data || null;
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutAdminRequest();
    } finally {
      setAdmin(null);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        admin,
        isAuthenticated: Boolean(admin),
        checkingSession,
        login,
        logout,
        refreshSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

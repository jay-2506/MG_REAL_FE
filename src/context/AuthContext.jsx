import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import {
  login as loginApi,
  register as registerApi,
  fetchCurrentUser,
  logoutRequest,
  adminLogin as adminLoginApi,
  fetchAdminUser,
  adminLogoutRequest,
} from '@/services/authService';

const AuthContext = createContext(null);

// The auth cookies are httpOnly, so the page cannot see them. These flags remember which
// sessions this browser logged into, so page load only checks those. Without them every
// visit calls /auth/me and /auth/admin/me, and the one you are not logged into fails with
// "Refresh token missing".
const WEB_HINT = 'mg_web_session';
const ADMIN_HINT = 'mg_admin_session';

function hasHint(key) {
  try {
    return localStorage.getItem(key) === '1';
  } catch {
    return true; // storage unavailable: fall back to always checking
  }
}

function setHint(key, on) {
  try {
    if (on) localStorage.setItem(key, '1');
    else localStorage.removeItem(key);
  } catch {
    // ignore
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [adminUser, setAdminUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function hydrateSessions() {
      const checkWeb = hasHint(WEB_HINT);
      const checkAdmin = hasHint(ADMIN_HINT);
      const [webResult, adminResult] = await Promise.allSettled([
        checkWeb ? fetchCurrentUser() : Promise.reject(new Error('no web session')),
        checkAdmin ? fetchAdminUser() : Promise.reject(new Error('no admin session')),
      ]);
      if (!active) return;
      const webOk = webResult.status === 'fulfilled';
      const adminOk = adminResult.status === 'fulfilled';
      setUser(webOk ? webResult.value : null);
      setAdminUser(adminOk ? adminResult.value : null);
      if (checkWeb && !webOk) setHint(WEB_HINT, false);
      if (checkAdmin && !adminOk) setHint(ADMIN_HINT, false);
      setAuthLoading(false);
    }
    hydrateSessions();
    return () => {
      active = false;
    };
  }, []);

  const loginWithCredentials = useCallback(async ({ email, password }) => {
    const loggedInUser = await loginApi({ email, password });
    setHint(WEB_HINT, true);
    setUser(loggedInUser);
    return loggedInUser;
  }, []);

  const registerAccount = useCallback(async (payload) => {
    const createdUser = await registerApi(payload);
    setHint(WEB_HINT, true);
    setUser(createdUser);
    return createdUser;
  }, []);

  const loginAdminWithCredentials = useCallback(async ({ email, password }) => {
    const loggedInAdmin = await adminLoginApi({ email, password });
    setHint(ADMIN_HINT, true);
    setAdminUser(loggedInAdmin);
    return loggedInAdmin;
  }, []);

  const updateLocalUser = useCallback((updates) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : prev));
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutRequest();
    } catch {
      // ignore network error on logout
    }
    setHint(WEB_HINT, false);
    setUser(null);
  }, []);

  const logoutAdmin = useCallback(async () => {
    try {
      await adminLogoutRequest();
    } catch {
      // ignore network error on logout
    }
    setHint(ADMIN_HINT, false);
    setAdminUser(null);
  }, []);

  const isAuthenticated = Boolean(user);
  const isStaff = Boolean(user && ['broker', 'admin', 'super_admin'].includes(user.role));
  const isAdmin = Boolean(adminUser && ['admin', 'super_admin'].includes(adminUser.role));

  return (
    <AuthContext.Provider
      value={{
        user,
        adminUser,
        authLoading,
        isAuthenticated,
        isStaff,
        isAdmin,
        loginWithCredentials,
        registerAccount,
        loginAdminWithCredentials,
        updateLocalUser,
        logout,
        logoutAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

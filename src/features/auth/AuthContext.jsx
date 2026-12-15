import React, { createContext, useContext, useMemo } from 'react';
import { initialStaff } from '../../data/staff';
import { usePersistentState } from '../../lib/storage';

const AuthContext = createContext(null);
const SESSION_KEY = 'ulu_pos_session';

const toSessionUser = ({ password: _password, ...safeUser }) => safeUser;

export function AuthProvider({ children }) {
  const [user, setUser] = usePersistentState(SESSION_KEY, null);

  const login = (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const found = initialStaff.find((staff) => staff.email.toLowerCase() === normalizedEmail);

    if (!found) {
      return { success: false, message: 'Email tidak terdaftar sebagai staf Ulu Coffee.' };
    }

    if (!found.active) {
      return { success: false, message: 'Akun ini sedang tidak aktif. Hubungi administrator.' };
    }

    if (found.password !== password) {
      return { success: false, message: 'Password yang Anda masukkan salah.' };
    }

    const sessionUser = toSessionUser(found);
    setUser(sessionUser);
    return { success: true, user: sessionUser };
  };

  const logout = () => setUser(null);

  const value = useMemo(
    () => ({
      user,
      login,
      logout,
      isAdmin: user?.role === 'admin',
      roleLabel: user?.role === 'admin' ? 'Administrator' : 'Kasir'
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth harus digunakan di dalam AuthProvider');
  }
  return context;
}

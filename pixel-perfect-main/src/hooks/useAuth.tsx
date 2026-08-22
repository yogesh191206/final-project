import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { getItem, setItem, STORAGE_KEYS } from '@/lib/storage';

interface AuthUser {
  name: string;
  email: string;
  role: 'user' | 'admin';
}

interface AuthState {
  user: AuthUser | null;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  signup: (name: string, email: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  updateProfile: (patch: Partial<AuthUser>) => void;
}

const AuthContext = createContext<AuthState | null>(null);

interface StoredUser extends AuthUser {
  password: string;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setUser(getItem<AuthUser | null>(STORAGE_KEYS.auth, null));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    setItem(STORAGE_KEYS.auth, user);
  }, [user, hydrated]);

  const login = useCallback((email: string, password: string) => {
    const users = getItem<StoredUser[]>('tamilmathi:users', []);
    // seed an admin account on first login attempt if none exist
    const seeded = users.length === 0 ? [{ name: 'நிர்வாகம்', email: 'admin@tamilmathi.com', password: 'admin123', role: 'admin' as const }] : users;
    const found = seeded.find((u) => u.email === email && u.password === password);
    if (!found) return { ok: false, error: 'தவறான மின்னஞ்சல் அல்லது கடவுச்சொல்.' };
    setItem('tamilmathi:users', seeded);
    setUser({ name: found.name, email: found.email, role: found.role });
    return { ok: true };
  }, []);

  const signup = useCallback((name: string, email: string, password: string) => {
    const users = getItem<StoredUser[]>('tamilmathi:users', []);
    if (users.some((u) => u.email === email)) return { ok: false, error: 'இந்த மின்னஞ்சல் ஏற்கனவே பதிவு செய்யப்பட்டுள்ளது.' };
    const newUser: StoredUser = { name, email, password, role: 'user' };
    setItem('tamilmathi:users', [...users, newUser]);
    setUser({ name, email, role: 'user' });
    return { ok: true };
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const updateProfile = useCallback((patch: Partial<AuthUser>) => {
    setUser((u) => (u ? { ...u, ...patch } : u));
  }, []);

  const value = useMemo<AuthState>(
    () => ({ user, login, signup, logout, updateProfile }),
    [user, login, signup, logout, updateProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

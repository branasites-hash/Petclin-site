import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  isAdmin: boolean;
  adminChecking: boolean;
  loading: boolean;
  configured: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminChecking, setAdminChecking] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }

    let listener: { subscription: { unsubscribe: () => void } } | null = null;

    async function refreshAdmin(userId: string | undefined) {
      if (!userId) {
        setIsAdmin(false);
        return;
      }
      setAdminChecking(true);
      const { data, error } = await supabase!
        .from('admin_users')
        .select('id')
        .eq('id', userId)
        .maybeSingle();
      setIsAdmin(!error && data !== null);
      setAdminChecking(false);
    }

    supabase.auth
      .getSession()
      .then(({ data }) => {
        setSession(data.session);
        return refreshAdmin(data.session?.user?.id);
      })
      .catch(() => {
        setSession(null);
        setIsAdmin(false);
      })
      .finally(() => {
        setLoading(false);
      });

    listener = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      void refreshAdmin(newSession?.user?.id);
    }).data;

    return () => {
      listener?.subscription.unsubscribe();
    };
  }, []);

  async function signIn(email: string, password: string) {
    if (!supabase) {
      return { error: 'Supabase não está configurado.' };
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error: error?.message ?? null };
  }

  async function signOut() {
    if (supabase) {
      await supabase.auth.signOut();
    }
  }

  return (
    <AuthContext.Provider
      value={{
        session,
        user: session?.user ?? null,
        isAdmin,
        adminChecking,
        loading,
        configured: isSupabaseConfigured,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}

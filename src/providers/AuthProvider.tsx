'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { User, Session, Provider } from '@supabase/supabase-js';
import { createSupabaseBrowserClient } from '@/lib/supabase/browser';

export type AccountType = 'client' | 'company';

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  isLoading: boolean;
  /** 'company' if the user is an active company_agents member; otherwise 'client'. */
  accountType: AccountType | null;
  /** Resolved company id if the user is a company member. */
  companyId: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  signInWithOAuth: (provider: Provider) => Promise<void>;
  /** Re-resolve the user's account type. Useful after a company is just registered. */
  refreshAccountType: () => Promise<AccountType | null>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  session: null,
  isLoading: true,
  accountType: null,
  companyId: null,
  signIn: async () => {},
  signOut: async () => {},
  signInWithOAuth: async () => {},
  refreshAccountType: async () => null,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [accountType, setAccountType] = useState<AccountType | null>(null);
  const [companyId, setCompanyId] = useState<string | null>(null);

  // Stable reference — avoids re-creating on every render
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);

  const resolveAccountType = useCallback(async (uid: string): Promise<AccountType> => {
    try {
      const { data, error } = await supabase
        .from('company_agents')
        .select('company_id')
        .eq('user_id', uid)
        .eq('is_active', true)
        .limit(1)
        .maybeSingle();
      if (error || !data) {
        setCompanyId(null);
        setAccountType('client');
        return 'client';
      }
      setCompanyId(data.company_id);
      setAccountType('company');
      return 'company';
    } catch {
      setCompanyId(null);
      setAccountType('client');
      return 'client';
    }
  }, [supabase]);

  useEffect(() => {
    let mounted = true;

    const init = async () => {
      try {
        const { data } = await supabase.auth.getSession();
        if (!mounted) return;
        setSession(data.session);
        setUser(data.session?.user ?? null);
        if (data.session?.user) {
          await resolveAccountType(data.session.user.id);
        } else {
          setAccountType(null);
          setCompanyId(null);
        }
      } catch {
        // Auth init failed — treat as logged out
      } finally {
        if (mounted) setIsLoading(false);
      }
    };

    init();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!mounted) return;
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        try {
          await resolveAccountType(session.user.id);
        } catch {
          setAccountType('client');
          setCompanyId(null);
        }
      } else {
        setAccountType(null);
        setCompanyId(null);
      }
      setIsLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [resolveAccountType, supabase]);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setAccountType(null);
    setCompanyId(null);
  };

  const signInWithOAuth = async (provider: Provider) => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback` },
    });
    if (error) throw error;
  };

  const refreshAccountType = async (): Promise<AccountType | null> => {
    if (!user) return null;
    return resolveAccountType(user.id);
  };

  return (
    <AuthContext.Provider value={{ user, session, isLoading, accountType, companyId, signIn, signOut, signInWithOAuth, refreshAccountType }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

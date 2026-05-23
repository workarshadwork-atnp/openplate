"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";
import type { Profile } from "@/types/database";
import type { JoinIntent } from "@/lib/actions/cohort-enrollment";

interface AuthContextValue {
  user: User | null;
  profile: Profile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  needsOnboarding: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (
    email: string,
    password: string,
    options?: { joinIntent?: JoinIntent },
  ) => Promise<{ error?: string; joinIntentForcedToViewer?: boolean }>;
  signInWithGoogle: (options?: { joinIntent?: JoinIntent }) => Promise<void>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const supabase = useMemo(() => createClient(), []);
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchProfile = useCallback(
    async (userId: string) => {
      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();
      setProfile(data ?? null);
      return data;
    },
    [supabase],
  );

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data: { user: u } }) => {
      setUser(u);
      if (u) await fetchProfile(u.id);
      setIsLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      const u = session?.user ?? null;
      setUser(u);
      if (u) {
        await fetchProfile(u.id);
      } else {
        setProfile(null);
      }
      if (event === "SIGNED_OUT") {
        setProfile(null);
        router.push("/");
      }
    });

    return () => subscription.unsubscribe();
  }, [supabase, fetchProfile, router]);

  const signIn = useCallback(
    async (email: string, password: string) => {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) return { error: error.message };
      router.push("/dashboard");
      return {};
    },
    [supabase, router],
  );

  const signUp = useCallback(
    async (
      email: string,
      password: string,
      options?: { joinIntent?: JoinIntent },
    ) => {
      const intent: JoinIntent = options?.joinIntent ?? "viewer";
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) return { error: error.message };
      if (data.user) {
        await supabase.from("profiles").upsert(
          {
            id: data.user.id,
            email: data.user.email ?? email,
            account_role: "viewer",
          },
          { onConflict: "id" },
        );
        const { applyJoinIntentAfterSignUp } = await import(
          "@/lib/actions/cohort-enrollment",
        );
        const result = await applyJoinIntentAfterSignUp(intent);
        router.push("/onboarding");
        return {
          joinIntentForcedToViewer:
            intent === "competitor" &&
            result.role === "viewer" &&
            result.cohortFull === true,
        };
      }
      router.push("/onboarding");
      return {};
    },
    [supabase, router],
  );

  const signInWithGoogle = useCallback(
    async (oauthOptions?: { joinIntent?: JoinIntent }) => {
      if (typeof document !== "undefined" && oauthOptions?.joinIntent) {
        document.cookie = `join_intent=${oauthOptions.joinIntent}; path=/; max-age=600; SameSite=Lax`;
      }
      await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      });
    },
    [supabase],
  );

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    router.push("/");
  }, [supabase, router]);

  const refreshProfile = useCallback(async () => {
    if (user) await fetchProfile(user.id);
  }, [user, fetchProfile]);

  const needsOnboarding = !!user && !!profile && !profile.handle;

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      profile,
      isLoading,
      isAuthenticated: !!user,
      needsOnboarding,
      signIn,
      signUp,
      signInWithGoogle,
      signOut,
      refreshProfile,
    }),
    [
      user,
      profile,
      isLoading,
      needsOnboarding,
      signIn,
      signUp,
      signInWithGoogle,
      signOut,
      refreshProfile,
    ],
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export type { Profile };

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

interface AuthUser {
  id: string;
  email: string;
  name: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  purchases: string[];
  signIn: (email: string, name?: string) => void;
  signOut: () => void;
  grantPurchase: (guideSlug: string) => void;
  hasPurchased: (guideSlug?: string) => boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const USER_KEY = "editxsubh-user";
const PURCHASES_KEY = "editxsubh-purchases";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [purchases, setPurchases] = useState<string[]>([]);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = window.localStorage.getItem(USER_KEY);
    const savedPurchases = window.localStorage.getItem(PURCHASES_KEY);

    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedPurchases) setPurchases(JSON.parse(savedPurchases));
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    purchases,
    signIn: (email, name) => {
      const nextUser = {
        id: email.toLowerCase(),
        email,
        name: name?.trim() || email.split("@")[0],
      };

      setUser(nextUser);
      window.localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
      toast({ title: "Logged in", description: `Welcome back, ${nextUser.name}.` });
    },
    signOut: () => {
      setUser(null);
      setPurchases([]);
      window.localStorage.removeItem(USER_KEY);
      window.localStorage.removeItem(PURCHASES_KEY);
      toast({ title: "Logged out", description: "Your local session has been cleared." });
      navigate("/");
    },
    grantPurchase: (guideSlug) => {
      setPurchases((current) => {
        if (current.includes(guideSlug)) return current;
        const next = [...current, guideSlug];
        window.localStorage.setItem(PURCHASES_KEY, JSON.stringify(next));
        return next;
      });
    },
    hasPurchased: (guideSlug) => (guideSlug ? purchases.includes(guideSlug) : false),
  }), [navigate, purchases, toast, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { User } from "../types";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signUp: (params: { name: string; email: string; password?: string; role?: string }) => Promise<User>;
  signIn: (params: { email: string; password?: string }) => Promise<User>;
  signOut: () => Promise<void>;
  updateProfile: (patch: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

const USER_KEY = "@freelanceshield/user";
const USERS_DB_KEY = "@freelanceshield/users_db";

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(USER_KEY);
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch (e) {
      console.warn("Failed to load session", e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getUsersDb = useCallback((): Record<string, any> => {
    try {
      const raw = localStorage.getItem(USERS_DB_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }, []);

  const signUp = useCallback(
    async ({ name, email, password, role }: { name: string; email: string; password?: string; role?: string }) => {
      const db = getUsersDb();
      const lowerEmail = email.toLowerCase().trim();

      if (db[lowerEmail]) {
        throw new Error("An account with this email already exists.");
      }

      const newUser: User = {
        name,
        email: lowerEmail,
        role: role || "Freelancer",
        plan: "Enterprise Shield Active",
        createdAt: new Date().toISOString(),
      };

      // In real app, we save password in DB
      db[lowerEmail] = { ...newUser, password };
      localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
      localStorage.setItem(USER_KEY, JSON.stringify(newUser));
      setUser(newUser);
      return newUser;
    },
    [getUsersDb]
  );

  const signIn = useCallback(
    async ({ email, password }: { email: string; password?: string }) => {
      const db = getUsersDb();
      const lowerEmail = email.toLowerCase().trim();

      const matched = db[lowerEmail];
      if (!matched) {
        // As a prototype fallback, if no user exists, let them log in or register automatically
        // Let's create an account automatically or throw error, but for FreelanceShield, throwing error acts normally.
        throw new Error("No account found with this email. Please sign up.");
      }

      if (password && matched.password && matched.password !== password) {
        throw new Error("Invalid password. Please try again.");
      }

      const loggedInUser: User = {
        name: matched.name,
        email: matched.email,
        role: matched.role,
        plan: matched.plan || "Enterprise Shield Active",
        createdAt: matched.createdAt,
      };

      localStorage.setItem(USER_KEY, JSON.stringify(loggedInUser));
      setUser(loggedInUser);
      return loggedInUser;
    },
    [getUsersDb]
  );

  const signOut = useCallback(async () => {
    localStorage.removeItem(USER_KEY);
    setUser(null);
  }, []);

  const updateProfile = useCallback(
    async (patch: Partial<User>) => {
      if (!user) return;
      const updated = { ...user, ...patch };
      localStorage.setItem(USER_KEY, JSON.stringify(updated));
      setUser(updated);

      const db = getUsersDb();
      const lowerEmail = user.email.toLowerCase();
      if (db[lowerEmail]) {
        db[lowerEmail] = { ...db[lowerEmail], ...patch };
        localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
      }
    },
    [user, getUsersDb]
  );

  return (
    <AuthContext.Provider value={{ user, isLoading, signUp, signIn, signOut, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

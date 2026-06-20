import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { Project, Conversation, Transaction, PlatformStatus, BanAlert, PayoutMethod } from "../types";
import {
  seedProjects,
  seedConversations,
  seedTransactions,
  seedPlatformStatus,
  seedBanAlerts,
  seedPayoutMethods,
} from "../data/seedData";

interface AppDataContextType {
  projects: Project[];
  conversations: Conversation[];
  transactions: Transaction[];
  platformStatus: PlatformStatus[];
  banAlerts: BanAlert[];
  payoutMethods: PayoutMethod[];
  balance: number;
  unreadCount: number;
  activeBlocksCount: number;
  sendMessage: (conversationId: string, text: string) => void;
  markConversationRead: (conversationId: string) => void;
  addProject: (project: Omit<Project, 'id' | 'progress' | 'color'>) => void;
  updateProjectProgress: (projectId: string, progress: number) => void;
  withdraw: (amount: number, methodName: string) => void;
}

const AppDataContext = createContext<AppDataContextType | null>(null);

const STORAGE_KEY = "@freelanceshield/app_data_v1";

export const AppDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>(seedProjects);
  const [conversations, setConversations] = useState<Conversation[]>(seedConversations);
  const [transactions, setTransactions] = useState<Transaction[]>(seedTransactions);
  const [platformStatus] = useState<PlatformStatus[]>(seedPlatformStatus);
  const [banAlerts] = useState<BanAlert[]>(seedBanAlerts);
  const [payoutMethods, setPayoutMethods] = useState<PayoutMethod[]>(seedPayoutMethods);
  const [loaded, setLoaded] = useState(false);

  // Load from localStorage on first mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.projects) setProjects(parsed.projects);
        if (parsed.conversations) setConversations(parsed.conversations);
        if (parsed.transactions) setTransactions(parsed.transactions);
        if (parsed.payoutMethods) setPayoutMethods(parsed.payoutMethods);
      }
    } catch (e) {
      console.warn("Failed to load app data from localStorage", e);
    } finally {
      setLoaded(true);
    }
  }, []);

  // Save to localStorage when database changes
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ projects, conversations, transactions, payoutMethods })
      );
    } catch (e) {
      console.warn("Failed to save app data to localStorage", e);
    }
  }, [projects, conversations, transactions, payoutMethods, loaded]);

  const sendMessage = useCallback((conversationId: string, text: string) => {
    if (!text || !text.trim()) return;
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== conversationId) return c;
        const newMsg = {
          id: `m${Date.now()}`,
          from: "me" as const,
          text: text.trim(),
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        return {
          ...c,
          messages: [...c.messages, newMsg],
          unread: false,
          lastTime: "Just now",
        };
      })
    );
  }, []);

  const markConversationRead = useCallback((conversationId: string) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === conversationId ? { ...c, unread: false } : c))
    );
  }, []);

  const addProject = useCallback((newProj: Omit<Project, 'id' | 'progress' | 'color'>) => {
    const colors: ('blue' | 'accent' | 'amber' | 'red')[] = ['blue', 'accent', 'amber', 'red'];
    setProjects((prev) => [
      {
        ...newProj,
        id: `p${Date.now()}`,
        progress: 0,
        color: colors[prev.length % colors.length],
      },
      ...prev,
    ]);
  }, []);

  const updateProjectProgress = useCallback((projectId: string, progress: number) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? { ...p, progress: Math.min(1, Math.max(0, Math.round(progress * 10) / 10)) }
          : p
      )
    );
  }, []);

  const withdraw = useCallback((amount: number, methodName: string) => {
    setTransactions((prev) => [
      {
        id: `t${Date.now()}`,
        name: `Withdrawal to ${methodName}`,
        method: "",
        time: "Just now",
        amount,
        type: "debit",
      },
      ...prev,
    ]);
  }, []);

  // Compute stats
  const balance = transactions.reduce(
    (sum, t) => (t.type === "credit" ? sum + t.amount : sum - t.amount),
    0
  );

  const unreadCount = conversations.filter((c) => c.unread).length;
  const activeBlocksCount = banAlerts.filter((b) => b.status === "blocked").length;

  return (
    <AppDataContext.Provider
      value={{
        projects,
        conversations,
        transactions,
        platformStatus,
        banAlerts,
        payoutMethods,
        balance,
        unreadCount,
        activeBlocksCount,
        sendMessage,
        markConversationRead,
        addProject,
        updateProjectProgress,
        withdraw,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
};

export const useAppData = () => {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error("useAppData must be used within AppDataProvider");
  return ctx;
};

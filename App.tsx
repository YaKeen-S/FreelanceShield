import React, { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { AppDataProvider, useAppData } from "./context/AppDataContext";
import { LoginScreen } from "./screens/LoginScreen";
import { SignupScreen } from "./screens/SignupScreen";
import { DashboardScreen } from "./screens/DashboardScreen";
import { AccessScreen } from "./screens/AccessScreen";
import { CommsScreen } from "./screens/CommsScreen";
import { PaymentsScreen } from "./screens/PaymentsScreen";
import { BanAlertScreen } from "./screens/BanAlertScreen";
import { ProjectsScreen } from "./screens/ProjectsScreen";
import { ProfileScreen } from "./screens/ProfileScreen";
import {
  ShieldCheck,
  Home,
  Wifi,
  MessageSquare,
  CreditCard,
  AlertTriangle,
  Briefcase,
  User,
  LogOut,
  Menu,
  X
} from "lucide-react";

const MainAppContent: React.FC = () => {
  const { user, isLoading } = useAuth();
  const { unreadCount, activeBlocksCount } = useAppData();
  
  // Local navigation states
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [isRegistering, setIsRegistering] = useState<boolean>(false);
  const [selectedConvoId, setSelectedConvoId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const handleOpenConversation = (convoId: string) => {
    setSelectedConvoId(convoId);
    setActiveTab("comms");
  };

  // If session is loading, show loading spinner
  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center font-sans">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm font-semibold text-text-secondary tracking-wide select-none animate-pulse">
            Booting Secure Shield Workspace...
          </p>
        </div>
      </div>
    );
  }

  // If user is not logged in, render authentication screens
  if (!user) {
    return isRegistering ? (
      <SignupScreen onNavigateToLogin={() => setIsRegistering(false)} />
    ) : (
      <LoginScreen onNavigateToSignup={() => setIsRegistering(true)} />
    );
  }

  // Sidebar selector tabs
  const navigationTabs = [
    { id: "dashboard", label: "Dashboard", icon: <Home size={18} /> },
    { id: "access", label: "Access & VPN", icon: <Wifi size={18} /> },
    { id: "comms", label: "Secure Comms", icon: <MessageSquare size={18} />, badge: unreadCount },
    { id: "payments", label: "Payments", icon: <CreditCard size={18} /> },
    { id: "alerts", label: "PTA Alerts", icon: <AlertTriangle size={18} />, badge: activeBlocksCount },
    { id: "projects", label: "Projects", icon: <Briefcase size={18} /> },
    { id: "profile", label: "Profile Settings", icon: <User size={18} /> },
  ];

  // Render matching tab component
  const renderTabContent = () => {
    switch (activeTab) {
      case "access":
        return <AccessScreen />;
      case "comms":
        return <CommsScreen initialActiveConvoId={selectedConvoId} />;
      case "payments":
        return <PaymentsScreen />;
      case "alerts":
        return <BanAlertScreen />;
      case "projects":
        return <ProjectsScreen />;
      case "profile":
        return <ProfileScreen />;
      case "dashboard":
      default:
        return (
          <DashboardScreen
            onNavigateToTab={(tabId) => {
              setActiveTab(tabId);
              setSelectedConvoId(null);
            }}
            onOpenConversation={handleOpenConversation}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-bg-base text-text-primary flex flex-col md:flex-row relative">
      {/* Desktop left sidebar navigation panel */}
      <aside className="hidden md:flex flex-col w-64 shrink-0 bg-bg-surface border-r border-white/5 sticky top-0 h-screen p-5 select-none z-30 justify-between">
        <div className="space-y-7">
          {/* Glowing brand icon */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shadow-lg shadow-accent/5">
              <ShieldCheck size={20} />
            </div>
            <div>
              <span className="font-display font-bold text-white text-base tracking-tight leading-tight block">
                Freelance<span className="text-accent">Shield</span>
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-text-secondary leading-none block mt-1 font-mono">
                Active Protect
              </span>
            </div>
          </div>

          {/* Nav links selections item lists */}
          <nav className="space-y-1.5 font-sans font-semibold text-xs md:text-sm">
            {navigationTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    if (tab.id !== "comms") setSelectedConvoId(null);
                  }}
                  className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-xl border text-left cursor-pointer transition-all duration-300 ${
                    isActive
                      ? "bg-accent/15 border-accent/20 text-accent font-bold shadow-md shadow-accent/5"
                      : "bg-transparent border-transparent hover:bg-white/5 text-text-secondary hover:text-white"
                  }`}
                >
                  <span className="shrink-0">{tab.icon}</span>
                  <span className="flex-1 truncate">{tab.label}</span>
                  {tab.badge !== undefined && tab.badge > 0 && (
                    <span className="shrink-0 text-[10px] font-mono font-bold bg-accent text-bg-base px-2 py-0.5 rounded-full shadow-sm shadow-accent/50 animate-pulse">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Small avatar sidebar footer */}
        <div className="border-t border-white/5 pt-4">
          <div className="flex items-center gap-3 p-1 rounded-xl">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center font-display font-black text-xs text-bg-base shadow-md shadow-accent/10 select-none">
              {(user.name || "U").substring(0, 2).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0 font-sans">
              <div className="text-xs font-semibold text-white truncate leading-tight">{user.name}</div>
              <div className="text-[10px] text-accent font-mono truncate leading-none mt-1 uppercase tracking-wider">
                {user.plan || "Pro Shield"}
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile top utility appheader panel */}
      <header className="md:hidden bg-bg-surface border-b border-white/5 px-5 py-4 shrink-0 flex items-center justify-between z-30 sticky top-0 select-none">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/25 flex items-center justify-center text-accent">
            <ShieldCheck size={18} />
          </div>
          <span className="font-display font-extrabold text-white text-sm tracking-tight">
            Freelance<span className="text-accent">Shield</span>
          </span>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="w-10 h-10 rounded-lg flex items-center justify-center bg-bg-hover hover:bg-white/5 border border-white/5 text-text-secondary hover:text-white"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Mobile navigation side menu pane overlay */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="md:hidden fixed inset-0 top-[4.6rem] bg-black/60 z-20 transition-all duration-300 font-sans font-semibold text-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-64 bg-bg-surface h-full border-r border-white/5 p-5 flex flex-col justify-between"
          >
            <nav className="space-y-1.5 pt-2">
              {navigationTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      if (tab.id !== "comms") setSelectedConvoId(null);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-xl border text-left cursor-pointer transition-all duration-200 ${
                      isActive
                        ? "bg-accent/15 border-accent/20 text-accent font-bold"
                        : "bg-transparent border-transparent hover:bg-white/5 text-text-secondary"
                    }`}
                  >
                    <span>{tab.icon}</span>
                    <span className="flex-1 truncate">{tab.label}</span>
                    {tab.badge !== undefined && tab.badge > 0 && (
                      <span className="text-[10px] font-mono font-bold bg-accent text-bg-base px-2 py-0.5 rounded-full">
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="border-t border-white/5 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center font-display font-black text-xs text-bg-base">
                  {(user.name || "U").substring(0, 2).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-white truncate">{user.name}</div>
                  <div className="text-[10px] text-accent font-mono truncate">{user.plan || "Pro Shield"}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main active subpanel body content container section */}
      <main className="flex-1 p-6 md:p-8 lg:p-10 overflow-y-auto w-full md:max-w-5xl lg:max-w-7xl mx-auto h-[calc(100vh-4.6rem)] md:h-screen">
        {/* Render animated screen panel dynamically */}
        <div className="h-full">
          {renderTabContent()}
        </div>
      </main>
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppDataProvider>
        <MainAppContent />
      </AppDataProvider>
    </AuthProvider>
  );
}

import React from "react";
import { useAuth } from "../context/AuthContext";
import { Card } from "../components/Card";
import { User, Bell, CreditCard, Shield, ShieldCheck, LogOut, Info, Lock, ChevronRight, HelpCircle, FileText } from "lucide-react";

export const ProfileScreen: React.FC = () => {
  const { user, signOut } = useAuth();

  const handleLogout = async () => {
    const confirm = window.confirm("Are you sure you want to log out?");
    if (confirm) {
      await signOut();
    }
  };

  const nameInitials = (user?.name || "U")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const accountRows = [
    { title: "Edit premium profile", desc: "Modify whitelisting company metadata", icon: <User size={16} /> },
    { title: "Notification toggles", desc: "Configure sound alerts for PTA drops", icon: <Bell size={16} /> },
    { title: "Subscription status", desc: "Manage billing & active license period", icon: <CreditCard size={16} /> },
    { title: "Security & 2FA keys", desc: "Sign lock keys for encryption nodes", icon: <Lock size={16} /> },
  ];

  const supportRows = [
    { title: "Smart Help center", desc: "Browse tutorials & manual unblock sheets", icon: <HelpCircle size={16} /> },
    { title: "Terms & Privacy rules", desc: "Zero telemetry data storage statements", icon: <FileText size={16} /> },
    { title: "About FreelanceShield", desc: "Core tunnel developers and legal board", icon: <Info size={16} /> },
  ];

  return (
    <div className="space-y-6 font-sans">
      {/* Centered Profile Hero details header */}
      <div className="bg-bg-card border border-white/5 p-6 md:p-8 rounded-3xl flex flex-col items-center text-center shadow-xl shadow-black/30 relative overflow-hidden shrink-0">
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-2xl -mr-6 -mt-6" />
        
        {/* Glowing circular avatar */}
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-accent border border-accent/20 flex items-center justify-center font-display font-black text-bg-base text-xl md:text-2xl shadow-xl shadow-accent/15 select-none transition-all duration-300">
          {nameInitials}
        </div>

        <h3 className="font-display font-bold text-lg md:text-xl text-white mt-4 leading-tight">{user?.name}</h3>
        <p className="text-xs text-text-secondary mt-1 tracking-tight">{user?.email}</p>

        {/* plan badge */}
        <div className="inline-flex items-center gap-1.5 bg-accent/10 border border-accent/25 text-accent rounded-full text-xs font-mono font-bold px-3.5 py-1.5 mt-4 select-none shadow-sm shadow-accent/5">
          <Shield size={12} className="fill-accent/15 shrink-0" />
          <span>{user?.plan || "Pro Shield Enabled"}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Side: Account settings lists */}
        <div className="space-y-3">
          <h3 className="font-display font-semibold text-xs text-text-secondary uppercase tracking-wider mb-1 px-1">
            Account Management
          </h3>

          <Card className="divide-y divide-white/5 space-y-3.5">
            {accountRows.map((r, idx) => (
              <div
                key={r.title}
                className={`flex items-center justify-between group cursor-pointer ${
                  idx === 0 ? "" : "pt-3.5"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-bg-surface border border-white/5 flex items-center justify-center text-style text-text-secondary transition-colors group-hover:text-accent group-hover:border-accent/20 duration-300">
                    {r.icon}
                  </div>
                  <div className="text-left font-sans">
                    <h5 className="font-semibold text-sm text-white group-hover:text-accent duration-200">
                      {r.title}
                    </h5>
                    <p className="text-[11px] text-text-secondary leading-tight mt-0.5">{r.desc}</p>
                  </div>
                </div>
                <ChevronRight size={14} className="text-text-muted transition-transform group-hover:translate-x-0.5 duration-200" />
              </div>
            ))}
          </Card>
        </div>

        {/* Right Side: Support settings lists & logout panel */}
        <div className="space-y-3 flex flex-col justify-between h-full">
          <div className="space-y-3">
            <h3 className="font-display font-semibold text-xs text-text-secondary uppercase tracking-wider mb-1 px-1">
              Knowledge & Support
            </h3>

            <Card className="divide-y divide-white/5 space-y-3.5">
              {supportRows.map((r, idx) => (
                <div
                  key={r.title}
                  className={`flex items-center justify-between group cursor-pointer ${
                    idx === 0 ? "" : "pt-3.5"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-bg-surface border border-white/5 flex items-center justify-center text-style text-text-secondary transition-colors group-hover:text-accent group-hover:border-accent/20 duration-300">
                      {r.icon}
                    </div>
                    <div className="text-left font-sans">
                      <h5 className="font-semibold text-sm text-white group-hover:text-accent duration-200">
                        {r.title}
                      </h5>
                      <p className="text-[11px] text-text-secondary leading-tight mt-0.5">{r.desc}</p>
                    </div>
                  </div>
                  <ChevronRight size={14} className="text-text-muted transition-transform group-hover:translate-x-0.5 duration-200" />
                </div>
              ))}
            </Card>
          </div>

          <div className="pt-3 lg:pt-0">
            {/* Sign out button */}
            <button
              onClick={handleLogout}
              className="w-full bg-red-brand/10 border border-red-brand/20 hover:bg-red-brand/15 text-red-brand font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer font-sans"
            >
              <LogOut size={16} />
              <span>Sign out from Shield Workspace</span>
            </button>
            <span className="block text-center text-[10px] uppercase font-bold tracking-widest text-text-muted mt-4 font-mono select-none">
              FreelanceShield Secure Terminal v1.0.0
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProfileScreen;

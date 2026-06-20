import React from "react";
import { useAuth } from "../context/AuthContext";
import { useAppData } from "../context/AppDataContext";
import { Card } from "../components/Card";
import { ShieldBanner } from "../components/ShieldBanner";
import { Briefcase, MessageSquare, ArrowRight, TrendingUp } from "lucide-react";

interface DashboardScreenProps {
  onNavigateToTab: (tabId: string) => void;
  onOpenConversation: (convoId: string) => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  onNavigateToTab,
  onOpenConversation,
}) => {
  const { user } = useAuth();
  const { projects, conversations, balance, unreadCount } = useAppData();

  const firstName = user?.name?.split(" ")[0] || "there";

  const colorMap = {
    blue: "bg-blue-brand-dim text-blue-brand border-blue-brand/20",
    accent: "bg-accent/10 text-accent border-accent/20",
    amber: "bg-amber-brand-dim text-amber-brand border-amber-brand/20",
    red: "bg-red-brand-dim text-red-brand border-red-brand/20",
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header welcome */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white tracking-tight">
            Good morning, {firstName} 👋
          </h2>
          <p className="text-sm text-text-secondary mt-1">
            Harnessing secure connections and whitelisted proxies for continuous workflow.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center font-display font-semibold text-accent shadow-lg shadow-accent/5">
            {firstName.substring(0, 2).toUpperCase()}
          </div>
          <div className="text-left font-mono">
            <div className="text-xs font-bold text-white leading-tight">{user?.name}</div>
            <div className="text-[10px] uppercase tracking-wider text-accent leading-none mt-1">
              Active Member
            </div>
          </div>
        </div>
      </div>

      {/* Main Whitelist Protected Shield Status Banner */}
      <ShieldBanner
        title="Whitelisted Network Connection Secured"
        description="Regionally routed via Karachi KHI-01 node. Freelance networks (Upwork, Fiverr, Toptal) all fully operational. Latency verified 2 mins ago."
        statValue="99.2%"
        statLabel="Uptime this month"
        variant="accent"
      />

      {/* Grid Status Bento Tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover:-translate-y-1 hover:border-accent/10 duration-300">
          <span className="text-[10px] uppercase font-bold text-text-secondary tracking-widest block font-mono">
            Available Balance
          </span>
          <div className="text-2xl md:text-3xl font-display font-black text-white mt-1.5 leading-none">
            ${balance}
          </div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-accent mt-3 select-none">
            <TrendingUp size={14} />
            <span>Ready to withdraw</span>
          </div>
        </Card>

        <Card className="hover:-translate-y-1 hover:border-amber-brand/10 duration-300">
          <span className="text-[10px] uppercase font-bold text-text-secondary tracking-widest block font-mono">
            Active Projects
          </span>
          <div className="text-2xl md:text-3xl font-display font-black text-white mt-1.5 leading-none">
            {projects.length}
          </div>
          <div className="text-xs font-semibold text-amber-brand mt-3 font-mono">
            {projects.filter((p) => p.progress < 0.5).length} due this week
          </div>
        </Card>

        <Card className="hover:-translate-y-1 hover:border-accent/10 duration-300">
          <span className="text-[10px] uppercase font-bold text-text-secondary tracking-widest block font-mono">
            VPN Proxy Status
          </span>
          <div className="text-xl md:text-2xl font-display font-black text-accent mt-2 leading-none">
            Registered
          </div>
          <div className="text-xs font-semibold text-accent/80 mt-3 font-mono">
            PTA Whitelist Active
          </div>
        </Card>

        <Card className="hover:-translate-y-1 hover:border-amber-brand/10 duration-300">
          <span className="text-[10px] uppercase font-bold text-text-secondary tracking-widest block font-mono">
            Unread Client Comms
          </span>
          <div className="text-2xl md:text-3xl font-display font-black text-white mt-1.5 leading-none">
            {unreadCount}
          </div>
          <div className="text-xs font-semibold text-amber-brand mt-3 font-mono">
            Pending response
          </div>
        </Card>
      </div>

      {/* Main lists section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Projects Widget */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-semibold text-base text-white">Active Projects</h3>
            <button
              onClick={() => onNavigateToTab("projects")}
              className="text-xs font-semibold text-accent flex items-center gap-1 hover:underline cursor-pointer"
            >
              <span>View all projects</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <Card className="space-y-4">
            {projects.slice(0, 3).map((p, idx) => {
              const borderStyles = idx < Math.min(2, projects.length - 1) ? "border-b border-white/5 pb-3" : "";
              return (
                <div key={p.id} className={`flex items-start gap-4.5 ${borderStyles}`}>
                  <div
                    className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center border ${
                      colorMap[p.color] || colorMap.blue
                    }`}
                  >
                    <Briefcase size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className="font-sans font-semibold text-sm text-white truncate">{p.name}</h5>
                    <p className="text-xs text-text-secondary mt-0.5">{p.client} · Due {p.due}</p>
                    {/* Tiny visual progress bar */}
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mt-2.5">
                      <div
                        className="bg-accent h-full rounded-full transition-all duration-500"
                        style={{ width: `${p.progress * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-sans font-bold text-accent text-sm">${p.amount}</span>
                    <span className="text-[10px] uppercase font-bold text-text-secondary block tracking-wider mt-1.5 font-mono">
                      {Math.round(p.progress * 100)}%
                    </span>
                  </div>
                </div>
              );
            })}
          </Card>
        </div>

        {/* Recent Client Messages Widget */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-semibold text-base text-white">Recent Messages</h3>
            <button
              onClick={() => onNavigateToTab("comms")}
              className="text-xs font-semibold text-accent flex items-center gap-1 hover:underline cursor-pointer"
            >
              <span>Secure comms</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <Card className="space-y-4">
            {conversations.slice(0, 3).map((c, idx) => {
              const lastMsg = c.messages[c.messages.length - 1];
              const borderStyles = idx < Math.min(2, conversations.length - 1) ? "border-b border-white/5 pb-3" : "";
              return (
                <div
                  key={c.id}
                  onClick={() => onOpenConversation(c.id)}
                  className={`flex items-start gap-4.5 cursor-pointer group ${borderStyles}`}
                >
                  <div
                    className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center font-display font-bold text-xs border ${
                      colorMap[c.color] || colorMap.blue
                    }`}
                  >
                    {c.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <h5 className="font-sans font-semibold text-sm text-white group-hover:text-accent duration-200">
                        {c.name} <span className="text-[10px] uppercase text-text-secondary tracking-widest font-mono ml-1 font-semibold">{c.location}</span>
                      </h5>
                      <span className="text-[10px] text-text-muted font-mono shrink-0">{c.lastTime}</span>
                    </div>
                    <p className={`text-xs mt-1 truncate ${c.unread ? "text-accent font-medium font-sans" : "text-text-secondary"}`}>
                      {lastMsg?.text}
                    </p>
                  </div>
                  {c.unread && (
                    <div className="w-2.5 h-2.5 shrink-0 bg-accent rounded-full border border-bg-card shadow-lg shadow-accent/50 self-center" />
                  )}
                </div>
              );
            })}
          </Card>
        </div>
      </div>
    </div>
  );
};
export default DashboardScreen;

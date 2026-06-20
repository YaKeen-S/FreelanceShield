import React, { useState } from "react";
import { useAppData } from "../context/AppDataContext";
import { Card } from "../components/Card";
import { Pill } from "../components/Pill";
import { ShieldBanner } from "../components/ShieldBanner";
import { Wifi, Plus, Globe, CheckCircle, RefreshCcw } from "lucide-react";

export const AccessScreen: React.FC = () => {
  const { platformStatus } = useAppData();
  
  // Custom nodes simulated state
  const [selectedNode, setSelectedNode] = useState("Karachi (KHI-01)");
  const [latency, setLatency] = useState("12ms");
  const [ips, setIps] = useState(["103.41.13.25", "116.58.21.90"]);
  const [newIpInput, setNewIpInput] = useState("");
  const [showAddIp, setShowAddIp] = useState(false);
  const [changingNode, setChangingNode] = useState(false);

  const statusVariantMap = {
    accessible: "green" as const,
    intermittent: "amber" as const,
    blocked: "red" as const,
  };

  const statusLabelMap = {
    accessible: "Accessible",
    intermittent: "Intermittent",
    blocked: "Blocked",
  };

  const handleNodeChange = (nodeName: string, lat: string) => {
    setChangingNode(true);
    setTimeout(() => {
      setSelectedNode(nodeName);
      setLatency(lat);
      setChangingNode(false);
    }, 600);
  };

  const handleAddIp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIpInput.trim()) return;
    setIps((prev) => [...prev, newIpInput.trim()]);
    setNewIpInput("");
    setShowAddIp(false);
  };

  return (
    <div className="space-y-6 font-sans">
      <ShieldBanner
        icon="wifi"
        title="PTA Proxy Connection Verifier"
        description={`Current node active: ${selectedNode} | Core Whitelist Verified Nov 2025`}
        statValue={changingNode ? "..." : latency}
        statLabel={changingNode ? "Connecting..." : "Avg Latency"}
        variant="accent"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column: Platform Whitelist Status */}
        <div className="lg:col-span-5 space-y-3">
          <h3 className="font-display font-semibold text-base text-white">Freelance Networks</h3>
          <Card className="divide-y divide-white/5 space-y-3">
            {platformStatus.map((s, idx) => (
              <div
                key={s.id}
                className={`flex items-center justify-between text-sm py-1.5 ${
                  idx === 0 ? "" : "pt-3"
                }`}
              >
                <div className="flex items-center gap-2.5 font-sans font-semibold text-white">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent animate-ping shrink-0" />
                  <span>{s.name}</span>
                </div>
                <Pill label={statusLabelMap[s.status]} variant={statusVariantMap[s.status]} />
              </div>
            ))}
          </Card>
        </div>

        {/* Right column: Interactive Nodes and custom IP Registrations */}
        <div className="lg:col-span-7 space-y-6">
          {/* Active Proxies detail list */}
          <div className="space-y-3">
            <h3 className="font-display font-semibold text-base text-white">Whitelist Details</h3>
            <Card className="space-y-4 font-sans font-semibold">
              <div className="bg-bg-surface border border-accent/20 rounded-xl p-4.5 space-y-3.5 text-xs text-text-secondary md:text-sm">
                <div className="flex justify-between">
                  <span>Activation Status</span>
                  <span className="text-accent flex items-center gap-1 font-mono">
                    <CheckCircle size={14} /> PTA Whitelisted ✓
                  </span>
                </div>
                <div className="flex justify-between border-t border-white/5 pt-3">
                  <span>Routing Node</span>
                  <span className="text-white font-mono">{selectedNode}</span>
                </div>
                <div className="flex justify-between border-t border-white/5 pt-3">
                  <span>Approved Date</span>
                  <span className="text-white font-mono">Nov 3, 2025</span>
                </div>
                <div className="flex justify-between border-t border-white/5 pt-3">
                  <span>Renewal Cycle</span>
                  <span className="text-white font-mono">Nov 3, 2026</span>
                </div>
                <div className="flex justify-between border-t border-white/5 pt-3">
                  <span>Average Uptime</span>
                  <span className="text-accent font-mono">99.2%</span>
                </div>
              </div>

              {/* Node selector buttons simulation */}
              <div className="space-y-2.5 pt-1">
                <span className="text-xs uppercase font-bold tracking-wider text-text-secondary block font-mono">
                  Switch Server Endpoint
                </span>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    disabled={changingNode}
                    onClick={() => handleNodeChange("Karachi (KHI-01)", "12ms")}
                    className={`px-4.5 py-2.5 rounded-xl border text-xs font-semibold cursor-pointer duration-200 transition-all ${
                      selectedNode === "Karachi (KHI-01)"
                        ? "bg-accent/10 border-accent text-accent"
                        : "bg-bg-hover hover:bg-white/5 border-white/10 text-white"
                    }`}
                  >
                    Karachi KHI-01
                  </button>
                  <button
                    disabled={changingNode}
                    onClick={() => handleNodeChange("Lahore (LHR-02)", "18ms")}
                    className={`px-4.5 py-2.5 rounded-xl border text-xs font-semibold cursor-pointer duration-200 transition-all ${
                      selectedNode === "Lahore (LHR-02)"
                        ? "bg-accent/10 border-accent text-accent"
                        : "bg-bg-hover hover:bg-white/5 border-white/10 text-white"
                    }`}
                  >
                    Lahore LHR-02
                  </button>
                  <button
                    disabled={changingNode}
                    onClick={() => handleNodeChange("Islamabad (ISB-03)", "24ms")}
                    className={`px-4.5 py-2.5 rounded-xl border text-xs font-semibold cursor-pointer duration-200 transition-all ${
                      selectedNode === "Islamabad (ISB-03)"
                        ? "bg-accent/10 border-accent text-accent"
                        : "bg-bg-hover hover:bg-white/5 border-white/10 text-white"
                    }`}
                  >
                    Islamabad ISB-03
                  </button>
                </div>
              </div>
            </Card>
          </div>

          {/* Dynamic Whitelist IPs lists widget */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-semibold text-base text-white">Registered Fixed IPs</h3>
              <button
                onClick={() => setShowAddIp(!showAddIp)}
                className="text-xs font-semibold text-accent flex items-center gap-1 hover:underline cursor-pointer font-sans"
              >
                <Plus size={14} />
                <span>Register new IP</span>
              </button>
            </div>

            {/* Prompt custom add IP overlay trigger text inputs */}
            {showAddIp && (
              <form onSubmit={handleAddIp} className="bg-bg-surface border border-accent/20 p-4.5 rounded-2xl space-y-4">
                <div className="text-xs text-text-secondary">
                  Input your business connection's fixed IP to bind with the Karachi/Lahore proxy whitelist routing rules.
                </div>
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="e.g. 182.164.2.45"
                    value={newIpInput}
                    onChange={(e) => setNewIpInput(e.target.value)}
                    className="flex-1 bg-bg-base border border-white/10 focus:border-accent/40 rounded-xl px-4 py-2.5 text-xs text-white placeholder-text-muted outline-none outline-0 transition-all"
                  />
                  <button
                    type="submit"
                    className="bg-accent hover:bg-accent/90 text-bg-base font-bold text-xs px-4 py-2.5 rounded-xl transition-all cursor-pointer font-sans shrink-0"
                  >
                    Secure Add
                  </button>
                </div>
              </form>
            )}

            <Card className="font-sans font-semibold">
              <div className="space-y-3">
                {ips.map((ip, idx) => (
                  <div
                    key={ip}
                    className={`flex items-center justify-between text-xs md:text-sm ${
                      idx < ips.length - 1 ? "border-b border-white/5 pb-3" : ""
                    }`}
                  >
                    <div className="flex items-center gap-2.5 text-white font-mono">
                      <Globe size={14} className="text-accent shrink-0" />
                      <span>{ip}</span>
                    </div>
                    <span className="text-[10px] uppercase font-bold text-accent font-mono bg-accent/10 border border-accent/20 px-2.5 py-0.5 rounded-full select-none">
                      Active
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AccessScreen;

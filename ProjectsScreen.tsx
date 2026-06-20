import React, { useState } from "react";
import { useAppData } from "../context/AppDataContext";
import { Card } from "../components/Card";
import { Plus, Briefcase, Minus, Check, Calendar, UserPlus, DollarSign } from "lucide-react";

export const ProjectsScreen: React.FC = () => {
  const { projects, addProject, updateProjectProgress } = useAppData();
  const [modalOpen, setModalVisible] = useState(false);
  
  // Modal text states
  const [name, setName] = useState("");
  const [client, setClient] = useState("");
  const [amount, setAmount] = useState("");
  const [due, setDue] = useState("");
  const [errorCode, setError] = useState("");

  const resetForm = () => {
    setName("");
    setClient("");
    setAmount("");
    setDue("");
    setError("");
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !amount.trim()) {
      setError("Please fill out both the project name and payment amount details.");
      return;
    }

    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setError("Please enter a valid numeric payment amount (USD).");
      return;
    }

    addProject({
      name: name.trim(),
      client: client.trim() || "Direct contract",
      due: due.trim() || "TBD",
      amount: numericAmount,
    });

    resetForm();
    setModalVisible(false);
  };

  const colorMap = {
    blue: "bg-blue-brand-dim text-blue-brand border-blue-brand/20",
    accent: "bg-accent/10 text-accent border-accent/20",
    amber: "bg-amber-brand-dim text-amber-brand border-amber-brand/20",
    red: "bg-red-brand-dim text-red-brand border-red-brand/20",
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Tab Header layout */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight">
            Protected Freelance Workspaces
          </h2>
          <p className="text-xs md:text-sm text-text-secondary mt-1">
            Build and monitor contract deliverables shielded under the whitelisted smart tunnel.
          </p>
        </div>
        <button
          onClick={() => setModalVisible(true)}
          className="bg-accent hover:bg-accent/90 text-bg-base font-bold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-accent/20 flex items-center gap-1.5 transition-all duration-300 shrink-0 cursor-pointer"
        >
          <Plus size={14} />
          <span>New Project</span>
        </button>
      </div>

      {/* Projects List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((p) => {
          const colClass = colorMap[p.color] || colorMap.blue;
          const isDone = p.progress >= 1.0;

          return (
            <Card key={p.id} className="relative flex flex-col justify-between min-h-[14rem]">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center border ${colClass}`}
                  >
                    <Briefcase size={18} />
                  </div>
                  <span className="font-sans font-extrabold text-accent text-lg">
                    ${p.amount}
                  </span>
                </div>

                <div className="mt-4">
                  <h4 className="font-sans font-bold text-white leading-snug group-hover:text-accent truncate">
                    {p.name}
                  </h4>
                  <p className="text-xs text-text-secondary mt-1 font-sans">
                    {p.client} · Due {p.due}
                  </p>
                </div>
              </div>

              {/* Progress Slider actions */}
              <div className="mt-6 pt-4 border-t border-white/5 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono font-medium">
                  <span className="text-text-secondary">Progress Indicator</span>
                  <span className={isDone ? "text-accent font-extrabold" : "text-white"}>
                    {isDone ? "Completed Deliverable" : `${Math.round(p.progress * 100)}%`}
                  </span>
                </div>

                {/* Progress bar line */}
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-accent h-full rounded-full transition-all duration-300"
                    style={{ width: `${p.progress * 100}%` }}
                  />
                </div>

                {/* Adjuster controls buttons */}
                <div className="flex items-center justify-between pt-1 font-mono">
                  <span className="text-[10px] text-text-muted uppercase tracking-wider">
                    Adjust Progress
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateProjectProgress(p.id, p.progress - 0.1)}
                      disabled={p.progress <= 0}
                      className="w-7 h-7 rounded-lg bg-bg-surface hover:bg-white/5 border border-white/5 flex items-center justify-center text-text-secondary disabled:opacity-40 disabled:cursor-not-allowed duration-200 cursor-pointer"
                    >
                      <Minus size={12} />
                    </button>
                    <button
                      onClick={() => updateProjectProgress(p.id, p.progress + 0.1)}
                      disabled={p.progress >= 1}
                      className="w-7 h-7 rounded-lg bg-bg-surface hover:bg-white/5 border border-white/5 flex items-center justify-center text-text-secondary disabled:opacity-40 disabled:cursor-not-allowed duration-200 cursor-pointer"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* New Project Modal popup */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 transition-all duration-300 font-sans">
          <div className="bg-bg-card border border-white/5 rounded-3xl p-6 w-full max-w-sm shadow-2xl relative space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div>
              <h3 className="text-base md:text-lg font-display font-medium text-white">Create New Contract</h3>
              <p className="text-xs text-text-secondary mt-1">
                Configure billing and timeline bounds for your freelance workspace.
              </p>
            </div>

            <form onSubmit={handleAddProject} className="space-y-3.5 text-xs md:text-sm">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-text-secondary tracking-wider">Project description</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="e.g. React Native dashboard"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-bg-base border border-white/5 focus:border-accent/40 rounded-xl pl-9 pr-4 py-2.5 text-white placeholder-text-muted outline-none transition-all"
                    required
                  />
                  <Briefcase size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-text-secondary tracking-wider">Client sourcing channel</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="e.g. via Upwork"
                    value={client}
                    onChange={(e) => setClient(e.target.value)}
                    className="w-full bg-bg-base border border-white/5 focus:border-accent/40 rounded-xl pl-9 pr-4 py-2.5 text-white placeholder-text-muted outline-none transition-all"
                  />
                  <UserPlus size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-text-secondary tracking-wider">Contract volume (USD)</label>
                <div className="relative">
                  <input
                    type="number"
                    placeholder="e.g. 650"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-bg-base border border-white/5 focus:border-accent/40 rounded-xl pl-9 pr-4 py-2.5 text-white placeholder-text-muted outline-none transition-all"
                    required
                  />
                  <DollarSign size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-text-secondary tracking-wider">Due date representation</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="e.g. Nov 18"
                    value={due}
                    onChange={(e) => setDue(e.target.value)}
                    className="w-full bg-bg-base border border-white/5 focus:border-accent/40 rounded-xl pl-9 pr-4 py-2.5 text-white placeholder-text-muted outline-none transition-all"
                  />
                  <Calendar size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary" />
                </div>
              </div>

              {errorCode && (
                <div className="text-red-brand text-xs pt-1 font-semibold">{errorCode}</div>
              )}

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setModalVisible(false);
                    resetForm();
                  }}
                  className="flex-1 bg-bg-surface hover:bg-white/5 border border-white/5 text-white font-semibold py-2.5 rounded-xl text-xs md:text-sm duration-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-accent hover:bg-accent/90 text-bg-base font-bold py-2.5 rounded-xl text-xs md:text-sm duration-200 shadow-md shadow-accent/15 cursor-pointer"
                >
                  Add Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default ProjectsScreen;

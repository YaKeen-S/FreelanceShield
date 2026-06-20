import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { ShieldAlert, ArrowLeft, ShieldCheck } from "lucide-react";

interface SignupScreenProps {
  onNavigateToLogin: () => void;
}

export const SignupScreen: React.FC<SignupScreenProps> = ({ onNavigateToLogin }) => {
  const { signUp } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim() || !email.trim() || !password) {
      setError("Please fill in all fields.");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    try {
      await signUp({ name, email, password, role: "Freelancer" });
    } catch (e: any) {
      setError(e.message || "Failed to create account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-base text-text-primary flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-accent/5 rounded-full blur-[80px]" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[30rem] h-[35rem] bg-blue-brand/5 rounded-full blur-[80px]" />

      <div className="w-full max-w-md relative z-10">
        {/* Back navigation button */}
        <button
          onClick={onNavigateToLogin}
          className="flex items-center gap-2 mb-6 text-sm font-semibold text-text-secondary hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} />
          <span>Back to login</span>
        </button>

        {/* Brand & Heading */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 border border-accent/30 shadow-xl mb-3">
            <ShieldCheck size={24} className="text-accent" />
          </div>
          <h1 className="font-display font-bold text-2xl tracking-tight text-white">
            Create your shield account
          </h1>
          <p className="text-sm text-text-secondary mt-1 max-w-xs mx-auto text-center font-sans">
            Protect your freelance business. Avoid blocks & secure your payouts.
          </p>
        </div>

        {/* Sign up form */}
        <div className="bg-bg-surface border border-white/5 p-8 rounded-3xl shadow-2xl shadow-black/80">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
                Full name
              </label>
              <input
                type="text"
                placeholder="Ali Hassan"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-bg-base border border-white/5 focus:border-accent/40 rounded-xl px-4 py-3 text-sm text-white placeholder-text-muted outline-none transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-bg-base border border-white/5 focus:border-accent/40 rounded-xl px-4 py-3 text-sm text-white placeholder-text-muted outline-none transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-bg-base border border-white/5 focus:border-accent/40 rounded-xl px-4 py-3 text-sm text-white placeholder-text-muted outline-none transition-all"
                required
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-brand/10 border border-red-brand/20 text-red-brand rounded-xl text-xs font-medium">
                <ShieldAlert size={16} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-accent hover:bg-accent/90 disabled:opacity-50 text-bg-base font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-accent/25 transition-all text-sm font-sans flex items-center justify-center cursor-pointer mt-4"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-bg-base border-t-transparent rounded-full animate-spin" />
              ) : (
                "Deploy My Shield"
              )}
            </button>
          </form>

          <button
            onClick={onNavigateToLogin}
            className="w-full mt-4 text-center text-xs font-semibold text-text-secondary hover:text-accent transition-colors"
          >
            Already have an account? <span className="underline">Log in Instead</span>
          </button>
        </div>
      </div>
    </div>
  );
};
export default SignupScreen;

import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { ShieldAlert, Eye, EyeOff, ShieldCheck } from "lucide-react";

interface LoginScreenProps {
  onNavigateToSignup: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onNavigateToSignup }) => {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password) {
      setError("Please enter both email and password.");
      return;
    }
    setLoading(true);
    try {
      await signIn({ email, password });
    } catch (e: any) {
      setError(e.message || "Failed to log in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-base text-text-primary flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-accent/5 rounded-full blur-[80px]" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[30rem] h-[35rem] bg-blue-brand/5 rounded-full blur-[80px]" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo and Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/10 border border-accent/30 shadow-xl shadow-accent/5 mb-4 animate-pulse">
            <ShieldCheck size={36} className="text-accent" />
          </div>
          <h1 className="font-display font-bold text-3xl tracking-tight text-white">
            Freelance<span className="text-accent">Shield</span>
          </h1>
          <p className="text-sm text-text-secondary mt-1.5 font-sans">
            Secure connection, whitelisting, and payment protection.
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-bg-surface border border-white/5 p-8 rounded-3xl shadow-2xl shadow-black/80">
          <h2 className="text-xl font-display font-semibold text-white mb-6 text-center md:text-left">
            Log in to your workspace
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
                Email Address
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
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-bg-base border border-white/5 focus:border-accent/40 rounded-xl pl-4 pr-11 py-3 text-sm text-white placeholder-text-muted outline-none transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-secondary hover:text-white"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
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
              className="w-full bg-accent hover:bg-accent/90 disabled:opacity-50 text-bg-base font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-accent/20 transition-all text-sm font-sans flex items-center justify-center cursor-pointer"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-bg-base border-t-transparent rounded-full animate-spin" />
              ) : (
                "Access Secure Shield"
              )}
            </button>
          </form>

          <div className="relative flex py-4 items-center">
            <div className="flex-grow border-t border-white/5"></div>
            <span className="flex-shrink mx-4 text-xs font-semibold text-text-muted uppercase tracking-wider">
              New to Shield?
            </span>
            <div className="flex-grow border-t border-white/5"></div>
          </div>

          <button
            onClick={onNavigateToSignup}
            className="w-full bg-bg-hover hover:bg-white/5 border border-white/10 text-white font-semibold py-3.5 px-4 rounded-xl transition-all text-sm cursor-pointer"
          >
            Create an Account
          </button>
        </div>

        <div className="text-center mt-6 text-xs text-text-muted leading-relaxed max-w-sm mx-auto">
          Demo tip: sign up with any email, then log back in anytime — your custom configurations stay persisted on this device.
        </div>
      </div>
    </div>
  );
};
export default LoginScreen;

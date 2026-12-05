"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Sparkles,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { api } from "@/lib/api";

interface AuthCardProps {
  initialMode?: "login" | "signup";
}

export function AuthCard({ initialMode = "login" }: AuthCardProps) {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">(initialMode);
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    if (api.getToken()) {
      router.replace("/");
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill out all required credentials.");
      return;
    }

    if (mode === "signup" && !displayName) {
      setError("Please provide a display name.");
      return;
    }

    if (mode === "signup" && password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      if (mode === "login") {
        await api.login({ email, password });
      } else {
        await api.register({
          email,
          password,
          display_name: displayName,
          role: "member",
        });
      }
      router.push("/");
    } catch (err: any) {
      setError(err.message || (mode === "login" ? "Invalid email or password." : "Registration failed."));
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setDemoLoading(true);
    setError(null);
    try {
      await api.demoLogin();
      router.push("/");
    } catch (err: any) {
      setError(err.message || "Demo session initialization failed.");
    } finally {
      setDemoLoading(false);
    }
  };

  const isLogin = mode === "login";
  const busy = loading || demoLoading;
  const switchMode = () => {
    setMode(isLogin ? "signup" : "login");
    setError(null);
    setShowPassword(false);
  };
  const fieldClass = "w-full rounded-xl border border-[#33434a] bg-[#0b1218] px-4 py-3 text-base sm:text-sm text-[#f1f5f4] placeholder:text-[#829397] outline-none transition-colors duration-150 focus:border-[#a7f3d0] focus:ring-2 focus:ring-[#a7f3d0]/20 disabled:opacity-60";
  const focusClass = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a7f3d0]";

  return (
    <main className="relative h-screen h-[100dvh] overflow-y-auto overflow-x-hidden bg-[#080d10] text-[#f1f5f4]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[760px] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,#183d39_0%,transparent_65%)] opacity-70" />
        <svg viewBox="0 0 1200 720" className="absolute left-1/2 top-0 w-[1200px] max-w-none -translate-x-1/2 opacity-40" fill="none">
          <g stroke="#518b80" strokeWidth="0.8">
            <ellipse cx="600" cy="210" rx="540" ry="150" transform="rotate(-15 600 210)" />
            <ellipse cx="600" cy="210" rx="430" ry="240" transform="rotate(22 600 210)" />
            <ellipse cx="600" cy="210" rx="340" ry="340" strokeDasharray="3 9" />
            <ellipse cx="600" cy="210" rx="570" ry="310" />
          </g>
          <g fill="#a7f3d0">
            <circle cx="133" cy="310" r="4" /><circle cx="996" cy="118" r="3" />
            <circle cx="938" cy="435" r="4" /><circle cx="293" cy="95" r="2" />
          </g>
        </svg>
      </div>

      <div className="relative mx-auto flex min-h-full max-w-7xl flex-col px-5 sm:px-10">
        <header className="flex items-center justify-between gap-3 py-5 sm:py-7">
          <div className="flex items-center gap-2.5">
            <img src="/icon.svg" alt="" width="36" height="36" className="rounded-xl" />
            <span className="text-lg font-semibold tracking-[0.18em]">ORBIT</span>
          </div>
          <button type="button" disabled={busy} onClick={switchMode} className={`min-h-11 rounded-full border border-white/15 bg-[#101918]/80 px-4 text-sm font-medium transition-colors duration-150 hover:border-[#a7f3d0]/60 disabled:opacity-50 ${focusClass}`}>
            {isLogin ? "Create account" : "Sign in"}
          </button>
        </header>

        <div className="flex flex-1 flex-col items-center justify-center py-8 sm:py-12">
          <div className="mb-7 text-center sm:mb-9">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#a7f3d0]">Your spatial workspace</p>
            <h1 className="text-3xl font-semibold tracking-[-0.045em] sm:text-5xl">Make room for your ideas.</h1>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#b3c4c1] sm:text-base">Connect knowledge, organize your work, and explore what comes next.</p>
          </div>

          <section aria-labelledby="auth-title" className="w-full max-w-[440px] rounded-[28px] border border-[#354749] bg-[#111c20]/95 p-6 shadow-[0_24px_80px_-24px_#000] sm:p-8">
            <div className="mb-6">
              <h2 id="auth-title" className="text-2xl font-semibold tracking-tight">{isLogin ? "Welcome back" : "Create your workspace"}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#a9b9b7]">{isLogin ? "Sign in to pick up where you left off." : "Start connecting your ideas with Orbit."}</p>
            </div>

            {error && (
              <div role="alert" className="mb-4 flex items-start gap-2 rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-sm text-rose-200">
                <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} aria-busy={loading} className="space-y-4">
              {!isLogin && (
                <div className="space-y-1.5">
                  <label htmlFor="orbit-name" className="block text-sm font-medium">Display name</label>
                  <input id="orbit-name" autoComplete="name" required disabled={busy} value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="Your name" className={fieldClass} />
                </div>
              )}
              <div className="space-y-1.5">
                <label htmlFor="orbit-email" className="block text-sm font-medium">Email address</label>
                <input id="orbit-email" type="email" autoComplete="email" required disabled={busy} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={fieldClass} />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="orbit-password" className="block text-sm font-medium">Password</label>
                <div className="relative">
                  <input id="orbit-password" type={showPassword ? "text" : "password"} autoComplete={isLogin ? "current-password" : "new-password"} required disabled={busy} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" className={`${fieldClass} pr-14`} />
                  <button type="button" aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword} onClick={() => setShowPassword((value) => !value)} className={`absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg text-[#a9b9b7] hover:text-white ${focusClass}`}>
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {!isLogin && <p className="text-xs text-[#a9b9b7]">Use at least 6 characters.</p>}
              </div>
              <button type="submit" disabled={busy} className={`flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#a7f3d0] px-4 py-3 text-sm font-semibold text-[#10231e] transition-colors duration-150 hover:bg-[#c3f9e0] disabled:cursor-not-allowed disabled:opacity-60 ${focusClass}`}>
                {loading ? <><RefreshCw className="h-4 w-4 motion-safe:animate-spin" />{isLogin ? "Signing in…" : "Creating account…"}</> : <>{isLogin ? "Sign in" : "Create account"}<ArrowRight className="h-4 w-4" /></>}
              </button>
            </form>
            <div className="my-5 flex items-center gap-3 text-xs text-[#a9b9b7]">
              <span className="h-px flex-1 bg-[#33434a]" /> or explore first <span className="h-px flex-1 bg-[#33434a]" />
            </div>
            <button type="button" onClick={handleDemoLogin} disabled={busy} className={`flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#40534f] px-4 py-3 text-sm font-medium transition-colors duration-150 hover:bg-[#203833] disabled:cursor-not-allowed disabled:opacity-60 ${focusClass}`}>
              {demoLoading ? <RefreshCw className="h-4 w-4 motion-safe:animate-spin" /> : <Sparkles className="h-4 w-4 text-[#a7f3d0]" />}
              {demoLoading ? "Launching demo…" : "Try the live demo"}
            </button>
            <p className="mt-3 text-center text-xs text-[#a9b9b7]">No account setup required for the demo.</p>
          </section>
          <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-[#a9b9b7]">
            <span>AI-powered synthesis</span><span className="hidden sm:inline text-[#52766d]">·</span>
            <span>Spatial knowledge graphs</span><span className="hidden sm:inline text-[#52766d]">·</span>
            <span>Connected productivity</span>
          </div>
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 py-5 text-xs text-[#a9b9b7]">
          <span>© 2026 Orbit Systems</span>
          <span className="font-mono tracking-wide">SPATIAL OS / v0.1.0</span>
        </footer>
      </div>
    </main>
  );
}

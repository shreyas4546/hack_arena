"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Lock, Mail, ArrowLeft, Loader2, ArrowRight, Zap } from "lucide-react";
import { EVENT_BRANDING } from "@/config/branding";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        throw error;
      }

      if (data.session) {
        window.location.href = "/dashboard";
      }
    } catch (err: any) {
      setError(err.message || "Failed to log in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="noise-overlay min-h-screen bg-[#02060a] text-white selection:bg-cyan-500/30 font-sans relative flex items-center justify-center p-6 overflow-hidden">
      {/* Layered Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[#02060a]" />
        {/* Cyan glow - top right */}
        <div className="absolute -top-[20%] -right-[10%] w-[800px] h-[800px] bg-cyan-500/[0.09] blur-[180px] rounded-full" />
        {/* Sky blue glow - bottom left */}
        <div className="absolute -bottom-[20%] -left-[10%] w-[700px] h-[700px] bg-sky-500/[0.07] blur-[160px] rounded-full" />
        {/* Subtle grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_50%,transparent_100%)]" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Back Navigation */}
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors mb-10 group w-fit"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-[11px] font-bold uppercase tracking-[0.2em]">Terminal_Exit</span>
        </button>

        {/* Login Card - Glassmorphism */}
        <div className="relative overflow-hidden rounded-2xl bg-white/[0.02] backdrop-blur-xl border border-white/[0.06] shadow-[0_0_80px_rgba(6,182,212,0.08)] group hover:border-cyan-400/20 transition-all duration-700">
          {/* Left accent bar */}
          <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-400/70 via-sky-500/35 to-transparent" />
          
          {/* Inner glow */}
          <div className="absolute -top-24 -right-24 w-[300px] h-[300px] bg-cyan-500/[0.06] rounded-full blur-[80px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

          <div className="relative z-10 p-10 space-y-8">
            {/* Header */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 bg-cyan-500/10 rounded-xl border border-cyan-400/20">
                  <Zap className="w-5 h-5 text-cyan-400" />
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Secure Authentication</span>
              </div>
              <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-cyan-400 tracking-tight uppercase">
                Team Access
              </h1>
              <p className="text-slate-400 font-medium text-sm leading-relaxed">
                Authenticate to enter the {EVENT_BRANDING.name} command dashboard.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] pl-1 block">Operative Email</label>
                <div className="relative group/input">
                  <Mail className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within/input:text-cyan-400 transition-colors" />
                  <input
                    required
                    type="email"
                    placeholder="leader@team.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#070b10] border border-white/[0.06] text-cyan-50 placeholder:text-slate-600 h-12 pl-12 rounded-xl focus:outline-none focus:border-cyan-400/50 focus:shadow-[0_0_12px_rgba(6,182,212,0.14)] transition-all font-medium text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] pl-1 block">Access Key</label>
                <div className="relative group/input">
                  <Lock className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within/input:text-cyan-400 transition-colors" />
                  <input
                    required
                    type="password"
                    placeholder="Enter team password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-[#070b10] border border-white/[0.06] text-cyan-50 placeholder:text-slate-600 h-12 pl-12 rounded-xl focus:outline-none focus:border-cyan-400/50 focus:shadow-[0_0_12px_rgba(6,182,212,0.14)] transition-all font-medium text-sm"
                  />
                </div>
              </div>

              {error && (
                <div className="p-4 rounded-xl bg-[#93000a]/10 border border-[#93000a]/20 text-[#ffb4ab] text-sm font-medium flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse mt-1.5 shrink-0 shadow-[0_0_8px_rgba(244,63,94,0.6)]" />
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full h-13 bg-gradient-to-r from-cyan-400 to-sky-500 hover:from-cyan-300 hover:to-sky-400 text-slate-950 font-black uppercase tracking-[0.15em] rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none mt-2 flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.2)] hover:shadow-[0_0_50px_rgba(0,240,255,0.35)] cursor-pointer py-3.5 text-sm"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Authenticate"}
              </button>
            </form>

            {/* Bottom Links */}
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => router.push("/register")}
                className="flex items-center gap-2 text-cyan-400/80 hover:text-cyan-300 transition-colors bg-transparent border-none p-0 cursor-pointer group/reg"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider">Request_Access</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover/reg:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Attribution */}
        <div className="mt-8 text-center">
          <p className="text-[10px] text-slate-600 font-medium tracking-wider">{EVENT_BRANDING.fullName} — Tactical Access System</p>
        </div>
      </div>
    </div>
  );
}

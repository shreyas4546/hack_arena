"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Rocket, Lock, CheckCircle2, ShieldAlert } from "lucide-react";
import Link from "next/link";
import PremiumCard from "@/components/PremiumCard";
import { supabase } from "@/lib/supabase";

import { problemStatements } from "@/constants/problemStatements";

export default function SubmitPage() {
  const [teamName, setTeamName] = useState("");
  const [repoUrl, setRepoUrl] = useState("");
  const [deployUrl, setDeployUrl] = useState("");
  const [category, setCategory] = useState("");
  const [problemStatement, setProblemStatement] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submissionsLocked, setSubmissionsLocked] = useState(false);
  const [fetchingSettings, setFetchingSettings] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    async function initPage() {
      try {
        const [settingsRes, { data: sessionData }] = await Promise.all([
          fetch("/api/settings"),
          supabase.auth.getSession()
        ]);

        if (settingsRes.ok) {
          const data = await settingsRes.json();
          setSubmissionsLocked(data.submissions_locked);
        }

        const session = sessionData?.session;
        if (session) {
          setIsAuthenticated(true);
          // Pre-populate submission fields from the team linked to this user
          const { data: teamData } = await supabase
            .from("teams")
            .select("*")
            .eq("auth_user_id", session.user.id)
            .order("event_id", { ascending: false })
            .limit(1)
            .maybeSingle();

          if (teamData) {
            if (teamData.team_name) setTeamName(teamData.team_name);
            if (teamData.repo_url) setRepoUrl(teamData.repo_url);
            if (teamData.category && problemStatements[teamData.category]) {
              setCategory(teamData.category);
              if (
                teamData.problem_statement &&
                problemStatements[teamData.category].some((p) => p.title === teamData.problem_statement)
              ) {
                setProblemStatement(teamData.problem_statement);
              }
            }
            if (teamData.deployment_url) setDeployUrl(teamData.deployment_url);
          }
        } else {
          setIsAuthenticated(false);
        }
      } catch (err) {
        console.error("Failed to initialize submit page", err);
      } finally {
        setFetchingSettings(false);
      }
    }
    initPage();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.access_token) {
      setError("Authentication required: Please log in to your team account before submitting.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${session.access_token}`
        },
        body: JSON.stringify({
          team_name: teamName,
          repo_url: repoUrl,
          deployment_url: deployUrl,
          category,
          problem_statement: problemStatement
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setMessage("Final project successfully submitted!");
      setIsSubmitted(true);
    } catch (err: any) {
      setError(err.message || "Failed to submit project.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="noise-overlay min-h-screen bg-[#02060a] text-slate-50 flex flex-col items-center py-24 px-4 selection:bg-cyan-500/30 font-sans relative">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_-15%,rgba(6,182,212,0.08),transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_50%,transparent_100%)]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
        className="w-full max-w-2xl mb-8 relative z-10"
      >
        <Link href="/" className="text-slate-500 hover:text-cyan-400 flex items-center gap-2 group transition-colors w-fit">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
        className="w-full max-w-2xl relative z-10"
      >
        <PremiumCard glowColor="rgba(6,182,212,0.08)" className="p-9 sm:p-11 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)]" noLift>
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-cyan-500/[0.05] rounded-full blur-[120px] pointer-events-none -mr-24 -mt-24" />

        <div className="relative z-10 mb-10">
          <h1 className="flex items-center gap-3 text-3xl sm:text-4xl font-black bg-gradient-to-r from-white via-cyan-100 to-cyan-400 bg-clip-text text-transparent tracking-tight">
            <Rocket className="w-8 h-8 text-cyan-400" />
            Final Submission
          </h1>
          <p className="text-slate-500 mt-4 font-medium text-sm sm:text-base leading-relaxed">
            Warning: URL must return a live HTTP 200 status. Submissions are locked definitively after the deployment deadline.
          </p>
        </div>

        {fetchingSettings ? (
          <div className="relative z-10 flex flex-col items-center justify-center py-20">
            <div className="w-8 h-8 rounded-full border-2 border-slate-800 border-t-cyan-400 animate-spin" />
          </div>
        ) : submissionsLocked ? (
          <div className="relative z-10 flex flex-col items-center text-center py-10 space-y-5 animate-in fade-in zoom-in-95 duration-300">
            <div className="p-5 rounded-2xl bg-rose-500/8 border border-rose-500/15">
              <Lock className="w-10 h-10 text-rose-400" />
            </div>
            <h2 className="text-xl font-black text-white tracking-tight">Submissions Closed</h2>
            <p className="text-rose-400/90 text-sm font-medium">The deployment deadline has passed. Final submissions are no longer being accepted.</p>
            <div className="pt-5 w-full">
              <Button onClick={() => window.location.href = '/'} className="w-full h-13 bg-white/[0.04] hover:bg-white/[0.08] text-white font-bold border border-white/[0.06] transition-colors cursor-pointer rounded-xl py-3.5">
                Return to Home
              </Button>
            </div>
          </div>
        ) : isSubmitted ? (
          <div className="relative z-10 flex flex-col items-center text-center py-12 space-y-6 animate-in fade-in zoom-in-95 duration-500">
            <div className="p-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 relative shadow-[0_0_40px_rgba(16,185,129,0.15)]">
               <div className="absolute inset-0 bg-emerald-500/20 blur-xl rounded-full animate-pulse" />
               <CheckCircle2 className="w-16 h-16 text-emerald-400 relative z-10" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Submission Secured</h2>
              <p className="text-emerald-400/90 text-sm font-medium px-4">
                Your team&apos;s final project has been safely recorded in the main databanks.
              </p>
            </div>

            <div className="w-full max-w-sm p-6 mt-4 rounded-xl bg-white/[0.03] border border-white/[0.08] text-left space-y-4">
               <div>
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1.5">Live Deployment</p>
                  <p className="text-sm text-emerald-400 truncate">{deployUrl}</p>
               </div>
               <div>
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1.5">Repository</p>
                  <p className="text-sm text-slate-300 truncate">{repoUrl}</p>
               </div>
            </div>

            <div className="pt-6 w-full max-w-sm">
              <Button
                onClick={() => { setIsSubmitted(false); setMessage(""); }}
                className="w-full h-12 bg-transparent hover:bg-white/[0.05] text-slate-300 font-bold border border-white/[0.1] transition-colors cursor-pointer rounded-xl"
              >
                Need to update links?
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="relative z-10 space-y-7 animate-in fade-in duration-500">
            {isAuthenticated === false && (
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-sm flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>You are not logged in. Please authenticate with your team account to submit.</span>
                </div>
                <Link href="/login" className="font-bold underline text-amber-400 hover:text-amber-200 shrink-0">
                  Log In →
                </Link>
              </div>
            )}
            <div className="space-y-2.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Team Name</label>
              <Input
                required
                placeholder="Registered Team Name"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-slate-600 focus-visible:ring-cyan-400/40 h-12 rounded-xl"
              />
            </div>
            <div className="space-y-2.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Registered GitHub URL</label>
              <Input
                required
                type="url"
                placeholder="https://github.com/username/repo"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-slate-600 focus-visible:ring-cyan-400/40 h-12 rounded-xl"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Category</label>
                <Select required value={category} onValueChange={(val: string) => { setCategory(val); setProblemStatement(""); }}>
                  <SelectTrigger className="w-full h-12 bg-white/[0.03] border-white/[0.06] text-white focus:ring-cyan-400/40 rounded-xl">
                    <SelectValue placeholder="Select a Category" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#070b10] border-white/[0.08] text-white rounded-xl">
                    {Object.keys(problemStatements).map((cat) => (
                      <SelectItem key={cat} value={cat} className="focus:bg-cyan-500/15 focus:text-cyan-100">{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Problem Statement</label>
                <Select required value={problemStatement} onValueChange={setProblemStatement} disabled={!category}>
                  <SelectTrigger className="w-full h-12 bg-white/[0.03] border-white/[0.06] text-white focus:ring-cyan-400/40 disabled:opacity-50 rounded-xl">
                    <SelectValue placeholder={category ? "Select a Problem Statement" : "Select Category First"} />
                  </SelectTrigger>
                  <SelectContent className="bg-[#070b10] border-white/[0.08] text-white rounded-xl">
                    {category && problemStatements[category] ? problemStatements[category].map((prob) => (
                      <SelectItem key={prob.title} value={prob.title} className="focus:bg-cyan-500/15 focus:text-cyan-100">{prob.title}</SelectItem>
                    )) : null}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Live Deployment URL</label>
              <Input
                required
                type="url"
                placeholder="https://your-project.vercel.app"
                value={deployUrl}
                onChange={(e) => setDeployUrl(e.target.value)}
                className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-slate-600 focus-visible:ring-cyan-400/40 h-12 rounded-xl"
              />
            </div>

            {error && <div className="p-4 bg-rose-500/8 border border-rose-500/15 text-rose-400 rounded-xl text-sm font-medium">{error}</div>}
            {message && <div className="p-4 bg-emerald-500/8 border border-emerald-500/15 text-emerald-400 rounded-xl text-sm font-medium">{message}</div>}

            <Button type="submit" className="w-full h-14 text-base mt-8 bg-gradient-to-r from-cyan-400 to-sky-500 text-slate-950 font-bold transition-all rounded-xl hover:scale-[1.02] hover:shadow-[0_0_35px_rgba(6,182,212,0.35)] cursor-pointer" disabled={loading}>
              {loading ? "Verifying & Submitting..." : "Submit Final Project"}
            </Button>
          </form>
        )}
        </PremiumCard>
      </motion.div>

      <p className="text-center text-xs text-slate-600 font-medium max-w-sm mt-8 relative z-10">
        By submitting, you confirm that this is your team&apos;s final deployed application.
      </p>
    </main>
  );
}

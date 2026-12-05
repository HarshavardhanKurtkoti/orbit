"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import styles from "@/components/marketing/experience.module.css";
import {
  Compass,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  Lock,
  Mail,
  User,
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
  const mode = initialMode;
  const reduced = useReducedMotion();
  const [showPassword, setShowPassword] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
  return <main className={styles.auth}>
    <div className={styles.authHeader}><Link href="/" className={styles.brand}><img src="/icon.svg" width="34" height="34" alt=""/>orbit<span className={styles.brandDot}>.</span></Link><Link href="/" className={styles.plainLink}><ArrowLeft size={16}/> Back to product</Link></div>
    <div className={styles.authLayout}>
      <aside className={styles.authStory}>
        <div className={styles.authArt} aria-hidden="true"><div className={styles.authRing}/><div className={styles.authRing2}/><div className={styles.authPlanet}><Compass size={52} strokeWidth={1}/></div><span className={styles.authSatellite}/><span className={styles.authSatellite2}/></div>
        <div className={styles.authStoryCopy}><span className={styles.eyebrow}>YOUR NEXT CHAPTER / ORBIT</span><h2>Everything<br/> comes together.</h2><p>One connected space for ideas, projects, and the work that matters.</p><div className={styles.authStoryTags}><span>01 — Capture</span><span>02 — Connect</span><span>03 — Execute</span></div></div>
      </aside>
      <motion.section initial={reduced?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.3}} className={styles.authForm}>
        <div className={styles.authFormTop}><span className={styles.eyebrow}>{isLogin?"SIGN IN / EXISTING ACCOUNT":"GET STARTED / NEW ACCOUNT"}</span><h1>{isLogin?"Welcome back.":"Start your orbit."}</h1><p>{isLogin?"Your workspace is waiting for you.":"Create your account and begin organizing your universe."}</p></div>
        {error && <div role="alert" className={styles.authError}><AlertCircle size={18}/><span>{error}</span></div>}
        <form onSubmit={handleSubmit} aria-busy={loading} className={styles.formFields}>
          {!isLogin && <label htmlFor="display-name">Display name<div className={styles.field}><User size={18}/><input id="display-name" autoComplete="name" placeholder="Your name" required disabled={busy} value={displayName} onChange={e=>setDisplayName(e.target.value)}/></div></label>}
          <label htmlFor="email">Email address<div className={styles.field}><Mail size={18}/><input id="email" type="email" autoComplete="email" placeholder="you@example.com" required disabled={busy} value={email} onChange={e=>setEmail(e.target.value)}/></div></label>
          <label htmlFor="password">Password<div className={styles.field}><Lock size={18}/><input id="password" type={showPassword?"text":"password"} autoComplete={isLogin?"current-password":"new-password"} placeholder="Enter your password" required disabled={busy} value={password} onChange={e=>setPassword(e.target.value)}/><button type="button" onClick={()=>setShowPassword(v=>!v)} aria-label={showPassword?"Hide password":"Show password"} aria-pressed={showPassword}>{showPassword?<EyeOff size={18}/>:<Eye size={18}/>}</button></div>{!isLogin&&<small>At least 6 characters.</small>}</label>
          <button type="submit" disabled={busy} className={styles.primary}>{loading?<RefreshCw size={17} className={styles.spinner}/>:null}{loading?(isLogin?"Signing in…":"Creating account…"):(isLogin?"Sign in":"Create account")} {!loading&&<ArrowRight size={17}/>}</button>
        </form>
        <div className={styles.authDivider}>or explore without an account</div>
        <button type="button" onClick={handleDemoLogin} disabled={busy} className={styles.secondary}>{demoLoading?<RefreshCw size={17} className={styles.spinner}/>:<Sparkles size={17}/>} {demoLoading?"Launching demo…":"Try the live demo"}</button>
        <p className={styles.authSwitch}>{isLogin?"New to Orbit?":"Already have an account?"} <Link href={isLogin?"/signup":"/login"}>{isLogin?"Create an account":"Sign in"}</Link></p>
      </motion.section>
    </div>
    <footer className={styles.authFooter}><span>© 2026 Orbit Systems</span><span>SPATIAL PRODUCTIVITY OS</span></footer>
  </main>;
}

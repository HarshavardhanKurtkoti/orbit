"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BookOpen, CheckSquare, Compass, Sparkles, CalendarDays, BarChart3, RefreshCw, Pause, Play } from "lucide-react";
import { api } from "@/lib/api";
import { Shell } from "@/components/layout/Shell";
import { HomeDashboard } from "@/features/home/HomeDashboard";
import styles from "./experience.module.css";

const views = [
  { name: "Universe", icon: Compass, title: "See the connections.", description: "Explore your projects and knowledge as a spatial graph." },
  { name: "Tasks", icon: CheckSquare, title: "Turn ideas into action.", description: "Track priorities and progress in one organized workspace." },
  { name: "Notes", icon: BookOpen, title: "Keep context close.", description: "Capture the research and decisions that move work forward." },
] as const;

export function Brand() {
  return <Link href="/" className={styles.brand}><img src="/icon.svg" width="34" height="34" alt="" /><span>orbit<span className={styles.brandDot}>.</span></span></Link>;
}

export function ProductExperience() {
  const [authenticated, setAuthenticated] = useState(false);
  useEffect(() => setAuthenticated(Boolean(api.getToken())), []);
  if (authenticated) return <Shell activeTab="home"><HomeDashboard /></Shell>;
  return <Landing />;
}

function Landing() {
  const reduced = useReducedMotion();
  const [view, setView] = useState(0);
  const [paused, setPaused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const demo = async () => {
    setLoading(true); setError("");
    try { await api.demoLogin(); window.location.assign("/"); }
    catch (err) { setError(err instanceof Error ? err.message : "Unable to launch demo. Please try again."); setLoading(false); }
  };
  const reveal = { initial: reduced ? false as const : { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 }, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const } };
  return <main className={styles.site}>
    <header className={styles.nav}><div className={styles.navInner}><Brand /><nav className={styles.navLinks} aria-label="Product"><a href="#product">Product</a><a href="#workflow">How it works</a><a href="#features">Features</a></nav><div className={styles.navActions}><Link href="/login" className={styles.plainLink}>Sign in</Link><Link href="/signup" className={styles.primary}>Get started <ArrowUpRight size={16}/></Link></div></div></header>
    <section className={styles.hero}>
      <motion.div {...reveal} className={styles.heroCopy}>
        <span className={styles.eyebrow}><span className={styles.signal}/> THE SPATIAL WORKSPACE</span>
        <h1>Think beyond<br/> <em>the list.</em></h1>
        <p>Orbit brings your tasks, notes, projects and AI into one connected universe. See the bigger picture without losing the details.</p>
        <div className={styles.actions}><Link href="/signup" className={styles.primary}>Create your workspace <ArrowRight size={17}/></Link><button type="button" onClick={demo} disabled={loading} className={styles.secondary}>{loading ? <RefreshCw size={16} className={styles.spinner}/> : <Sparkles size={16}/>} {loading ? "Opening demo…" : "Explore live demo"}</button></div>
        {error && <p role="alert" className={styles.error}>{error}</p>}
        <span className={styles.micro}>Explore first, or create an account when you’re ready.</span>
      </motion.div>
      <motion.div {...reveal} className={styles.heroVisual}>
        <div className={styles.visualLabel}><span>01 / THE ORBIT SYSTEM</span><span>PRODUCT PREVIEW</span></div>
        <div className={styles.radar} aria-hidden="true"><svg viewBox="0 0 560 480" fill="none"><defs><radialGradient id="planet"><stop stopColor="#d6ffe8"/><stop offset=".3" stopColor="#6dc9aa"/><stop offset="1" stopColor="#12382f"/></radialGradient><radialGradient id="halo"><stop stopColor="#89e0bc" stopOpacity=".18"/><stop offset="1" stopColor="#89e0bc" stopOpacity="0"/></radialGradient></defs><circle cx="280" cy="240" r="200" fill="url(#halo)"/><g stroke="#52776c" strokeOpacity=".55"><circle cx="280" cy="240" r="86"/><circle cx="280" cy="240" r="146" strokeDasharray="3 8"/><circle cx="280" cy="240" r="208"/><ellipse cx="280" cy="240" rx="250" ry="94" transform="rotate(-32 280 240)"/><ellipse cx="280" cy="240" rx="250" ry="94" transform="rotate(32 280 240)"/></g><g stroke="#a7f3d0" strokeOpacity=".5" strokeDasharray="4 6"><path d="M280 240L100 140M280 240L450 130M280 240L430 365M280 240L115 360"/></g><circle cx="280" cy="240" r="52" fill="url(#planet)"/><ellipse cx="280" cy="240" rx="77" ry="22" transform="rotate(-32 280 240)" stroke="#c8ffe8" strokeWidth="2"/><g fill="#a7f3d0"><circle cx="100" cy="140" r="6"/><circle cx="450" cy="130" r="6"/><circle cx="430" cy="365" r="6"/><circle cx="115" cy="360" r="6"/></g><g className={paused ? styles.orbitMotion + " " + styles.orbitPaused : styles.orbitMotion}><circle cx="280" cy="32" r="5" fill="#e1fff0"/><circle cx="488" cy="240" r="3" fill="#a7f3d0"/></g></svg></div>
        <div className={styles.nodeOne}><BookOpen size={19}/><span><b>Research</b><small>Knowledge</small></span></div>
        <div className={styles.nodeTwo}><CheckSquare size={19}/><span><b>Projects</b><small>Execution</small></span></div>
        <div className={styles.nodeThree}><Sparkles size={19}/><span><b>AI synthesis</b><small>Intelligence</small></span></div>
        <div className={styles.nodeFour}><CalendarDays size={19}/><span><b>Timeline</b><small>Planning</small></span></div>
        <button type="button" className={styles.motionToggle} onClick={()=>setPaused(v=>!v)} aria-label={paused?"Resume orbital animation":"Pause orbital animation"}>{paused?<Play size={18}/>:<Pause size={18}/>}</button>
        <div className={styles.visualFooter}><span>CONNECTED BY DESIGN</span><span>FIG. 01 — SPATIAL GRAPH</span></div>
      </motion.div>
    </section>
    <div className={styles.strip}><span>ONE WORKSPACE.</span><span><Compass size={17}/> Spatial graph</span><span><CheckSquare size={17}/> Tasks</span><span><BookOpen size={17}/> Notes</span><span><Sparkles size={17}/> AI synthesis</span><span><BarChart3 size={17}/> Analytics</span></div>
    <section id="product" className={styles.section}><motion.div {...reveal} className={styles.sectionIntro}><span className={styles.eyebrow}>01 / PRODUCT EXPLORER</span><h2>Different views.<br/> One connected world.</h2><p>Move between the big picture and the next small step.</p></motion.div>
      <div className={styles.explorer}><div className={styles.explorerTabs} role="group" aria-label="Product preview">{views.map((item,i)=><button key={item.name} type="button" aria-pressed={view===i} onClick={()=>setView(i)} className={view===i?styles.activeTab:""}><item.icon size={19}/><span>{item.name}</span><ArrowRight size={15}/></button>)}</div><div className={styles.preview}><div className={styles.previewBar}><span><i/><i/><i/></span><span>ORBIT / {views[view].name.toUpperCase()}</span><span>ILLUSTRATIVE PREVIEW</span></div>
      <motion.div key={view} initial={reduced?false:{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:.2}} className={styles.previewContent}><h3>{views[view].title}</h3><p>{views[view].description}</p>{view===0?<div className={styles.graphPreview}><div className={styles.graphLines}/><span>Research</span><span>Launch plan</span><strong>Workspace</strong><span>Design system</span><span>Milestones</span></div>:view===1?<div className={styles.kanban}>{["To do","In progress","Done"].map((v,i)=><div key={v}><small>{v}</small>{[["Map product goals","Write project brief"],["Build spatial canvas","Review user journey"],["Define brand","Set up workspace"]][i].map(t=><article key={t}><CheckSquare size={15}/>{t}</article>)}</div>)}</div>:<div className={styles.notesPreview}>{["Product strategy","Research & insights","Design decisions"].map((s,i)=><article key={s}><BookOpen size={21}/><h4>{s}</h4><p>{["Capture your next big idea.","Keep useful context together.","Document the why behind your work."][i]}</p></article>)}</div>}</motion.div></div></div>
    </section>
    <section id="workflow" className={styles.section}><motion.div {...reveal} className={styles.sectionIntro}><span className={styles.eyebrow}>02 / YOUR WORKFLOW</span><h2>From thought to momentum.</h2></motion.div><div className={styles.steps}>{[{n:"01",icon:BookOpen,t:"Capture",d:"Collect ideas and research in notes."},{n:"02",icon:Compass,t:"Connect",d:"Explore relationships in your spatial universe."},{n:"03",icon:CheckSquare,t:"Execute",d:"Turn plans into tasks and follow progress."}].map(s=><motion.article {...reveal} key={s.n}><span>{s.n}</span><s.icon size={28}/><h3>{s.t}</h3><p>{s.d}</p></motion.article>)}</div></section>
    <section id="features" className={styles.section}><motion.div {...reveal} className={styles.sectionIntro}><span className={styles.eyebrow}>03 / BUILT FOR CLARITY</span><h2>Your work, in context.</h2></motion.div><div className={styles.features}>{[{icon:Sparkles,t:"AI-assisted creation",d:"Generate and organize ideas into spatial entities."},{icon:CalendarDays,t:"Timeline",d:"Navigate your work across time."},{icon:BarChart3,t:"Analytics",d:"Understand activity and project progress."},{icon:Compass,t:"Spatial universe",d:"Explore the relationships behind your work."}].map(f=><motion.article {...reveal} key={f.t}><f.icon size={24}/><h3>{f.t}</h3><p>{f.d}</p></motion.article>)}</div></section>
    <section className={styles.finalCta}><span className={styles.eyebrow}>YOUR NEXT IDEA STARTS HERE</span><h2>Find your orbit.</h2><p>Give your ideas a space of their own.</p><Link href="/signup" className={styles.primary}>Create an account <ArrowRight size={17}/></Link></section>
    <footer className={styles.footer}><Brand/><span>© 2026 Orbit Systems</span><Link href="/login">Sign in</Link></footer>
  </main>;
}

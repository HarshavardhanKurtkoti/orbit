"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { X, FolderGit2, CheckSquare, BookOpen, Target, Check, AlertCircle } from "lucide-react";
import { useWorkspaceStore, SelectedEntity } from "@/stores/workspace-store";
import { inspectorSheetVariants } from "@/motion";

const priorities = ["low", "medium", "high", "urgent"];
const taskStatuses = ["todo", "in_progress", "review", "done"];
const projectStatuses = ["planned", "in_progress", "completed", "on_hold"];
const label = (value: string) => value === "todo" ? "To do" : value === "done" ? "Completed" : value.replace(/_/g, " ");
const control = "w-full rounded-lg border border-[#334641] bg-[#0b1312] px-3 py-2 text-sm text-[#f1f5f4] focus:outline-none focus:ring-2 focus:ring-[#a7f3d0]/50 disabled:opacity-50";
const caption = "block mb-1.5 text-xs font-medium text-[#b2c2be]";

export function InspectorDock() {
  const { selectedEntity, isInspectorOpen } = useWorkspaceStore();
  if (!isInspectorOpen || !selectedEntity) return null;
  return <EntityEditor key={selectedEntity.type + ":" + selectedEntity.id} entity={selectedEntity}/>;
}

function EntityEditor({ entity }: { entity: SelectedEntity }) {
  const { type, id } = entity;
  const { tasks, projects, notes, saveEntity, pendingEntities, setSelectedEntity } = useWorkspaceStore();
  const data = (type === "task" ? tasks : type === "project" ? projects : type === "note" ? notes : []).find(item => item.id === id) || entity.data;
  const editable = type !== "goal";
  const statusOptions = type === "task" ? taskStatuses : projectStatuses;
  const busy = !!pendingEntities[type + ":" + id];
  const [title, setTitle] = useState(data.title || "");
  const detailKey = type === "note" ? "content" : "description";
  const [details, setDetails] = useState(data[detailKey] || "");
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");
  const dirty = title !== (data.title || "") || details !== (data[detailKey] || "");
  const save = async (patch: Record<string, unknown>) => {
    if (type === "goal" || busy) return;
    setError(""); setFeedback("");
    try { await saveEntity(type, id, patch); setFeedback("Saved"); }
    catch (err) { setError(err instanceof Error ? err.message : "Unable to save changes. Please try again."); }
  };
  const Icon = { task: CheckSquare, project: FolderGit2, note: BookOpen, goal: Target }[type];
  return <motion.aside aria-label="Entity details" variants={inspectorSheetVariants} initial="hidden" animate="visible" className="w-80 max-w-[100vw] shrink-0 glass-elevated border-l border-[#202e2b] flex flex-col z-20 shadow-2xl overflow-hidden bg-[#101918] max-sm:absolute max-sm:inset-y-0 max-sm:right-0">
    <header className="flex items-center justify-between px-4 py-3 border-b border-[#202e2b]">
      <div className="flex items-center gap-2 text-[#a7f3d0]"><Icon size={17}/><span className="text-xs uppercase tracking-wider font-mono">{type} details</span></div>
      <button type="button" aria-label="Close details" onClick={()=>setSelectedEntity(null)} className="p-2 rounded-lg hover:bg-[#15221e] text-[#b2c2be]"><X size={18}/></button>
    </header>
    <div className="flex-1 overflow-y-auto p-4 space-y-5">
      {editable ? <form className="space-y-4" onSubmit={e=>{e.preventDefault(); if(title.trim()) void save({title:title.trim(),[detailKey]:details});}}>
        <div><label htmlFor="entity-title" className={caption}>Title</label><input id="entity-title" className={control} value={title} onChange={e=>setTitle(e.target.value)} disabled={busy} required/></div>
        <div><label htmlFor="entity-description" className={caption}>{type==="note"?"Content":"Description"}</label><textarea id="entity-description" rows={4} className={control+" resize-y"} value={details} onChange={e=>setDetails(e.target.value)} disabled={busy} placeholder="Add context…"/></div>
        <button type="submit" disabled={!dirty||!title.trim()||busy} className="min-h-10 w-full rounded-lg bg-[#a7f3d0] text-[#10231e] font-medium text-sm disabled:opacity-40">Save details</button>
      </form> : <><h2 className="text-sm font-semibold">{data.title||"Untitled"}</h2><p className="text-sm text-[#9aaba8]">{data.description||data.content}</p></>}
      {(type==="task"||type==="project")&&<>
        <div><label htmlFor="entity-status" className={caption}>Status</label><select id="entity-status" className={control+" capitalize"} value={data.status||statusOptions[0]} disabled={busy} onChange={e=>void save({status:e.target.value})}>{statusOptions.map(opt=><option key={opt} value={opt}>{label(opt)}</option>)}</select></div>
        <div><label htmlFor="entity-priority" className={caption}>Priority</label><select id="entity-priority" className={control+" capitalize"} value={data.priority||"medium"} disabled={busy} onChange={e=>void save({priority:e.target.value})}>{priorities.map(opt=><option key={opt} value={opt}>{opt}</option>)}</select></div>
        {type==="task"&&<div><label htmlFor="entity-due" className={caption}>Due date</label><input id="entity-due" type="date" className={control} disabled={busy} value={/^\d{4}-\d{2}-\d{2}/.test(data.due_date||"")?data.due_date.slice(0,10):""} onChange={e=>void save({due_date:e.target.value?e.target.value+"T00:00:00Z":null})}/></div>}
        {type==="project"&&<div><label htmlFor="entity-progress" className={caption}>Progress (%)</label><input id="entity-progress" type="number" min={0} max={100} className={control} disabled={busy} key={data.progress} defaultValue={data.progress??0} onBlur={e=>{const value=e.target.valueAsNumber;if(Number.isFinite(value)&&value>=0&&value<=100&&value!==data.progress)void save({progress:value});}}/></div>}
      </>}
      <div aria-live="polite" className="min-h-5 text-xs">{busy?<span className="text-[#a7f3d0]">Saving changes…</span>:error?<span role="alert" className="flex gap-2 text-rose-300"><AlertCircle size={15} className="shrink-0"/>{error}</span>:feedback?<span className="flex gap-1.5 text-[#a7f3d0]"><Check size={15}/>{feedback}</span>:null}</div>
    </div>
  </motion.aside>;
}

'use client';
import React, { useState, useMemo } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { INITIAL_PROJECTS, INITIAL_REPORTS, INITIAL_ACTIVITIES } from '@/lib/sample.mjs';
import { calcProjectMetrics } from '@/lib/progress.mjs';
import { computePortfolioSummary } from '@/lib/analytics.mjs';
import Sidebar from '@/app/components/Sidebar';
import OverviewPage from '@/app/pages/OverviewPage';
import ProjectsPage from '@/app/pages/ProjectsPage';
import ProjectDetailPage from '@/app/pages/ProjectDetailPage';
import ReviewQueuePage from '@/app/pages/ReviewQueuePage';
import ClientReportsPage from '@/app/pages/ClientReportsPage';
import ActivityLogPage from '@/app/pages/ActivityLogPage';
import GuidePage from '@/app/pages/GuidePage';

export default function SiteMeterPortal() {
  const today = new Date().toISOString().slice(0, 10);
  const createEmptyWorkItem = () => ({ name: '', unit: '', plannedQty: '', actualQty: '0', weight: '100', plannedStart: today, plannedEnd: today });
  const createEmptyProjectForm = () => ({ name: '', sector: 'Commercial', location: '', targetFinish: today, manager: '', supervisor: '', items: [createEmptyWorkItem()] });
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [reports, setReports] = useState(INITIAL_REPORTS);
  const [activities, setActivities] = useState(INITIAL_ACTIVITIES);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedProjectId, setSelectedProjectId] = useState('p1');
  const [role, setRole] = useState('Company official');
  const [toast, setToast] = useState<string | null>(null);
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);
  const [newProjectForm, setNewProjectForm] = useState(createEmptyProjectForm);

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 2500); };

  const projectMetrics = useMemo(() => projects.map((p) => calcProjectMetrics(p)), [projects]);
  const portfolio = useMemo(() => computePortfolioSummary(projectMetrics, reports), [projectMetrics, reports]);
  const selectedProject = projectMetrics.find((p) => p.id === selectedProjectId) || projectMetrics[0];

  const handleUpdateQty = (projectId: string, itemId: string, val: string) => {
    const qty = Math.max(0, Number(val) || 0);
    setProjects((prev) => prev.map((p) => p.id === projectId ? { ...p, items: p.items.map((it) => it.id === itemId ? { ...it, actualQty: qty } : it) } : p));
    showToast('Quantity updated — all KPIs recalculated!');
  };

  const handleCreateProject = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const workItems = newProjectForm.items.filter((item: any) => item.name.trim());
    if (!newProjectForm.name.trim() || workItems.length === 0) {
      showToast('Enter a project name and at least one named work item.');
      return;
    }

    const newId = globalThis.crypto?.randomUUID?.() || `p-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const newProj = {
      id: newId,
      name: newProjectForm.name.trim(),
      sector: newProjectForm.sector,
      location: newProjectForm.location.trim(),
      manager: newProjectForm.manager.trim(),
      supervisor: newProjectForm.supervisor.trim(),
      targetFinish: newProjectForm.targetFinish,
      budget: 'Not specified',
      items: workItems.map((item: any, index: number) => ({
        id: `${newId}-w${index + 1}`,
        name: item.name.trim(),
        unit: item.unit.trim(),
        plannedQty: Math.max(0, Number(item.plannedQty) || 0),
        actualQty: Math.max(0, Number(item.actualQty) || 0),
        weight: Math.max(0, Number(item.weight) || 0),
        plannedStart: item.plannedStart,
        plannedEnd: item.plannedEnd,
        dailyLogs: []
      }))
    };
    setProjects((prev) => [newProj, ...prev]);
    setActivities((prev) => [{ id: `a-${Date.now()}`, type: 'submission', date: new Date().toISOString().slice(0, 10), actor: role, text: `Created new project: ${newProj.name}` }, ...prev]);
    setIsNewProjectModalOpen(false);
    setNewProjectForm(createEmptyProjectForm());
    showToast(`Created ${newProj.name}`);
  };

  const updateNewProjectForm = (field: string, value: string) => setNewProjectForm((prev: any) => ({ ...prev, [field]: value }));
  const updateWorkItem = (index: number, field: string, value: string) => setNewProjectForm((prev: any) => ({
    ...prev,
    items: prev.items.map((item: any, itemIndex: number) => itemIndex === index ? { ...item, [field]: value } : item)
  }));

  const handleReview = (id: string, status: string) => {
    setReports((prev) => prev.map((r) => r.id === id ? { ...r, status } : r));
    showToast(`Report marked as ${status}`);
  };

  const handleCopy = (p: any) => {
    navigator.clipboard?.writeText(`SiteMeter Update: ${p.name} — ${p.weightedProgress.toFixed(1)}% (${p.status})`).catch(() => {});
    showToast(`Copied summary for ${p.name}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col lg:flex-row">
      {toast && <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm shadow-lg">{toast}</div>}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} awaitingReview={portfolio.awaitingReview} role={role} setRole={setRole} />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
        {activeTab === 'overview' && <OverviewPage portfolio={portfolio} projectMetrics={projectMetrics} onNewProject={() => setIsNewProjectModalOpen(true)} />}
        {activeTab === 'projects' && <ProjectsPage projectMetrics={projectMetrics} onSelectProject={(id: string) => { setSelectedProjectId(id); setActiveTab('detail'); }} onNewProject={() => setIsNewProjectModalOpen(true)} />}
        {activeTab === 'detail' && <ProjectDetailPage project={selectedProject} onBack={() => setActiveTab('projects')} onUpdateQty={handleUpdateQty} />}
        {activeTab === 'review' && <ReviewQueuePage reports={reports} onReview={handleReview} />}
        {activeTab === 'reports' && <ClientReportsPage projectMetrics={projectMetrics} onCopy={handleCopy} />}
        {activeTab === 'activity' && <ActivityLogPage activities={activities} />}
        {activeTab === 'guide' && <GuidePage />}
      </main>
      {isNewProjectModalOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/50 p-3 sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) setIsNewProjectModalOpen(false); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="new-project-title" className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl">
            <header className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6">
              <div>
                <h2 id="new-project-title" className="text-lg font-bold text-slate-900">Create New Project</h2>
                <p className="mt-0.5 text-sm text-slate-500">Add project details and planned work.</p>
              </div>
              <button type="button" aria-label="Close dialog" onClick={() => setIsNewProjectModalOpen(false)} className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800">
                <X className="h-5 w-5" />
              </button>
            </header>
            <form onSubmit={handleCreateProject} className="flex min-h-0 flex-1 flex-col">
              <div className="overflow-y-auto px-5 py-5 sm:px-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="text-sm font-medium text-slate-700 sm:col-span-2">Project Name <span className="text-rose-600">*</span>
                    <input required value={newProjectForm.name} onChange={(event) => updateNewProjectForm('name', event.target.value)} className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#0d684c] focus:ring-2 focus:ring-[#0d684c]/15" placeholder="e.g. North Ridge Medical Centre" />
                  </label>
                  <label className="text-sm font-medium text-slate-700">Sector
                    <select value={newProjectForm.sector} onChange={(event) => updateNewProjectForm('sector', event.target.value)} className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#0d684c] focus:ring-2 focus:ring-[#0d684c]/15">
                      {['Commercial', 'Healthcare', 'Education', 'Infrastructure', 'Residential'].map((sector) => <option key={sector}>{sector}</option>)}
                    </select>
                  </label>
                  <label className="text-sm font-medium text-slate-700">Target Finish Date
                    <input type="date" required value={newProjectForm.targetFinish} onChange={(event) => updateNewProjectForm('targetFinish', event.target.value)} className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#0d684c] focus:ring-2 focus:ring-[#0d684c]/15" />
                  </label>
                  <label className="text-sm font-medium text-slate-700">Location
                    <input value={newProjectForm.location} onChange={(event) => updateNewProjectForm('location', event.target.value)} className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#0d684c] focus:ring-2 focus:ring-[#0d684c]/15" placeholder="City or site address" />
                  </label>
                  <label className="text-sm font-medium text-slate-700">Project Manager
                    <input value={newProjectForm.manager} onChange={(event) => updateNewProjectForm('manager', event.target.value)} className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#0d684c] focus:ring-2 focus:ring-[#0d684c]/15" />
                  </label>
                  <label className="text-sm font-medium text-slate-700 sm:col-span-2">Site Supervisor
                    <input value={newProjectForm.supervisor} onChange={(event) => updateNewProjectForm('supervisor', event.target.value)} className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#0d684c] focus:ring-2 focus:ring-[#0d684c]/15" />
                  </label>
                </div>

                <div className="mt-7 border-t border-slate-200 pt-5">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">Work Items</h3>
                      <p className="text-xs text-slate-500">Define planned quantities, progress, weighting, and schedule.</p>
                    </div>
                    <button type="button" onClick={() => setNewProjectForm((prev: any) => ({ ...prev, items: [...prev.items, createEmptyWorkItem()] }))} className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#0d684c]/30 px-2.5 py-1.5 text-xs font-semibold text-[#0d684c] hover:bg-emerald-50">
                      <Plus className="h-3.5 w-3.5" /> Add Work Item
                    </button>
                  </div>
                  <div className="space-y-3">
                    {newProjectForm.items.map((item: any, index: number) => (
                      <div key={index} className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
                        <div className="mb-3 flex items-center justify-between">
                          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Work item {index + 1}</span>
                          <button type="button" aria-label={`Delete work item ${index + 1}`} onClick={() => setNewProjectForm((prev: any) => ({ ...prev, items: prev.items.filter((_: any, itemIndex: number) => itemIndex !== index) }))} className="rounded p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                          <label className="col-span-2 text-xs font-medium text-slate-600 sm:col-span-2">Work Item Name
                            <input required value={item.name} onChange={(event) => updateWorkItem(index, 'name', event.target.value)} className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-sm outline-none focus:border-[#0d684c] focus:ring-2 focus:ring-[#0d684c]/15" placeholder="e.g. Foundation concrete" />
                          </label>
                          <label className="text-xs font-medium text-slate-600">Unit
                            <input value={item.unit} onChange={(event) => updateWorkItem(index, 'unit', event.target.value)} className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-sm outline-none focus:border-[#0d684c] focus:ring-2 focus:ring-[#0d684c]/15" placeholder="m³, tons" />
                          </label>
                          <label className="text-xs font-medium text-slate-600">Weight %
                            <input type="number" min="0" step="0.1" value={item.weight} onChange={(event) => updateWorkItem(index, 'weight', event.target.value)} className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-sm outline-none focus:border-[#0d684c] focus:ring-2 focus:ring-[#0d684c]/15" />
                          </label>
                          <label className="text-xs font-medium text-slate-600">Planned Qty
                            <input type="number" min="0" step="any" value={item.plannedQty} onChange={(event) => updateWorkItem(index, 'plannedQty', event.target.value)} className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-sm outline-none focus:border-[#0d684c] focus:ring-2 focus:ring-[#0d684c]/15" />
                          </label>
                          <label className="text-xs font-medium text-slate-600">Actual Qty
                            <input type="number" min="0" step="any" value={item.actualQty} onChange={(event) => updateWorkItem(index, 'actualQty', event.target.value)} className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-sm outline-none focus:border-[#0d684c] focus:ring-2 focus:ring-[#0d684c]/15" />
                          </label>
                          <label className="text-xs font-medium text-slate-600">Planned Start
                            <input type="date" required value={item.plannedStart} onChange={(event) => updateWorkItem(index, 'plannedStart', event.target.value)} className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-sm outline-none focus:border-[#0d684c] focus:ring-2 focus:ring-[#0d684c]/15" />
                          </label>
                          <label className="text-xs font-medium text-slate-600">End Date
                            <input type="date" required value={item.plannedEnd} onChange={(event) => updateWorkItem(index, 'plannedEnd', event.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-2 text-sm outline-none focus:border-[#0d684c] focus:ring-2 focus:ring-[#0d684c]/15" />
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <footer className="flex justify-end gap-2 border-t border-slate-200 bg-white px-5 py-4 sm:px-6">
                <button type="button" onClick={() => setIsNewProjectModalOpen(false)} className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
                <button type="submit" className="rounded-md bg-[#0d684c] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0f766e]">Create Project</button>
              </footer>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

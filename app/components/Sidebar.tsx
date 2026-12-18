'use client';
import React from 'react';
import { LayoutDashboard, FolderKanban, ClipboardCheck, FileText, Activity, BookOpen, ShieldCheck } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, awaitingReview, role, setRole }: any) {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'review', label: 'Review queue', icon: ClipboardCheck, badge: awaitingReview },
    { id: 'reports', label: 'Client reports', icon: FileText },
    { id: 'activity', label: 'Activity log', icon: Activity },
    { id: 'guide', label: 'Project guide', icon: BookOpen }
  ];

  return (
    <aside className="hidden lg:flex lg:flex-col w-64 bg-white border-r border-slate-200 shrink-0">
      <div className="p-5 border-b border-slate-100 flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-[#0d684c] text-white flex items-center justify-center font-bold text-sm">SM</div>
        <div>
          <div className="font-bold text-slate-900 leading-none">SiteMeter.</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Capital Builders</div>
        </div>
      </div>
      <div className="px-4 pt-3 pb-1">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#e6f4ee] text-[#0d684c] font-bold text-xs flex items-center justify-center">CB</div>
          <div className="min-w-0 flex-1">
            <div className="text-xs font-semibold text-slate-900 truncate">Capital Builders</div>
            <div className="text-[10px] text-slate-500">Project workspace</div>
          </div>
          <ShieldCheck className="w-4 h-4 text-[#0d684c] shrink-0" />
        </div>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id || (item.id === 'projects' && activeTab === 'detail');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${active ? 'bg-[#e6f4ee] text-[#0d684c]' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
            >
              <span className="flex items-center gap-2.5"><Icon className="w-4 h-4" />{item.label}</span>
              {item.badge > 0 && <span className="px-2 py-0.5 text-[11px] rounded-full font-bold bg-amber-100 text-amber-800">{item.badge}</span>}
            </button>
          );
        })}
      </nav>
      <div className="p-4 border-t border-slate-100">
        <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-1.5">Role Preview</label>
        <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2">
          <option value="Company official">Company official</option>
          <option value="Project manager">Project manager</option>
          <option value="Site supervisor">Site supervisor</option>
        </select>
      </div>
    </aside>
  );
}

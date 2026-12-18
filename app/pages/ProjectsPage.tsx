'use client';
import React from 'react';
import { Plus, ChevronRight } from 'lucide-react';
import { StatusBadge, ProgressRing } from '@/app/components/UI';
import { fmtPct, fmtDate } from '@/lib/progress.mjs';
import { STATUS_COLORS } from '@/lib/constants';

export default function ProjectsPage({ projectMetrics, onSelectProject, onNewProject }: any) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Your projects</h1>
          <p className="text-sm text-slate-500">Measured progress across {projectMetrics.length} active construction sites.</p>
        </div>
        <button onClick={onNewProject} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0d684c] hover:bg-[#0f766e] text-white text-sm font-semibold">
          <Plus className="w-4 h-4" /> New project
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {projectMetrics.map((p: any) => (
          <div key={p.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#0d684c]">{p.sector}</span>
                <h2 className="font-bold text-slate-900 text-base">{p.name}</h2>
                <p className="text-xs text-slate-500">{p.location}</p>
                <div className="flex items-center gap-2 mt-2"><StatusBadge status={p.status} /><span className="text-xs font-semibold text-slate-700">{fmtPct(p.variance, true)}</span></div>
              </div>
              <ProgressRing value={p.weightedProgress} color={STATUS_COLORS[p.status]} />
            </div>
            <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-lg text-xs">
              <div><span className="text-slate-500 block">Forecast</span><span className="font-semibold">{fmtDate(p.forecastStr)}</span></div>
              <div><span className="text-slate-500 block">Target</span><span className="font-semibold">{fmtDate(p.targetFinish)}</span></div>
            </div>
            <button onClick={() => onSelectProject(p.id)} className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#0d684c] text-white text-sm font-medium">
              View Details <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

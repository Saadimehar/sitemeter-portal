'use client';
import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { StatusBadge } from '@/app/components/UI';
import { fmtNumber, fmtDate } from '@/lib/progress.mjs';

export default function ProjectDetailPage({ project, onBack, onUpdateQty }: any) {
  if (!project) return null;
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50"><ArrowLeft className="w-4 h-4" /></button>
        <div>
          <div className="flex items-center gap-2"><h1 className="text-xl font-bold text-slate-900">{project.name}</h1><StatusBadge status={project.status} /></div>
          <p className="text-xs text-slate-500">{project.location} • Target: {fmtDate(project.targetFinish)}</p>
        </div>
      </div>
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-600 text-xs uppercase">
            <tr><th className="px-4 py-3">Work Item</th><th className="px-4 py-3">Planned Qty</th><th className="px-4 py-3">Actual Qty (Live Edit)</th><th className="px-4 py-3">Progress</th><th className="px-4 py-3">Status</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {project.items.map((it: any) => (
              <tr key={it.id}>
                <td className="px-4 py-3 font-medium">{it.name}</td>
                <td className="px-4 py-3">{fmtNumber(it.plannedQty, it.unit)}</td>
                <td className="px-4 py-3">
                  <input type="number" min="0" max={it.plannedQty} value={it.actualQty} onChange={(e) => onUpdateQty(project.id, it.id, e.target.value)} className="w-24 px-2 py-1 text-xs border border-slate-300 rounded-md" />
                </td>
                <td className="px-4 py-3 font-semibold">{Math.round(it.progressPct)}%</td>
                <td className="px-4 py-3"><StatusBadge status={it.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

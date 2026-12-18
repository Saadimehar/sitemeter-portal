'use client';
import React from 'react';
import { Copy } from 'lucide-react';
import { StatusBadge, ProgressRing } from '@/app/components/UI';
import { fmtPct, fmtDate } from '@/lib/progress.mjs';
import { STATUS_COLORS } from '@/lib/constants';

export default function ClientReportsPage({ projectMetrics, onCopy }: any) {
  return (
    <div className="space-y-6">
      <div><h1 className="text-xl font-bold text-slate-900">Client Reports</h1><p className="text-sm text-slate-500">WhatsApp-shareable board summaries</p></div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {projectMetrics.map((p: any) => (
          <div key={p.id} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex justify-between items-start">
              <div><h2 className="font-bold text-lg text-slate-900">{p.name}</h2><p className="text-xs text-slate-500">Forecast: {fmtDate(p.forecastStr)}</p></div>
              <StatusBadge status={p.status} />
            </div>
            <div className="flex items-center gap-5 bg-slate-50 p-4 rounded-xl">
              <ProgressRing value={p.weightedProgress} color={STATUS_COLORS[p.status]} />
              <div className="text-sm text-slate-700">Project is <strong>{fmtPct(Math.abs(p.variance))} {p.variance >= 0 ? 'ahead of' : 'behind'}</strong> plan.</div>
            </div>
            <button onClick={() => onCopy(p)} className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-green-600 text-white text-sm font-semibold">
              <Copy className="w-4 h-4" /> Copy WhatsApp Summary
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

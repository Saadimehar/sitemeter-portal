'use client';
import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { fmtNumber, fmtDate } from '@/lib/progress.mjs';

export default function ReviewQueuePage({ reports, onReview }: any) {
  const pending = reports.filter((r: any) => r.status === 'pending');
  return (
    <div className="space-y-6">
      <div><h1 className="text-xl font-bold text-slate-900">Review Queue</h1><p className="text-sm text-slate-500">{pending.length} pending site reports</p></div>
      <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 shadow-sm">
        {pending.length === 0 ? <div className="p-8 text-center text-sm text-slate-500">All caught up!</div> : pending.map((r: any) => (
          <div key={r.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-slate-900 text-sm">{r.projectName}</h3>
              <p className="text-xs text-slate-600 mt-1">{r.workItem}: <strong>{fmtNumber(r.qtyReported, r.unit)}</strong> • {r.supervisor} • {fmtDate(r.submittedAt)}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => onReview(r.id, 'approved')} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-600 text-white text-xs font-medium"><CheckCircle2 className="w-3.5 h-3.5" /> Approve</button>
              <button onClick={() => onReview(r.id, 'rejected')} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 text-red-700 border border-red-200 text-xs font-medium"><XCircle className="w-3.5 h-3.5" /> Changes</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

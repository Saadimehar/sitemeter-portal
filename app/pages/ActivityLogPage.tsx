'use client';
import React from 'react';
import { fmtDate } from '@/lib/progress.mjs';

export default function ActivityLogPage({ activities }: any) {
  return (
    <div className="space-y-6">
      <div><h1 className="text-xl font-bold text-slate-900">Activity Log</h1><p className="text-sm text-slate-500">Audit trail of site updates and alerts</p></div>
      <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 shadow-sm">
        {activities.map((a: any) => (
          <div key={a.id} className="p-4 text-sm text-slate-800">
            <p>{a.text}</p>
            <p className="text-xs text-slate-500 mt-1">{a.actor} • {fmtDate(a.date)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

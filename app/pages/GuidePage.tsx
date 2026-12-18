'use client';
import React from 'react';

export default function GuidePage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-xl font-bold text-slate-900">Project Guide</h1>
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-3 text-sm text-slate-700">
        <p><strong>Work Item Progress %:</strong> min(100, (actualQty / plannedQty) × 100)</p>
        <p><strong>Weighted Progress %:</strong> sum(itemProgress × itemWeight) / sum(weights)</p>
        <p><strong>Status Thresholds:</strong> Ahead (≥ +3%), On track (-3% to +3%), At risk (-10% to -3%), Delayed (&lt; -10%).</p>
      </div>
    </div>
  );
}

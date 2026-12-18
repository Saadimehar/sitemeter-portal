'use client';
import React from 'react';
import { Plus } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';
import { KpiCard } from '@/app/components/UI';
import { fmtPct } from '@/lib/progress.mjs';
import { STATUS_COLORS } from '@/lib/constants';

export default function OverviewPage({ portfolio, projectMetrics, onNewProject }: any) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Capital Builders / Site Operations</span>
          <h1 className="text-2xl font-bold text-slate-900 mt-0.5">Every site. One clear picture.</h1>
          <p className="text-sm text-slate-500">Track physical progress, spot delays early, and keep your next decision informed.</p>
        </div>
        <button onClick={onNewProject} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0d684c] hover:bg-[#0f766e] text-white text-sm font-semibold shadow-sm">
          <Plus className="w-4 h-4" /> New project
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4">
        <KpiCard label="Portfolio Progress" value={fmtPct(portfolio.avgProgress)} trend="+3.4% vs lw" trendUp={true} />
        <KpiCard label="Plan vs Actual" value={fmtPct(portfolio.variance, true)} trend={portfolio.variance >= 0 ? 'Ahead' : 'Behind'} trendUp={portfolio.variance >= 0} />
        <KpiCard label="Projects Delayed" value={portfolio.delayedProjectsCount} trend={`${projectMetrics.length} active`} trendUp={portfolio.delayedProjectsCount === 0} />
        <KpiCard label="Active Alerts" value={portfolio.activeAlerts} trend="At risk / Delayed" trendUp={portfolio.activeAlerts === 0} />
        <KpiCard label="Awaiting Review" value={portfolio.awaitingReview} trend="Needs action" trendUp={portfolio.awaitingReview === 0} />
        <KpiCard label="Avg Forecast Delay" value={`${Math.round(portfolio.avgForecastDelay)}d`} trend={portfolio.avgForecastDelay <= 0 ? 'On target' : 'Past target'} trendUp={portfolio.avgForecastDelay <= 0} />
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-900 mb-4">Progress by Project (%)</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={projectMetrics} layout="vertical" margin={{ left: 20, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} unit="%" />
              <YAxis type="category" dataKey="name" width={150} tick={{ fontSize: 12 }} />
              <Tooltip formatter={(val: any) => [`${Number(val).toFixed(1)}%`, 'Actual']} />
              <Bar dataKey="weightedProgress" radius={[0, 4, 4, 0]} barSize={18}>
                {projectMetrics.map((p: any) => <Cell key={p.id} fill={STATUS_COLORS[p.status]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

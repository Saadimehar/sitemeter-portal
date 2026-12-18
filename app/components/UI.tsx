'use client';
import React from 'react';
import { STATUS_COLORS, STATUS_BG } from '@/lib/constants';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line } from 'recharts';

export function StatusBadge({ status }: { status: string }) {
  const cls = STATUS_BG[status] || STATUS_BG['Not started'];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${cls}`}>
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: STATUS_COLORS[status] || '#64748b' }} />
      {status}
    </span>
  );
}

export function ProgressRing({ value, size = 76, stroke = 7, color = '#16a34a' }: any) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, value || 0));
  const offset = circumference - (clamped / 100) * circumference;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#e2e8f0" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={stroke} strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" className="transition-all duration-500" />
      </svg>
      <span className="absolute text-sm font-bold text-slate-900">{Math.round(clamped)}%</span>
    </div>
  );
}

export function KpiCard({ label, value, trend, trendUp, sparkData, sparkColor = '#16a34a' }: any) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 kpi-card-shadow flex flex-col justify-between gap-2">
      <span className="text-xs font-medium text-slate-500">{label}</span>
      <div className="flex items-end justify-between gap-2">
        <div>
          <div className="text-xl sm:text-2xl font-bold text-slate-900">{value}</div>
          {trend && (
            <div className={`inline-flex items-center gap-0.5 text-[11px] font-medium mt-0.5 ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
              {trendUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              <span>{trend}</span>
            </div>
          )}
        </div>
        {sparkData && sparkData.length > 0 && (
          <div className="w-16 h-9 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sparkData}>
                <Line type="monotone" dataKey="v" stroke={sparkColor} strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}

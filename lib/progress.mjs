export const fmtNumber = (val, unit = '') => {
  if (val === null || val === undefined || isNaN(val)) return '—';
  const formatted = Number(val).toLocaleString('en-US', {
    maximumFractionDigits: Number(val) % 1 === 0 ? 0 : 1
  });
  return unit ? `${formatted} ${unit}` : formatted;
};

export const fmtPct = (val, showSign = false) => {
  if (val === null || val === undefined || isNaN(val)) return '—';
  const sign = showSign && val > 0 ? '+' : '';
  return `${sign}${Number(val).toFixed(1)}%`;
};

export const fmtDate = (dateInput) => {
  if (!dateInput) return '—';
  const d = typeof dateInput === 'string'
    ? new Date(dateInput + (dateInput.length === 10 ? 'T12:00:00' : ''))
    : dateInput;
  if (isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
};

export const addDays = (date, days) => {
  const res = new Date(date.getTime());
  res.setDate(res.getDate() + Math.round(days));
  return res;
};

export const diffDays = (a, b) => Math.round((a.getTime() - b.getTime()) / (24 * 60 * 60 * 1000));

export const getLastNDates = (n = 30, today = new Date('2026-12-18T12:00:00')) => {
  const arr = [];
  for (let i = n - 1; i >= 0; i--) {
    arr.push(addDays(today, -i).toISOString().slice(0, 10));
  }
  return arr;
};

export function getStatusFromVariance(variance, actualQty, plannedPct) {
  if (actualQty === 0 && plannedPct === 0) return 'Not started';
  if (variance >= 3) return 'Ahead';
  if (variance >= -3) return 'On track';
  if (variance >= -10) return 'At risk';
  return 'Delayed';
}

export function calcPlannedPctAtDate(startStr, endStr, refDate) {
  const start = new Date(startStr + 'T12:00:00');
  const end = new Date(endStr + 'T12:00:00');
  if (refDate <= start) return 0;
  if (refDate >= end) return 100;
  const total = end.getTime() - start.getTime();
  return total <= 0 ? 100 : ((refDate.getTime() - start.getTime()) / total) * 100;
}

export function calcWorkItemMetrics(item, refDate = new Date('2026-12-18T12:00:00')) {
  const progressPct = Math.min(100, item.plannedQty > 0 ? (item.actualQty / item.plannedQty) * 100 : 0);
  const plannedPct = calcPlannedPctAtDate(item.plannedStart, item.plannedEnd, refDate);
  const variance = progressPct - plannedPct;
  const last7 = (item.dailyLogs || []).slice(-7);
  const avgDailyRate7d = last7.reduce((s, l) => s + l.qty, 0) / 7;
  const remainingQty = Math.max(0, item.plannedQty - item.actualQty);
  const targetEnd = new Date(item.plannedEnd + 'T12:00:00');
  const forecastDate = remainingQty === 0 ? refDate : avgDailyRate7d > 0 ? addDays(refDate, Math.ceil(remainingQty / avgDailyRate7d)) : targetEnd;
  const delayDays = remainingQty === 0 ? 0 : diffDays(forecastDate, targetEnd);
  const status = progressPct >= 100 ? 'Completed' : getStatusFromVariance(variance, item.actualQty, plannedPct);
  return { ...item, progressPct, plannedPct, variance, avgDailyRate7d, remainingQty, forecastDate, forecastStr: forecastDate.toISOString().slice(0, 10), delayDays, status };
}

export function calcProjectMetrics(project, refDate = new Date('2026-12-18T12:00:00')) {
  const items = project.items.map((it) => calcWorkItemMetrics(it, refDate));
  const totalWeight = items.reduce((s, it) => s + it.weight, 0) || 1;
  const weightedProgress = items.reduce((s, it) => s + it.progressPct * it.weight, 0) / totalWeight;
  const plannedProgress = items.reduce((s, it) => s + it.plannedPct * it.weight, 0) / totalWeight;
  const variance = weightedProgress - plannedProgress;
  const dates = getLastNDates(30, refDate);
  const dailySeries = dates.map((date) => {
    let pctGain = 0;
    items.forEach((it) => {
      const log = (it.dailyLogs || []).find((l) => l.date === date);
      if (log && it.plannedQty > 0) pctGain += ((log.qty / it.plannedQty) * 100 * it.weight) / totalWeight;
    });
    return { date, label: date.slice(5), progressGain: Number(pctGain.toFixed(2)) };
  });
  const avgDailyPctRate = dailySeries.slice(-7).reduce((s, d) => s + d.progressGain, 0) / 7;
  const remainingPct = Math.max(0, 100 - weightedProgress);
  const targetFinishDate = new Date(project.targetFinish + 'T12:00:00');
  const forecastFinishDate = remainingPct <= 0.1 ? refDate : avgDailyPctRate > 0.01 ? addDays(refDate, Math.ceil(remainingPct / avgDailyPctRate)) : addDays(targetFinishDate, 14);
  const delayDays = diffDays(forecastFinishDate, targetFinishDate);
  const status = getStatusFromVariance(variance, weightedProgress, plannedProgress);
  const completedCount = items.filter((it) => it.progressPct >= 100).length;
  let runningActual = Math.max(0, weightedProgress - dailySeries.reduce((s, d) => s + d.progressGain, 0));
  const todayStr = refDate.toISOString().slice(0, 10);
  const sCurveData = dailySeries.map((d) => {
    runningActual = Math.min(100, runningActual + d.progressGain);
    const refD = new Date(d.date + 'T12:00:00');
    const plannedAtD = items.reduce((s, it) => s + calcPlannedPctAtDate(it.plannedStart, it.plannedEnd, refD) * it.weight, 0) / totalWeight;
    return { date: d.date, label: d.label, planned: Number(plannedAtD.toFixed(1)), actual: Number(runningActual.toFixed(1)), forecast: d.date === todayStr ? Number(runningActual.toFixed(1)) : null };
  });
  return { ...project, items, weightedProgress, plannedProgress, variance, avgDailyPctRate, forecastFinishDate, forecastStr: forecastFinishDate.toISOString().slice(0, 10), targetFinishDate, delayDays, status, completedCount, totalItems: items.length, dailySeries, sCurveData };
}

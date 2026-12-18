import { getLastNDates } from './progress.mjs';

export const buildDailyLogs = (totalQty, pattern = 'steady') => {
  const dates = getLastNDates(30);
  const baseDaily = totalQty / 35;
  return dates.map((date, idx) => {
    let factor = 1;
    if (pattern === 'ahead') factor = 1.15 + Math.sin(idx * 0.7) * 0.25;
    if (pattern === 'delayed') factor = 0.45 + Math.cos(idx * 0.5) * 0.2;
    if (pattern === 'at_risk') factor = 0.72 + Math.sin(idx * 0.9) * 0.2;
    if (pattern === 'none') factor = 0;
    return { date, qty: Math.max(0, Math.round(baseDaily * factor * 10) / 10) };
  });
};

export const INITIAL_PROJECTS = [
  {
    id: 'p1', name: 'Margalla Heights Tower', sector: 'Residential', location: 'Sector E-11, Islamabad',
    manager: 'Tariq Mahmood', supervisor: 'Kamran Siddiqui', targetFinish: '2027-03-12', budget: 'PKR 1.45B',
    items: [
      { id: 'w1-1', name: 'Excavation & Shoring', unit: 'm³', plannedQty: 4500, actualQty: 4500, weight: 15, plannedStart: '2026-09-01', plannedEnd: '2026-10-15', dailyLogs: buildDailyLogs(1200, 'ahead') },
      { id: 'w1-2', name: 'Foundation Concrete', unit: 'm³', plannedQty: 2200, actualQty: 2050, weight: 25, plannedStart: '2026-10-10', plannedEnd: '2026-12-25', dailyLogs: buildDailyLogs(950, 'ahead') },
      { id: 'w1-3', name: 'Structural Steel', unit: 'tons', plannedQty: 380, actualQty: 265, weight: 30, plannedStart: '2026-11-01', plannedEnd: '2027-01-30', dailyLogs: buildDailyLogs(145, 'ahead') },
      { id: 'w1-4', name: 'Block Masonry', unit: 'sq.m', plannedQty: 6000, actualQty: 1850, weight: 20, plannedStart: '2026-11-25', plannedEnd: '2027-02-20', dailyLogs: buildDailyLogs(1200, 'ahead') },
      { id: 'w1-5', name: 'MEP Rough-in', unit: '%', plannedQty: 100, actualQty: 0, weight: 10, plannedStart: '2027-01-05', plannedEnd: '2027-03-10', dailyLogs: buildDailyLogs(0, 'none') }
    ]
  },
  {
    id: 'p2', name: 'Blue Area Commercial Plaza', sector: 'Commercial', location: 'Jinnah Avenue, Islamabad',
    manager: 'Ayesha Raza', supervisor: 'Bilal Ahmed', targetFinish: '2027-02-15', budget: 'PKR 2.10B',
    items: [
      { id: 'w2-1', name: 'Basement Excavation', unit: 'm³', plannedQty: 6200, actualQty: 5400, weight: 20, plannedStart: '2026-09-10', plannedEnd: '2026-11-15', dailyLogs: buildDailyLogs(900, 'delayed') },
      { id: 'w2-2', name: 'Raft Foundation Concrete', unit: 'm³', plannedQty: 3100, actualQty: 1650, weight: 25, plannedStart: '2026-10-20', plannedEnd: '2026-12-20', dailyLogs: buildDailyLogs(650, 'delayed') },
      { id: 'w2-3', name: 'Structural Steel Columns', unit: 'tons', plannedQty: 450, actualQty: 110, weight: 25, plannedStart: '2026-11-10', plannedEnd: '2027-01-25', dailyLogs: buildDailyLogs(70, 'delayed') },
      { id: 'w2-4', name: 'Curtain Wall Masonry', unit: 'sq.m', plannedQty: 4800, actualQty: 420, weight: 20, plannedStart: '2026-11-28', plannedEnd: '2027-02-10', dailyLogs: buildDailyLogs(210, 'delayed') },
      { id: 'w2-5', name: 'MEP Rough-in', unit: '%', plannedQty: 100, actualQty: 5, weight: 10, plannedStart: '2026-12-10', plannedEnd: '2027-02-15', dailyLogs: buildDailyLogs(5, 'delayed') }
    ]
  }
];

export const INITIAL_REPORTS = [
  { id: 'r1', projectId: 'p1', projectName: 'Margalla Heights Tower', supervisor: 'Kamran Siddiqui', workItem: 'Foundation Concrete', qtyReported: 120, unit: 'm³', submittedAt: '2026-12-18T08:30:00', status: 'pending', reviewTimeHours: null },
  { id: 'r2', projectId: 'p2', projectName: 'Blue Area Commercial Plaza', supervisor: 'Bilal Ahmed', workItem: 'Structural Steel Columns', qtyReported: 14, unit: 'tons', submittedAt: '2026-12-15T14:20:00', status: 'pending', reviewTimeHours: null },
  { id: 'r3', projectId: 'p1', projectName: 'Margalla Heights Tower', supervisor: 'Kamran Siddiqui', workItem: 'Structural Steel', qtyReported: 28, unit: 'tons', submittedAt: '2026-12-17T09:15:00', status: 'approved', reviewTimeHours: 4.5 }
];

export const INITIAL_ACTIVITIES = [
  { id: 'a1', type: 'submission', date: '2026-12-18', actor: 'Kamran Siddiqui', text: 'Submitted daily report: 120 m³ Foundation Concrete on Margalla Heights Tower.' },
  { id: 'a2', type: 'alert', date: '2026-12-18', actor: 'System', text: 'Delay alert triggered: Structural Steel Columns on Blue Area Commercial Plaza exceeds -10% variance.' },
  { id: 'a3', type: 'approval', date: '2026-12-17', actor: 'Tariq Mahmood', text: 'Approved 28 tons Structural Steel report for Margalla Heights Tower.' }
];

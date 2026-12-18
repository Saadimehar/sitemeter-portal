export const TODAY_STR = '2026-12-18';
export const TODAY = new Date('2026-12-18T12:00:00');
export const DAY_MS = 24 * 60 * 60 * 1000;

export const STATUS_COLORS: Record<string, string> = {
  Ahead: '#16a34a',
  'On track': '#16a34a',
  Completed: '#16a34a',
  'At risk': '#d97706',
  Delayed: '#dc2626',
  'Not started': '#64748b'
};

export const STATUS_BG: Record<string, string> = {
  Ahead: 'bg-green-50 text-green-700 border-green-200',
  'On track': 'bg-green-50 text-green-700 border-green-200',
  Completed: 'bg-green-50 text-green-700 border-green-200',
  'At risk': 'bg-amber-50 text-amber-700 border-amber-200',
  Delayed: 'bg-red-50 text-red-700 border-red-200',
  'Not started': 'bg-slate-100 text-slate-600 border-slate-200'
};

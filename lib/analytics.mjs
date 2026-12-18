export function computePortfolioSummary(projectMetrics, reports) {
  const count = projectMetrics.length || 1;
  const avgProgress = projectMetrics.reduce((s, p) => s + p.weightedProgress, 0) / count;
  const avgPlanned = projectMetrics.reduce((s, p) => s + p.plannedProgress, 0) / count;
  const variance = avgProgress - avgPlanned;
  const delayedProjectsCount = projectMetrics.filter((p) => p.status === 'Delayed').length;
  const allItems = projectMetrics.flatMap((p) => p.items.map((it) => ({ ...it, projectName: p.name })));
  const activeAlerts = allItems.filter((it) => it.status === 'Delayed' || it.status === 'At risk').length;
  const awaitingReview = reports.filter((r) => r.status === 'pending').length;
  const avgForecastDelay = projectMetrics.reduce((s, p) => s + p.delayDays, 0) / count;
  return { avgProgress, avgPlanned, variance, delayedProjectsCount, activeAlerts, awaitingReview, avgForecastDelay, allItems };
}

import type { BadgeTone } from '../components/ui/Badge';
import type {
  Area,
  Demand,
  DemandFilters,
  Priority,
  Status,
} from '../types/Demand';

export interface DashboardMetrics {
  total: number;
  open: number;
  inProgress: number;
  completed: number;
  highPriority: number;
  critical: number;
  completionRate: number;
  statusDistribution: Record<Status, number>;
  priorityDistribution: Record<Priority, number>;
  topArea: Area | null;
  recentDemands: Demand[];
  recentCriticalDemands: Demand[];
}

export const defaultFilters: DemandFilters = {
  search: '',
  status: 'Todas',
  priority: 'Todas',
  area: 'Todas',
};

export function normalizeDemand(rawDemand: Demand): Demand {
  return {
    ...rawDemand,
    createdAt: new Date(rawDemand.createdAt).toISOString(),
  };
}

export function filterDemands(demands: Demand[], filters: DemandFilters) {
  const search = filters.search.trim().toLowerCase();

  return [...demands]
    .filter((demand) => {
      const matchesSearch =
        search.length === 0 ||
        demand.title.toLowerCase().includes(search) ||
        demand.description.toLowerCase().includes(search);
      const matchesStatus =
        filters.status === 'Todas' || demand.status === filters.status;
      const matchesPriority =
        filters.priority === 'Todas' || demand.priority === filters.priority;
      const matchesArea =
        filters.area === 'Todas' || demand.area === filters.area;

      return matchesSearch && matchesStatus && matchesPriority && matchesArea;
    })
    .sort(
      (current, next) =>
        new Date(next.createdAt).getTime() - new Date(current.createdAt).getTime(),
    );
}

export function buildDashboardMetrics(demands: Demand[]): DashboardMetrics {
  const statusDistribution: Record<Status, number> = {
    Aberta: 0,
    'Em andamento': 0,
    Concluída: 0,
  };

  const priorityDistribution: Record<Priority, number> = {
    Baixa: 0,
    Média: 0,
    Alta: 0,
    Crítica: 0,
  };

  const areaCount = new Map<Area, number>();

  for (const demand of demands) {
    statusDistribution[demand.status] += 1;
    priorityDistribution[demand.priority] += 1;
    areaCount.set(demand.area, (areaCount.get(demand.area) ?? 0) + 1);
  }

  const total = demands.length;
  const open = statusDistribution.Aberta;
  const inProgress = statusDistribution['Em andamento'];
  const completed = statusDistribution.Concluída;
  const critical = priorityDistribution.Crítica;
  const highPriority = priorityDistribution.Alta + priorityDistribution.Crítica;
  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

  const topArea =
    [...areaCount.entries()].sort((left, right) => right[1] - left[1])[0]?.[0] ?? null;

  const recentDemands = [...demands]
    .sort(
      (current, next) =>
        new Date(next.createdAt).getTime() - new Date(current.createdAt).getTime(),
    )
    .slice(0, 5);

  const recentCriticalDemands = recentDemands.filter(
    (demand) => demand.priority === 'Crítica' || demand.priority === 'Alta',
  );

  return {
    total,
    open,
    inProgress,
    completed,
    highPriority,
    critical,
    completionRate,
    statusDistribution,
    priorityDistribution,
    topArea,
    recentDemands,
    recentCriticalDemands,
  };
}

export function getPriorityTone(priority: Priority): BadgeTone {
  const toneMap: Record<Priority, BadgeTone> = {
    Baixa: 'success',
    Média: 'warning',
    Alta: 'danger',
    Crítica: 'critical',
  };

  return toneMap[priority];
}

export function getStatusTone(status: Status): BadgeTone {
  const toneMap: Record<Status, BadgeTone> = {
    Aberta: 'info',
    'Em andamento': 'accent',
    Concluída: 'success',
  };

  return toneMap[status];
}

export function getInsightMessages(metrics: DashboardMetrics) {
  return [
    `Há ${metrics.critical} demanda(s) crítica(s) que precisam de atenção imediata.`,
    `${metrics.completionRate}% das demandas ja foram concluidas.`,
    metrics.topArea
      ? `A area com mais demandas no momento e ${metrics.topArea}.`
      : 'Ainda nao ha dados suficientes para identificar uma area dominante.',
  ];
}

export function hasActiveFilters(filters: DemandFilters) {
  return (
    filters.search.trim().length > 0 ||
    filters.status !== 'Todas' ||
    filters.priority !== 'Todas' ||
    filters.area !== 'Todas'
  );
}

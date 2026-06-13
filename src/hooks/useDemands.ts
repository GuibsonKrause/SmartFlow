import { useMemo, useState } from 'react';
import { initialDemands } from '../data/initialDemands';
import { useLocalStorage } from './useLocalStorage';
import {
  buildDashboardMetrics,
  defaultFilters,
  filterDemands,
  hasActiveFilters,
} from '../utils/demandHelpers';
import type {
  Area,
  Demand,
  DemandFilters,
  DemandFormValues,
  Priority,
  Status,
} from '../types/Demand';

const STORAGE_KEY = 'smartflow_ads_demands';

function normalizeArea(area: string): Area {
  const normalized = area.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const map: Record<string, Area> = {
    Atendimento: 'Atendimento',
    Vendas: 'Vendas',
    Financeiro: 'Financeiro',
    Tecnologia: 'Tecnologia',
    Logistica: 'Logística',
    Educacao: 'Educação',
    'Seguranca da Informacao': 'Segurança da Informação',
  };

  return map[normalized] ?? 'Tecnologia';
}

function normalizeStatus(status: string): Status {
  const normalized = status.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const map: Record<string, Status> = {
    Aberta: 'Aberta',
    'Em andamento': 'Em andamento',
    Concluida: 'Concluída',
  };

  return map[normalized] ?? 'Aberta';
}

function normalizePriority(priority: string): Priority {
  const normalized = priority.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const map: Record<string, Priority> = {
    Baixa: 'Baixa',
    Media: 'Média',
    Alta: 'Alta',
    Critica: 'Crítica',
  };

  return map[normalized] ?? 'Baixa';
}

function normalizeDemand(rawDemand: Demand): Demand {
  return {
    ...rawDemand,
    area: normalizeArea(rawDemand.area),
    status: normalizeStatus(rawDemand.status),
    priority: normalizePriority(rawDemand.priority),
    createdAt: new Date(rawDemand.createdAt).toISOString(),
  };
}

function createDemandId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function useDemands() {
  const [demands, setDemands] = useLocalStorage<Demand[]>(
    STORAGE_KEY,
    initialDemands,
  );
  const [filters, setFilters] = useState<DemandFilters>(defaultFilters);

  const normalizedDemands = useMemo(
    () => demands.map((demand) => normalizeDemand(demand)),
    [demands],
  );

  const filteredDemands = useMemo(
    () => filterDemands(normalizedDemands, filters),
    [filters, normalizedDemands],
  );

  const metrics = useMemo(
    () => buildDashboardMetrics(normalizedDemands),
    [normalizedDemands],
  );

  function addDemand(values: DemandFormValues) {
    const newDemand: Demand = {
      ...values,
      id: createDemandId(),
      createdAt: new Date().toISOString(),
    };

    setDemands((current) => [newDemand, ...current]);
    return newDemand;
  }

  function updateDemandStatus(id: string, status: Status) {
    setDemands((current) =>
      current.map((demand) =>
        demand.id === id ? { ...demand, status } : demand,
      ),
    );
  }

  function deleteDemand(id: string) {
    setDemands((current) => current.filter((demand) => demand.id !== id));
  }

  function updateFilters(patch: Partial<DemandFilters>) {
    setFilters((current) => ({ ...current, ...patch }));
  }

  function clearFilters() {
    setFilters(defaultFilters);
  }

  return {
    demands: normalizedDemands,
    filteredDemands,
    filters,
    metrics,
    hasFilters: hasActiveFilters(filters),
    addDemand,
    updateDemandStatus,
    deleteDemand,
    updateFilters,
    clearFilters,
  };
}


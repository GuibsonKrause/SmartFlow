export const AREA_OPTIONS = [
  'Atendimento',
  'Vendas',
  'Financeiro',
  'Tecnologia',
  'Logística',
  'Educação',
  'Segurança da Informação',
] as const;

export const STATUS_OPTIONS = ['Aberta', 'Em andamento', 'Concluída'] as const;

export const PRIORITY_OPTIONS = ['Baixa', 'Média', 'Alta', 'Crítica'] as const;

export const RISK_LEVEL_OPTIONS = ['Baixo', 'Moderado', 'Alto'] as const;

export type Area = (typeof AREA_OPTIONS)[number];
export type Status = (typeof STATUS_OPTIONS)[number];
export type Priority = (typeof PRIORITY_OPTIONS)[number];
export type RiskLevel = (typeof RISK_LEVEL_OPTIONS)[number];

export interface Demand {
  id: string;
  title: string;
  description: string;
  area: Area;
  requester: string;
  status: Status;
  priority: Priority;
  createdAt: string;
}

export interface DemandFormValues {
  title: string;
  description: string;
  area: Area;
  requester: string;
  status: Status;
  priority: Priority;
}

export interface DemandFilters {
  search: string;
  status: Status | 'Todas';
  priority: Priority | 'Todas';
  area: Area | 'Todas';
}

export interface PrioritySuggestion {
  priority: Priority;
  riskLevel: RiskLevel;
  reason: string;
  keywords: string[];
  recommendation: string;
}

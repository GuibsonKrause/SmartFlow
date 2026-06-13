import type { PrioritySuggestion } from '../types/Demand';

interface PriorityRule {
  keywords: string[];
  priority: PrioritySuggestion['priority'];
  riskLevel: PrioritySuggestion['riskLevel'];
  reason: string;
  recommendation: string;
}

const priorityRules: PriorityRule[] = [
  {
    keywords: [
      'urgente',
      'parado',
      'nao funciona',
      'não funciona',
      'erro critico',
      'erro crítico',
      'sem acesso',
      'vazamento',
      'seguranca',
      'segurança',
      'indisponivel',
      'indisponível',
    ],
    priority: 'Crítica',
    riskLevel: 'Alto',
    reason:
      'Foram identificados termos ligados a indisponibilidade, risco operacional ou segurança.',
    recommendation:
      'Priorizar atendimento imediato, validar impacto e acionar a equipe responsável.',
  },
  {
    keywords: ['problema', 'falha', 'atraso', 'cliente reclamou', 'instavel', 'instável'],
    priority: 'Alta',
    riskLevel: 'Alto',
    reason:
      'O texto indica falha relevante ou impacto perceptível na operação e na experiência do cliente.',
    recommendation:
      'Tratar com alta prioridade e acompanhar até a estabilização do processo.',
  },
  {
    keywords: ['melhoria', 'ajuste', 'otimizacao', 'otimização', 'evolucao', 'evolução'],
    priority: 'Média',
    riskLevel: 'Moderado',
    reason:
      'A demanda sugere melhoria de processo ou ganho de produtividade sem indício forte de incidente.',
    recommendation:
      'Planejar na fila de evolução e alinhar prazo com a área solicitante.',
  },
];

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function suggestPriority(
  title: string,
  description: string,
): PrioritySuggestion {
  const normalizedText = normalizeText(`${title} ${description}`);

  for (const rule of priorityRules) {
    const keywords = rule.keywords.filter((keyword) =>
      normalizedText.includes(normalizeText(keyword)),
    );

    if (keywords.length > 0) {
      return {
        priority: rule.priority,
        riskLevel: rule.riskLevel,
        reason: rule.reason,
        keywords,
        recommendation: rule.recommendation,
      };
    }
  }

  return {
    priority: 'Baixa',
    riskLevel: 'Baixo',
    reason:
      'Não foram encontrados termos de urgência ou criticidade, indicando demanda de rotina.',
    keywords: [],
    recommendation:
      'Registrar a solicitação e seguir o fluxo normal de priorização da equipe.',
  };
}


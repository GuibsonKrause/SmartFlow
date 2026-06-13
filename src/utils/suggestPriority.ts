import type { PrioritySuggestion } from '../types/demand';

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
    priority: 'Critica',
    riskLevel: 'Alto',
    reason:
      'Foram identificados termos ligados a indisponibilidade, risco operacional ou seguranca.',
    recommendation:
      'Priorizar atendimento imediato, validar impacto e acionar a equipe responsavel.',
  },
  {
    keywords: ['problema', 'falha', 'atraso', 'cliente reclamou', 'instavel', 'instável'],
    priority: 'Alta',
    riskLevel: 'Alto',
    reason:
      'O texto indica falha relevante ou impacto perceptivel na operacao e na experiencia do cliente.',
    recommendation:
      'Tratar com alta prioridade e acompanhar ate a estabilizacao do processo.',
  },
  {
    keywords: ['melhoria', 'ajuste', 'otimizacao', 'otimização', 'evolucao', 'evolução'],
    priority: 'Media',
    riskLevel: 'Moderado',
    reason:
      'A demanda sugere melhoria de processo ou ganho de produtividade sem indicio forte de incidente.',
    recommendation:
      'Planejar na fila de evolucao e alinhar prazo com a area solicitante.',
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
      'Nao foram encontrados termos de urgencia ou criticidade, indicando demanda de rotina.',
    keywords: [],
    recommendation:
      'Registrar a solicitacao e seguir o fluxo normal de priorizacao da equipe.',
  };
}

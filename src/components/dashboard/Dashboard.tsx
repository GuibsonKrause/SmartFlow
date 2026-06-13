import { MetricCard } from './MetricCard';
import { Badge } from '../ui/Badge';
import { getInsightMessages, getPriorityTone, getStatusTone } from '../../utils/demandHelpers';
import type { DashboardMetrics } from '../../utils/demandHelpers';

interface DashboardProps {
  metrics: DashboardMetrics;
}

export function Dashboard({ metrics }: DashboardProps) {
  const insights = getInsightMessages(metrics);
  const metricCards = [
    {
      label: 'Total de demandas',
      value: metrics.total,
      helper: 'Volume total monitorado no dashboard.',
      tone: 'info' as const,
    },
    {
      label: 'Demandas abertas',
      value: metrics.open,
      helper: 'Itens aguardando atendimento ou triagem.',
      tone: 'accent' as const,
    },
    {
      label: 'Em andamento',
      value: metrics.inProgress,
      helper: 'Demandas em execução pela equipe.',
      tone: 'warning' as const,
    },
    {
      label: 'Concluídas',
      value: metrics.completed,
      helper: 'Demandas finalizadas com sucesso.',
      tone: 'success' as const,
    },
    {
      label: 'Alta prioridade',
      value: metrics.highPriority,
      helper: 'Itens de alta atenção ou risco.',
      tone: 'danger' as const,
    },
    {
      label: 'Taxa de conclusão',
      value: `${metrics.completionRate}%`,
      helper: 'Eficiência atual do fluxo de demandas.',
      tone: 'success' as const,
    },
  ];

  return (
    <section id="dashboard" className="dashboard-section">
      <div className="section-heading">
        <div>
          <p className="section-heading__eyebrow">Dashboard executivo</p>
          <h2>Painel com visão operacional e insights para tomada de decisão</h2>
        </div>
        <Badge tone={metrics.critical > 0 ? 'critical' : 'success'}>
          {metrics.critical} crítica(s)
        </Badge>
      </div>

      <div className="metric-grid">
        {metricCards.map((card) => (
          <MetricCard key={card.label} {...card} />
        ))}
      </div>

      <div className="dashboard-panels">
        <article className="dashboard-panel">
          <div className="panel-heading">
            <h3>Insights automáticos</h3>
            <span>Calculados localmente</span>
          </div>
          <div className="insight-list">
            {insights.map((insight) => (
              <div key={insight} className="insight-item">
                <span className="insight-item__dot" />
                <p>{insight}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="dashboard-panel">
          <div className="panel-heading">
            <h3>Status das demandas</h3>
            <span>Distribuição atual</span>
          </div>
          <div className="distribution-list">
            {Object.entries(metrics.statusDistribution).map(([label, value]) => (
              <div key={label} className="distribution-item">
                <div>
                  <Badge tone={getStatusTone(label as keyof typeof metrics.statusDistribution)}>
                    {label}
                  </Badge>
                </div>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </article>

        <article className="dashboard-panel">
          <div className="panel-heading">
            <h3>Prioridades</h3>
            <span>Risco e urgência</span>
          </div>
          <div className="distribution-list">
            {Object.entries(metrics.priorityDistribution).map(([label, value]) => (
              <div key={label} className="distribution-item">
                <div>
                  <Badge tone={getPriorityTone(label as keyof typeof metrics.priorityDistribution)}>
                    {label}
                  </Badge>
                </div>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </article>

        <article className="dashboard-panel">
          <div className="panel-heading">
            <h3>Demandas críticas recentes</h3>
            <span>Alta atenção operacional</span>
          </div>
          <div className="critical-list">
            {metrics.recentCriticalDemands.length === 0 ? (
              <p className="muted">Nenhuma demanda crítica recente no momento.</p>
            ) : (
              metrics.recentCriticalDemands.map((demand) => (
                <div key={demand.id} className="critical-list__item">
                  <div>
                    <strong>{demand.title}</strong>
                    <span>{demand.area}</span>
                  </div>
                  <Badge tone={getPriorityTone(demand.priority)}>{demand.priority}</Badge>
                </div>
              ))
            )}
          </div>
        </article>
      </div>
    </section>
  );
}

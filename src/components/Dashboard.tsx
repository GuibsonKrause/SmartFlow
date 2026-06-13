import { Demand, Status, Priority } from '../types/Demand';
import '../styles/Dashboard.css';

interface DashboardProps {
  demands: Demand[];
}

export function Dashboard({ demands }: DashboardProps) {
  const total = demands.length;
  const abertas = demands.filter(d => d.status === 'Aberta').length;
  const emAndamento = demands.filter(d => d.status === 'Em andamento').length;
  const concluidas = demands.filter(d => d.status === 'Concluída').length;
  const altaPrioridade = demands.filter(d => d.priority === 'Alta' || d.priority === 'Crítica').length;
  const recentDemands = [...demands]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const cards = [
    { label: 'Total de demandas', value: total, color: '#4f46e5' },
    { label: 'Demandas abertas', value: abertas, color: '#0ea5e9' },
    { label: 'Em andamento', value: emAndamento, color: '#f59e0b' },
    { label: 'Concluídas', value: concluidas, color: '#10b981' },
    { label: 'Alta prioridade', value: altaPrioridade, color: '#ef4444' }
  ];

  return (
    <section className="dashboard">
      <div className="welcome">
        <h2>Bem-vindo ao SmartFlow ADS</h2>
        <p>Organize, priorize e acompanhe suas demandas de forma simples e eficiente com apoio de IA simulada.</p>
      </div>

      <div className="cards-grid">
        {cards.map((card, index) => (
          <div key={index} className="stat-card" style={{ borderLeft: `4px solid ${card.color}` }}>
            <span className="stat-value">{card.value}</span>
            <span className="stat-label">{card.label}</span>
          </div>
        ))}
      </div>

      <div className="recent-demands">
        <h3>Demandas recentes</h3>
        <div className="recent-list">
          {recentDemands.map(demand => (
            <div key={demand.id} className="recent-item">
              <div className="recent-title">{demand.title}</div>
              <div className="recent-meta">
                <span className={`priority priority-${demand.priority.toLowerCase().replace(' ', '-')}`}>
                  {demand.priority}
                </span>
                <span className={`status status-${demand.status.toLowerCase().replace(' ', '-')}`}>
                  {demand.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

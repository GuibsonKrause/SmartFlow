import { Demand, Status } from '../types/Demand';
import '../styles/DemandCard.css';

interface DemandCardProps {
  demand: Demand;
  onUpdateStatus: (id: string, status: Status) => void;
  onDeleteDemand: (id: string) => void;
}

export function DemandCard({ demand, onUpdateStatus, onDeleteDemand }: DemandCardProps) {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const truncateDescription = (text: string) => {
    return text.length > 100 ? text.substring(0, 100) + '...' : text;
  };

  return (
    <div className="demand-card">
      <div className="demand-header">
        <h3>{demand.title}</h3>
        <span className={`priority priority-${demand.priority.toLowerCase().replace(' ', '-')}`}>
          {demand.priority}
        </span>
      </div>
      <p className="demand-description">{truncateDescription(demand.description)}</p>
      <div className="demand-meta">
        <span className="meta-item">
          <strong>Área:</strong> {demand.area}
        </span>
        <span className="meta-item">
          <strong>Solicitante:</strong> {demand.requester}
        </span>
        <span className="meta-item">
          <strong>Criado em:</strong> {formatDate(demand.createdAt)}
        </span>
      </div>
      <div className="demand-status">
        <span className={`status status-${demand.status.toLowerCase().replace(' ', '-')}`}>
          {demand.status}
        </span>
      </div>
      <div className="demand-actions">
        <button
          className="btn-action btn-open"
          onClick={() => onUpdateStatus(demand.id, 'Aberta')}
          disabled={demand.status === 'Aberta'}
        >
          Aberta
        </button>
        <button
          className="btn-action btn-progress"
          onClick={() => onUpdateStatus(demand.id, 'Em andamento')}
          disabled={demand.status === 'Em andamento'}
        >
          Em andamento
        </button>
        <button
          className="btn-action btn-done"
          onClick={() => onUpdateStatus(demand.id, 'Concluída')}
          disabled={demand.status === 'Concluída'}
        >
          Concluída
        </button>
        <button
          className="btn-action btn-delete"
          onClick={() => onDeleteDemand(demand.id)}
        >
          Excluir
        </button>
      </div>
    </div>
  );
}

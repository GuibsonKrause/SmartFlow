import { useEffect, useRef, useState } from 'react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatDate } from '../../utils/formatDate';
import { getPriorityTone, getStatusTone } from '../../utils/demandHelpers';
import type { Demand, Status } from '../../types/Demand';

interface DemandCardProps {
  demand: Demand;
  onStatusChange: (id: string, status: Status) => void;
  onRequestDelete: (demand: Demand) => void;
}

const statusActions: Status[] = ['Aberta', 'Em andamento', 'Concluída'];

export function DemandCard({
  demand,
  onStatusChange,
  onRequestDelete,
}: DemandCardProps) {
  const previousStatus = useRef(demand.status);
  const [highlight, setHighlight] = useState(false);

  useEffect(() => {
    if (previousStatus.current === demand.status) {
      return;
    }

    setHighlight(true);
    const timeoutId = window.setTimeout(() => setHighlight(false), 900);
    previousStatus.current = demand.status;

    return () => window.clearTimeout(timeoutId);
  }, [demand.status]);

  const isNew =
    Date.now() - new Date(demand.createdAt).getTime() < 1000 * 20;

  return (
    <article
      className={`demand-card ${highlight ? 'demand-card--highlight' : ''} ${isNew ? 'demand-card--new' : ''}`.trim()}
    >
      <div className="demand-card__header">
        <div>
          <h3>{demand.title}</h3>
          <p>{demand.description}</p>
        </div>
        <Badge tone={getPriorityTone(demand.priority)}>{demand.priority}</Badge>
      </div>

      <div className="demand-card__meta">
        <span>
          <strong>Área:</strong> {demand.area}
        </span>
        <span>
          <strong>Solicitante:</strong> {demand.requester}
        </span>
        <span>
          <strong>Criada em:</strong> {formatDate(demand.createdAt)}
        </span>
      </div>

      <div className="demand-card__footer">
        <Badge tone={getStatusTone(demand.status)}>{demand.status}</Badge>

        <div className="demand-card__actions">
          {statusActions.map((status) => (
            <Button
              key={status}
              type="button"
              variant={demand.status === status ? 'primary' : 'ghost'}
              onClick={() => onStatusChange(demand.id, status)}
              disabled={demand.status === status}
            >
              {status}
            </Button>
          ))}
          <Button
            type="button"
            variant="danger"
            onClick={() => onRequestDelete(demand)}
          >
            Excluir
          </Button>
        </div>
      </div>
    </article>
  );
}


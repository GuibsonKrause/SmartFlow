import { Button } from '../ui/Button';

interface EmptyStateProps {
  hasFilters: boolean;
  onClearFilters: () => void;
}

export function EmptyState({ hasFilters, onClearFilters }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <div className="empty-state__icon">SF</div>
      <h3>{hasFilters ? 'Nenhuma demanda encontrada' : 'Seu workspace está pronto para começar'}</h3>
      <p>
        {hasFilters
          ? 'Tente ajustar os filtros para visualizar outras demandas do time.'
          : 'Cadastre a primeira demanda para demonstrar priorização, acompanhamento e produtividade em tempo real.'}
      </p>
      {hasFilters ? (
        <Button type="button" variant="secondary" onClick={onClearFilters}>
          Limpar filtros
        </Button>
      ) : null}
    </div>
  );
}

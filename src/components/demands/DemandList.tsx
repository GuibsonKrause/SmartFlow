import { DemandCard } from './DemandCard';
import { DemandFilters } from './DemandFilters';
import { EmptyState } from './EmptyState';
import type { Demand, DemandFilters as DemandFiltersType, Status } from '../../types/Demand';

interface DemandListProps {
  demands: Demand[];
  filters: DemandFiltersType;
  hasFilters: boolean;
  onFilterChange: (patch: Partial<DemandFiltersType>) => void;
  onClearFilters: () => void;
  onStatusChange: (id: string, status: Status) => void;
  onRequestDelete: (demand: Demand) => void;
}

export function DemandList({
  demands,
  filters,
  hasFilters,
  onFilterChange,
  onClearFilters,
  onStatusChange,
  onRequestDelete,
}: DemandListProps) {
  return (
    <section id="demandas" className="demands-section">
      <div className="section-heading">
        <div>
          <p className="section-heading__eyebrow">Gestão operacional</p>
          <h2>Demandas cadastradas com filtros, atualização de status e exclusão segura</h2>
        </div>
        <span className="section-heading__count">{demands.length} item(ns)</span>
      </div>

      <DemandFilters
        filters={filters}
        onChange={onFilterChange}
        onClear={onClearFilters}
        hasFilters={hasFilters}
      />

      {demands.length === 0 ? (
        <EmptyState hasFilters={hasFilters} onClearFilters={onClearFilters} />
      ) : (
        <div className="demand-list">
          {demands.map((demand) => (
            <DemandCard
              key={demand.id}
              demand={demand}
              onStatusChange={onStatusChange}
              onRequestDelete={onRequestDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}


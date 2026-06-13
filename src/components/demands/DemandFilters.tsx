import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import {
  AREA_OPTIONS,
  PRIORITY_OPTIONS,
  STATUS_OPTIONS,
} from '../../types/Demand';
import type { DemandFilters as DemandFiltersType } from '../../types/Demand';

interface DemandFiltersProps {
  filters: DemandFiltersType;
  onChange: (patch: Partial<DemandFiltersType>) => void;
  onClear: () => void;
  hasFilters: boolean;
}

export function DemandFilters({
  filters,
  onChange,
  onClear,
  hasFilters,
}: DemandFiltersProps) {
  return (
    <div className="filter-bar">
      <Input
        label="Buscar demanda"
        placeholder="Busque por título ou descrição"
        value={filters.search}
        onChange={(event) => onChange({ search: event.target.value })}
      />

      <Select
        label="Status"
        value={filters.status}
        onChange={(event) =>
          onChange({ status: event.target.value as DemandFiltersType['status'] })
        }
        options={[
          { label: 'Todas', value: 'Todas' },
          ...STATUS_OPTIONS.map((status) => ({ label: status, value: status })),
        ]}
      />

      <Select
        label="Prioridade"
        value={filters.priority}
        onChange={(event) =>
          onChange({ priority: event.target.value as DemandFiltersType['priority'] })
        }
        options={[
          { label: 'Todas', value: 'Todas' },
          ...PRIORITY_OPTIONS.map((priority) => ({ label: priority, value: priority })),
        ]}
      />

      <Select
        label="Área"
        value={filters.area}
        onChange={(event) =>
          onChange({ area: event.target.value as DemandFiltersType['area'] })
        }
        options={[
          { label: 'Todas', value: 'Todas' },
          ...AREA_OPTIONS.map((area) => ({ label: area, value: area })),
        ]}
      />

      <div className="filter-bar__actions">
        <Button type="button" variant="ghost" onClick={onClear} disabled={!hasFilters}>
          Limpar filtros
        </Button>
      </div>
    </div>
  );
}


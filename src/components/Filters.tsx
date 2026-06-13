import { Status, Priority, Area } from '../types/Demand';
import '../styles/Filters.css';

interface FiltersProps {
  searchText: string;
  onSearchTextChange: (text: string) => void;
  statusFilter: Status | 'Todos';
  onStatusFilterChange: (status: Status | 'Todos') => void;
  priorityFilter: Priority | 'Todos';
  onPriorityFilterChange: (priority: Priority | 'Todos') => void;
  areaFilter: Area | 'Todas';
  onAreaFilterChange: (area: Area | 'Todas') => void;
}

export function Filters({
  searchText,
  onSearchTextChange,
  statusFilter,
  onStatusFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  areaFilter,
  onAreaFilterChange
}: FiltersProps) {
  const statuses: (Status | 'Todos')[] = ['Todos', 'Aberta', 'Em andamento', 'Concluída'];
  const priorities: (Priority | 'Todos')[] = ['Todos', 'Baixa', 'Média', 'Alta', 'Crítica'];
  const areas: (Area | 'Todas')[] = [
    'Todas',
    'Atendimento',
    'Vendas',
    'Financeiro',
    'Tecnologia',
    'Logística',
    'Educação',
    'Segurança da Informação'
  ];

  return (
    <div className="filters">
      <div className="filter-group">
        <input
          type="text"
          placeholder="Buscar por título ou descrição..."
          value={searchText}
          onChange={(e) => onSearchTextChange(e.target.value)}
          className="search-input"
        />
      </div>
      <div className="filter-group">
        <select value={statusFilter} onChange={(e) => onStatusFilterChange(e.target.value as Status | 'Todos')}>
          {statuses.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="filter-group">
        <select value={priorityFilter} onChange={(e) => onPriorityFilterChange(e.target.value as Priority | 'Todos')}>
          {priorities.map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>
      <div className="filter-group">
        <select value={areaFilter} onChange={(e) => onAreaFilterChange(e.target.value as Area | 'Todas')}>
          {areas.map(a => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

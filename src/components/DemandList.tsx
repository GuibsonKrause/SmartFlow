import { useState } from 'react';
import { Demand, Status, Priority, Area } from '../types/Demand';
import { Filters } from './Filters';
import { DemandCard } from './DemandCard';
import '../styles/DemandList.css';

interface DemandListProps {
  demands: Demand[];
  onUpdateStatus: (id: string, status: Status) => void;
  onDeleteDemand: (id: string) => void;
}

export function DemandList({ demands, onUpdateStatus, onDeleteDemand }: DemandListProps) {
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<Status | 'Todos'>('Todos');
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'Todos'>('Todos');
  const [areaFilter, setAreaFilter] = useState<Area | 'Todas'>('Todas');

  const filteredDemands = demands.filter(demand => {
    const matchesSearch = searchText === '' ||
      demand.title.toLowerCase().includes(searchText.toLowerCase()) ||
      demand.description.toLowerCase().includes(searchText.toLowerCase());
    const matchesStatus = statusFilter === 'Todos' || demand.status === statusFilter;
    const matchesPriority = priorityFilter === 'Todos' || demand.priority === priorityFilter;
    const matchesArea = areaFilter === 'Todas' || demand.area === areaFilter;
    return matchesSearch && matchesStatus && matchesPriority && matchesArea;
  }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <section className="list-section">
      <div className="list-header">
        <h2>Lista de Demandas</h2>
        <span className="count">{filteredDemands.length} demanda(s)</span>
      </div>
      <Filters
        searchText={searchText}
        onSearchTextChange={setSearchText}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        priorityFilter={priorityFilter}
        onPriorityFilterChange={setPriorityFilter}
        areaFilter={areaFilter}
        onAreaFilterChange={setAreaFilter}
      />
      <div className="demands-grid">
        {filteredDemands.length === 0 ? (
          <div className="empty-state">
            <p>Nenhuma demanda encontrada.</p>
          </div>
        ) : (
          filteredDemands.map(demand => (
            <DemandCard
              key={demand.id}
              demand={demand}
              onUpdateStatus={onUpdateStatus}
              onDeleteDemand={onDeleteDemand}
            />
          ))
        )}
      </div>
    </section>
  );
}

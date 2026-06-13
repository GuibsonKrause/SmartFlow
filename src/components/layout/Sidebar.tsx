interface SidebarProps {
  totalDemands: number;
  openDemands: number;
  completionRate: number;
}

export function Sidebar({ totalDemands, openDemands, completionRate }: SidebarProps) {
  return (
    <aside className="app-sidebar">
      <div className="app-sidebar__brand">
        <div className="app-sidebar__logo">SF</div>
        <div>
          <strong>SmartFlow ADS</strong>
          <span>MVP para hackathon</span>
        </div>
      </div>

      <nav className="app-sidebar__nav" aria-label="Seções da página">
        <a href="#dashboard">Dashboard</a>
        <a href="#nova-demanda">Nova demanda</a>
        <a href="#demandas">Demandas</a>
      </nav>

      <div className="app-sidebar__panel">
        <p>Visão rápida</p>
        <strong>{totalDemands}</strong>
        <span>Total de registros no workspace.</span>
      </div>

      <div className="app-sidebar__panel">
        <p>Demandas abertas</p>
        <strong>{openDemands}</strong>
        <span>Itens exigindo acompanhamento da equipe.</span>
      </div>

      <div className="app-sidebar__panel">
        <p>Eficiência atual</p>
        <strong>{completionRate}%</strong>
        <span>Demandas concluídas sobre o total cadastrado.</span>
      </div>
    </aside>
  );
}

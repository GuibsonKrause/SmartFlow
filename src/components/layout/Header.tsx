interface HeaderProps {
  totalDemands: number;
  criticalDemands: number;
}

export function Header({ totalDemands, criticalDemands }: HeaderProps) {
  return (
    <header className="app-header">
      <div>
        <p className="app-header__eyebrow">SmartFlow ADS</p>
        <h1>Gestão inteligente de demandas para operações modernas</h1>
        <p className="app-header__description">
          Organize solicitações, priorize atendimentos e gere insights rápidos com IA
          simulada baseada em regras.
        </p>
      </div>
      <div className="app-header__highlight">
        <span>{totalDemands} demandas mapeadas</span>
        <strong>{criticalDemands} críticas em monitoramento</strong>
      </div>
    </header>
  );
}

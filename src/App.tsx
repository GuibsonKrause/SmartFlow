import { useState, useEffect } from 'react';
import { Demand, Status } from './types/Demand';
import { loadDemands, saveDemands } from './utils/storage';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { DemandForm } from './components/DemandForm';
import { DemandList } from './components/DemandList';
import './styles/App.css';

function App() {
  const [demands, setDemands] = useState<Demand[]>([]);

  useEffect(() => {
    setDemands(loadDemands());
  }, []);

  useEffect(() => {
    if (demands.length > 0) {
      saveDemands(demands);
    }
  }, [demands]);

  const handleAddDemand = (newDemand: Demand) => {
    setDemands(prev => [...prev, newDemand]);
  };

  const handleUpdateStatus = (id: string, status: Status) => {
    setDemands(prev => prev.map(d =>
      d.id === id ? { ...d, status } : d
    ));
  };

  const handleDeleteDemand = (id: string) => {
    setDemands(prev => prev.filter(d => d.id !== id));
  };

  return (
    <div className="app">
      <Header />
      <main className="main">
        <div className="container">
          <Dashboard demands={demands} />
          <DemandForm onAddDemand={handleAddDemand} />
          <DemandList
            demands={demands}
            onUpdateStatus={handleUpdateStatus}
            onDeleteDemand={handleDeleteDemand}
          />
        </div>
      </main>
    </div>
  );
}

export default App;

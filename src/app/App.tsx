import { useMemo, useState } from 'react';
import { Header } from '../components/layout/Header';
import { Sidebar } from '../components/layout/Sidebar';
import { PageContainer } from '../components/layout/PageContainer';
import { Dashboard } from '../components/dashboard/Dashboard';
import { DemandForm } from '../components/demands/DemandForm';
import { DemandList } from '../components/demands/DemandList';
import { Modal } from '../components/ui/Modal';
import { Toast } from '../components/ui/Toast';
import { useDemands } from '../hooks/useDemands';
import type { Demand, DemandFormValues, Status } from '../types/Demand';

interface ToastState {
  open: boolean;
  title: string;
  message: string;
  tone: 'success' | 'danger' | 'info';
}

const initialToast: ToastState = {
  open: false,
  title: '',
  message: '',
  tone: 'info',
};

function App() {
  const {
    filteredDemands,
    filters,
    metrics,
    hasFilters,
    addDemand,
    updateDemandStatus,
    deleteDemand,
    updateFilters,
    clearFilters,
  } = useDemands();
  const [toast, setToast] = useState<ToastState>(initialToast);
  const [demandToDelete, setDemandToDelete] = useState<Demand | null>(null);

  const sidebar = useMemo(
    () => (
      <Sidebar
        totalDemands={metrics.total}
        openDemands={metrics.open}
        completionRate={metrics.completionRate}
      />
    ),
    [metrics.completionRate, metrics.open, metrics.total],
  );

  function showToast(nextToast: Omit<ToastState, 'open'>) {
    setToast({ ...nextToast, open: true });
  }

  function handleAddDemand(values: DemandFormValues) {
    addDemand(values);
    showToast({
      title: 'Demanda cadastrada',
      message: 'A solicitação foi registrada com sucesso no fluxo operacional.',
      tone: 'success',
    });
  }

  function handleStatusChange(id: string, status: Status) {
    updateDemandStatus(id, status);
    showToast({
      title: 'Status atualizado',
      message: `A demanda foi marcada como "${status}".`,
      tone: 'info',
    });
  }

  function handleConfirmDelete() {
    if (!demandToDelete) {
      return;
    }

    deleteDemand(demandToDelete.id);
    setDemandToDelete(null);
    showToast({
      title: 'Demanda removida',
      message: 'O item foi excluído do painel com segurança.',
      tone: 'danger',
    });
  }

  return (
    <>
      <PageContainer sidebar={sidebar}>
        <Header totalDemands={metrics.total} criticalDemands={metrics.critical} />
        <Dashboard metrics={metrics} />
        <DemandForm onSubmit={handleAddDemand} />
        <DemandList
          demands={filteredDemands}
          filters={filters}
          hasFilters={hasFilters}
          onFilterChange={updateFilters}
          onClearFilters={clearFilters}
          onStatusChange={handleStatusChange}
          onRequestDelete={setDemandToDelete}
        />
      </PageContainer>

      <Modal
        open={Boolean(demandToDelete)}
        title="Excluir demanda"
        description={`Tem certeza que deseja excluir "${demandToDelete?.title ?? 'esta demanda'}"? Essa ação remove o item da sua lista local.`}
        confirmLabel="Excluir demanda"
        cancelLabel="Cancelar"
        tone="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDemandToDelete(null)}
      />

      <Toast
        open={toast.open}
        title={toast.title}
        message={toast.message}
        tone={toast.tone}
        onClose={() => setToast(initialToast)}
      />
    </>
  );
}

export default App;


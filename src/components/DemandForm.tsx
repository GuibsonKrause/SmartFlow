import { useState } from 'react';
import { Demand, Area, Status, Priority } from '../types/Demand';
import { suggestPriority } from '../utils/suggestPriority';
import '../styles/DemandForm.css';

interface DemandFormProps {
  onAddDemand: (demand: Demand) => void;
}

export function DemandForm({ onAddDemand }: DemandFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [area, setArea] = useState<Area>('Atendimento');
  const [requester, setRequester] = useState('');
  const [status, setStatus] = useState<Status>('Aberta');
  const [priority, setPriority] = useState<Priority>('Baixa');

  const areas: Area[] = [
    'Atendimento',
    'Vendas',
    'Financeiro',
    'Tecnologia',
    'Logística',
    'Educação',
    'Segurança da Informação'
  ];

  const priorities: Priority[] = ['Baixa', 'Média', 'Alta', 'Crítica'];
  const statuses: Status[] = ['Aberta', 'Em andamento', 'Concluída'];

  const handleSuggestPriority = () => {
    const suggested = suggestPriority(title, description);
    setPriority(suggested);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newDemand: Demand = {
      id: Date.now().toString(),
      title,
      description,
      area,
      requester,
      status,
      priority,
      createdAt: new Date()
    };
    onAddDemand(newDemand);
    setTitle('');
    setDescription('');
    setArea('Atendimento');
    setRequester('');
    setStatus('Aberta');
    setPriority('Baixa');
  };

  return (
    <section className="form-section">
      <h2>Cadastrar Nova Demanda</h2>
      <form className="demand-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Título da demanda</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Nome do solicitante</label>
            <input
              type="text"
              value={requester}
              onChange={(e) => setRequester(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Descrição</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Área</label>
            <select value={area} onChange={(e) => setArea(e.target.value as Area)}>
              {areas.map(a => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value as Status)}>
              {statuses.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Prioridade</label>
            <select value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
              {priorities.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn-suggest" onClick={handleSuggestPriority}>
            Sugerir prioridade com IA
          </button>
          <button type="submit" className="btn-primary">
            Cadastrar Demanda
          </button>
        </div>
      </form>
    </section>
  );
}

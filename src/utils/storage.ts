import { Demand } from '../types/Demand';

const STORAGE_KEY = 'smartflow_ads_demands';

export const initialDemands: Demand[] = [
  {
    id: '1',
    title: 'Cliente sem acesso ao portal',
    description: 'Cliente X não consegue acessar o portal de atendimento e está sem acesso há 2 horas.',
    area: 'Atendimento',
    requester: 'Maria Silva',
    status: 'Aberta',
    priority: 'Crítica',
    createdAt: new Date(Date.now() - 3600000 * 2)
  },
  {
    id: '2',
    title: 'Automatizar relatório financeiro mensal',
    description: 'Criar automação para gerar relatório financeiro mensal automaticamente.',
    area: 'Financeiro',
    requester: 'João Pereira',
    status: 'Em andamento',
    priority: 'Média',
    createdAt: new Date(Date.now() - 3600000 * 24)
  },
  {
    id: '3',
    title: 'Melhoria no processo de atendimento',
    description: 'Sugestões para otimizar o fluxo de atendimento ao cliente.',
    area: 'Atendimento',
    requester: 'Ana Costa',
    status: 'Aberta',
    priority: 'Média',
    createdAt: new Date(Date.now() - 3600000 * 48)
  },
  {
    id: '4',
    title: 'Falha na integração com sistema de vendas',
    description: 'Sistema de vendas está apresentando falha na integração com o nosso ERP.',
    area: 'Tecnologia',
    requester: 'Carlos Souza',
    status: 'Aberta',
    priority: 'Alta',
    createdAt: new Date(Date.now() - 3600000 * 12)
  },
  {
    id: '5',
    title: 'Treinamento interno sobre segurança da informação',
    description: 'Realizar treinamento para todos os colaboradores sobre boas práticas de segurança da informação.',
    area: 'Segurança da Informação',
    requester: 'Patricia Lima',
    status: 'Concluída',
    priority: 'Baixa',
    createdAt: new Date(Date.now() - 3600000 * 72)
  }
];

export function loadDemands(): Demand[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored).map((demand: any) => ({
      ...demand,
      createdAt: new Date(demand.createdAt)
    }));
  }
  return initialDemands;
}

export function saveDemands(demands: Demand[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(demands));
}

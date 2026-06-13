import type { Demand } from '../types/Demand';

const now = Date.now();
const hour = 1000 * 60 * 60;

export const initialDemands: Demand[] = [
  {
    id: 'seed-1',
    title: 'Cliente sem acesso ao portal',
    description:
      'Cliente relata indisponibilidade no portal de atendimento e a equipe comercial está impedida de seguir com o suporte.',
    area: 'Atendimento',
    requester: 'Maria Silva',
    status: 'Aberta',
    priority: 'Crítica',
    createdAt: new Date(now - hour * 2).toISOString(),
  },
  {
    id: 'seed-2',
    title: 'Automatizar relatório financeiro mensal',
    description:
      'Equipe financeira precisa reduzir o trabalho manual no fechamento e consolidar relatórios com mais rapidez.',
    area: 'Financeiro',
    requester: 'João Pereira',
    status: 'Em andamento',
    priority: 'Média',
    createdAt: new Date(now - hour * 12).toISOString(),
  },
  {
    id: 'seed-3',
    title: 'Melhoria no processo de atendimento',
    description:
      'Solicitação para revisar etapas do atendimento e diminuir tempo de resposta ao cliente.',
    area: 'Atendimento',
    requester: 'Ana Costa',
    status: 'Aberta',
    priority: 'Média',
    createdAt: new Date(now - hour * 30).toISOString(),
  },
  {
    id: 'seed-4',
    title: 'Falha na integração com sistema de vendas',
    description:
      'A sincronização entre CRM e ERP apresenta falha e impacta o fluxo de pedidos da operação comercial.',
    area: 'Tecnologia',
    requester: 'Carlos Souza',
    status: 'Aberta',
    priority: 'Alta',
    createdAt: new Date(now - hour * 6).toISOString(),
  },
  {
    id: 'seed-5',
    title: 'Treinamento interno sobre segurança da informação',
    description:
      'Equipe precisa alinhar boas práticas de segurança e resposta a incidentes para reduzir riscos operacionais.',
    area: 'Segurança da Informação',
    requester: 'Patricia Lima',
    status: 'Concluída',
    priority: 'Baixa',
    createdAt: new Date(now - hour * 48).toISOString(),
  },
];


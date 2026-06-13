# SmartFlow ADS

O **SmartFlow ADS** e uma aplicacao web de gestao de demandas empresariais com foco em produtividade, triagem operacional e apoio a decisao por meio de **IA simulada baseada em regras**. O projeto foi evoluido para um MVP com visual SaaS, melhor experiencia de uso, arquitetura mais organizada e demonstracao clara para hackathon.

## Visao geral

Empresas pequenas, equipes internas e operacoes em crescimento costumam receber solicitacoes por varios canais sem um fluxo claro de organizacao, priorizacao e acompanhamento. Isso gera atrasos, retrabalho, baixa visibilidade e dificuldade para decidir o que deve ser tratado primeiro.

O SmartFlow ADS resolve esse problema ao oferecer um painel unico onde e possivel:

- registrar demandas rapidamente;
- classificar por area, status e prioridade;
- filtrar e buscar solicitacoes com facilidade;
- acompanhar indicadores operacionais;
- receber sugestoes automaticas de prioridade com IA simulada;
- apoiar produtividade e tomada de decisao sem depender de backend real.

## Problema de mercado resolvido

Muitas empresas ainda controlam demandas em planilhas, grupos de mensagem ou processos informais. Isso dificulta:

- identificar itens criticos;
- distribuir trabalho entre areas;
- medir o andamento das atividades;
- responder mais rapido ao cliente interno ou externo;
- transformar dados operacionais em insights acionaveis.

O SmartFlow ADS cria uma camada inicial de organizacao e automacao que pode ser demonstrada rapidamente e evoluida para cenarios reais.

## Publico-alvo

- pequenas empresas que precisam organizar solicitacoes internas;
- equipes operacionais que recebem chamados e tarefas recorrentes;
- areas de atendimento, tecnologia, financeiro, vendas e seguranca;
- times que precisam de um MVP simples para provar valor antes de investir em uma plataforma maior.

## Diferencial da solucao

- interface moderna com cara de produto SaaS;
- experiencia pensada para demonstracao rapida de 3 a 5 minutos;
- IA simulada explicavel, com prioridade, risco, justificativa e recomendacao;
- arquitetura organizada com hooks, utilitarios e componentes reutilizaveis;
- persistencia local com `localStorage`, sem necessidade de backend para a demo.

## Tecnologias utilizadas

- `React 18`
- `TypeScript`
- `Vite`
- `CSS puro`
- `localStorage`

## Arquitetura do projeto

```text
src/
  app/
    App.tsx
  components/
    dashboard/
      Dashboard.tsx
      MetricCard.tsx
    demands/
      DemandCard.tsx
      DemandFilters.tsx
      DemandForm.tsx
      DemandList.tsx
      EmptyState.tsx
    layout/
      Header.tsx
      PageContainer.tsx
      Sidebar.tsx
    ui/
      Badge.tsx
      Button.tsx
      Input.tsx
      Modal.tsx
      Select.tsx
      Toast.tsx
  data/
    initialDemands.ts
  hooks/
    useDemands.ts
    useLocalStorage.ts
  styles/
    global.css
    variables.css
  types/
    demand.ts
  utils/
    demandHelpers.ts
    formatDate.ts
    suggestPriority.ts
  main.tsx
```

## Funcionalidades principais

- dashboard com metricas e insights locais;
- cards de indicadores por status, prioridade e conclusao;
- secao de demandas criticas recentes;
- cadastro de demanda com validacao visual;
- sugestao de prioridade com IA simulada;
- exibicao de justificativa, risco, palavras-chave e recomendacao;
- listagem em cards com badges de status e prioridade;
- atualizacao de status com feedback visual;
- filtros por status, prioridade, area e busca textual;
- botao para limpar filtros;
- confirmacao antes de excluir;
- estado vazio amigavel quando nao ha resultados;
- mensagens toast para acoes importantes;
- persistencia dos dados no `localStorage`;
- carregamento de demandas iniciais de exemplo.

## Como a IA simulada funciona

A IA deste projeto **nao usa API externa nem modelo real**. Trata-se de uma IA simulada, explicavel e baseada em regras, implementada em `src/utils/suggestPriority.ts`.

Ela analisa o titulo e a descricao da demanda, identifica palavras-chave de urgencia, falha ou melhoria e retorna um objeto com:

- prioridade sugerida;
- nivel de risco;
- justificativa curta;
- palavras-chave encontradas;
- recomendacao de acao.

Exemplo de retorno:

```ts
{
  priority: 'Crítica',
  riskLevel: 'Alto',
  reason: 'Foram identificados termos ligados a indisponibilidade, risco operacional ou segurança.',
  keywords: ['sem acesso', 'segurança'],
  recommendation: 'Priorizar atendimento imediato, validar impacto e acionar a equipe responsável.'
}
```

## Como esta solucao se conecta ao mercado atual

O SmartFlow ADS se conecta ao mercado atual porque ajuda empresas e equipes a:

- organizar demandas em um unico fluxo;
- priorizar atendimentos com mais criterio;
- melhorar produtividade operacional;
- automatizar a analise inicial de solicitacoes;
- reduzir tempo gasto com triagem manual;
- apoiar a tomada de decisao com indicadores simples e objetivos.

Mesmo como MVP, a proposta demonstra um cenario real de negocio com foco em eficiencia, automacao e uso pratico de IA aplicada a processos.

## Como rodar o projeto

1. Instale as dependencias:

```bash
npm install
```

2. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

3. Para gerar a versao de producao:

```bash
npm run build
```

4. Abra a URL exibida no terminal, geralmente `http://localhost:5173`.

## Fluxo sugerido de demonstracao

- mostrar o dashboard e os insights automaticos;
- cadastrar uma nova demanda com texto de urgencia;
- usar o botao de IA simulada para sugerir prioridade;
- exibir a justificativa e a recomendacao geradas;
- salvar a demanda;
- filtrar por prioridade ou area;
- alterar o status da demanda;
- excluir um item com confirmacao visual.

## Pitch curto para apresentacao

> O SmartFlow ADS e uma plataforma web de gestao de demandas empresariais voltada para pequenas equipes e operacoes internas. A solucao organiza solicitacoes, centraliza indicadores e usa IA simulada baseada em regras para apoiar a triagem inicial e a tomada de decisao. Com isso, empresas ganham produtividade, visibilidade e rapidez sem precisar de uma infraestrutura complexa.

## Possiveis evolucoes futuras

- autenticacao e perfis por usuario;
- historico de alteracoes nas demandas;
- anexos e comentarios por tarefa;
- dashboard com graficos e comparativos por periodo;
- integracao com backend real;
- notificacoes por email ou chat corporativo;
- integracao com CRM, ERP ou service desk;
- uso de IA generativa real para classificacao e resumo.

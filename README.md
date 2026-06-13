# SmartFlow ADS

Solução simples de gestão de demandas empresariais com apoio de IA simulada, voltada para automação de processos, produtividade, atendimento ao cliente e gestão interna.

## Objetivo da solução

Criar um sistema web funcional onde o usuário pode cadastrar demandas, classificar por área, prioridade e status, visualizar indicadores e receber uma sugestão automática de prioridade com base no texto da solicitação.

## Problema de mercado que resolve

Empresas pequenas e equipes internas frequentemente recebem múltiplas demandas, tarefas e chamados sem um sistema organizado para acompanhá-las. O SmartFlow ADS resolve esse problema oferecendo uma interface simples e intuitiva para gerenciar essas demandas, com suporte de IA simulada para priorização automática.

## Tecnologias utilizadas

- **React 18** - Biblioteca para construção de interfaces de usuário
- **TypeScript** - Superset de JavaScript para tipagem estática
- **Vite** - Ferramenta de build e desenvolvimento rápido
- **CSS Puro** - Estilização moderna e responsiva
- **LocalStorage** - Persistência de dados no navegador

## Como rodar o projeto

1. Instale as dependências:
```bash
npm install
```

2. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

3. Acesse o aplicativo no navegador no endereço exibido no terminal (geralmente `http://localhost:5173`)

## Funcionalidades implementadas

1. **Dashboard inicial** - Visualização de indicadores (total de demandas, abertas, em andamento, concluídas, alta prioridade) e demandas recentes
2. **Cadastro de demanda** - Formulário para criar novas demandas com título, descrição, área, solicitante, status e prioridade
3. **Sugestão de prioridade com IA** - Função que analisa o texto e sugere automaticamente a prioridade (Crítica, Alta, Média ou Baixa)
4. **Lista de demandas** - Visualização de todas as demandas em cards organizados
5. **Filtros** - Filtragem por status, prioridade, área e busca por texto
6. **Atualização de status** - Botões para marcar demanda como Aberta, Em andamento ou Concluída
7. **Exclusão de demanda** - Opção para remover demandas
8. **Dados iniciais** - Demandas de exemplo carregadas automaticamente na primeira vez
9. **Persistência** - Dados salvos no LocalStorage do navegador

## Como a IA simulada é usada na sugestão de prioridade

A função `suggestPriority` (localizada em `src/utils/suggestPriority.ts`) analisa o texto do título e da descrição da demanda e sugere uma prioridade com base em palavras-chave:

- **Crítica**: Palavras como "urgente", "parado", "não funciona", "erro crítico", "sem acesso", "vazamento", "segurança"
- **Alta**: Palavras como "problema", "falha", "atraso", "cliente reclamou"
- **Média**: Palavras como "melhoria", "ajuste", "otimização"
- **Baixa**: Caso contrário

## Possíveis melhorias futuras

- Integração com backend real (Node.js, Python, etc.)
- Autenticação de usuários
- Notificações por e-mail/SMS
- Relatórios mais detalhados e gráficos
- Anexo de arquivos às demandas
- Histórico de alterações nas demandas
- Integração com outras ferramentas (Slack, Trello, etc.)

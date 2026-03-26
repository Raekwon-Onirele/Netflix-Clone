# NetflixClone — Documentação Scrum

## Visão do Produto

**Nome:** NetflixClone  
**Objetivo:** Desenvolver uma plataforma web de streaming de vídeo inspirada na Netflix, com autenticação de usuários, catálogo de filmes/séries, busca, e gerenciamento de lista pessoal.  
**Stack:** React.js · Bootstrap 5 · Node.js/Express · MySQL · JWT

---

## Papéis

| Papel | Responsabilidade |
|-------|-----------------|
| Product Owner | Define prioridades do backlog e valida entregas |
| Scrum Master | Remove impedimentos, facilita cerimônias |
| Dev Team | Desenvolve, testa e entrega incrementos |

---

## Definition of Done (DoD)

- Código revisado e sem erros de console
- Responsivo (mobile, tablet, desktop)
- Componentes com CSS modular
- Rotas protegidas funcionando
- Integração com API validada
- Commit com mensagem descritiva no padrão Conventional Commits

---

## Product Backlog

### Épico 1 — Autenticação e Usuário

| ID | User Story | Prioridade | Estimativa (SP) |
|----|-----------|------------|-----------------|
| US01 | Como usuário, quero me cadastrar com nome, e-mail e senha | Alta | 3 |
| US02 | Como usuário, quero fazer login e receber um token JWT | Alta | 3 |
| US03 | Como usuário, quero que minha sessão persista ao recarregar a página | Alta | 2 |
| US04 | Como usuário, quero fazer logout e ser redirecionado para a home | Média | 1 |
| US05 | Como usuário, quero ver meu nome no menu após login | Baixa | 1 |

### Épico 2 — Catálogo de Conteúdo

| ID | User Story | Prioridade | Estimativa (SP) |
|----|-----------|------------|-----------------|
| US06 | Como usuário, quero ver um banner hero com um filme em destaque | Alta | 3 |
| US07 | Como usuário, quero ver fileiras horizontais organizadas por gênero | Alta | 5 |
| US08 | Como usuário, quero ver cards de filmes com thumbnail e título | Alta | 3 |
| US09 | Como usuário, quero que o card expanda ao passar o mouse com mais info | Média | 5 |
| US10 | Como usuário, quero ver detalhes completos de um filme em página dedicada | Alta | 3 |

### Épico 3 — Busca e Filtros

| ID | User Story | Prioridade | Estimativa (SP) |
|----|-----------|------------|-----------------|
| US11 | Como usuário, quero buscar filmes pelo título na barra de pesquisa | Alta | 3 |
| US12 | Como usuário, quero filtrar o catálogo por tipo (filmes/séries) | Média | 2 |
| US13 | Como usuário, quero filtrar por gênero | Média | 3 |

### Épico 4 — Minha Lista

| ID | User Story | Prioridade | Estimativa (SP) |
|----|-----------|------------|-----------------|
| US14 | Como usuário, quero adicionar filmes à minha lista pessoal | Alta | 3 |
| US15 | Como usuário, quero remover filmes da minha lista | Alta | 2 |
| US16 | Como usuário, quero ver minha lista em uma página dedicada | Alta | 2 |

### Épico 5 — Infraestrutura e UX

| ID | User Story | Prioridade | Estimativa (SP) |
|----|-----------|------------|-----------------|
| US17 | Como dev, quero um banco MySQL com schema versionado | Alta | 3 |
| US18 | Como dev, quero uma API REST com autenticação JWT | Alta | 5 |
| US19 | Como usuário, quero feedback visual (toast) em todas as ações | Média | 2 |
| US20 | Como usuário, quero skeleton loaders enquanto o conteúdo carrega | Baixa | 2 |

---

## Sprint Planning

### Sprint 1 — Fundação (2 semanas) | Total: 20 SP

**Meta:** Ter autenticação funcionando e estrutura do projeto configurada.

| US | Tarefa | Dev | SP |
|----|--------|-----|----|
| US17 | Criar schema MySQL e seeds | Back | 3 |
| US18 | Configurar Express + JWT + rotas auth | Back | 5 |
| US01 | Página de cadastro (React + validação) | Front | 3 |
| US02 | Página de login + integração API | Front | 3 |
| US03 | Persistir sessão com localStorage + AuthContext | Front | 2 |
| US04 | Logout com redirect | Front | 1 |
| — | Setup React Router + estrutura de pastas | Infra | 2 |
| — | Configurar Axios + interceptors | Infra | 1 |

**Cerimônias Sprint 1:**
- Sprint Planning: segunda-feira, 2h
- Daily Standup: diário, 15min
- Sprint Review: sexta da 2ª semana, 1h
- Retrospectiva: sexta da 2ª semana, 45min

---

### Sprint 2 — Catálogo (2 semanas) | Total: 22 SP

**Meta:** Usuário autenticado consegue navegar pelo catálogo com hero e fileiras.

| US | Tarefa | Dev | SP |
|----|--------|-----|----|
| US06 | Endpoint GET /movies/featured + componente Hero | Full | 3 |
| US07 | Endpoint GET /movies?genre= + componente MovieRow | Full | 5 |
| US08 | Componente MovieCard com thumbnail | Front | 3 |
| US09 | Efeito hover com expand e overlay no MovieCard | Front | 5 |
| US10 | Página MovieDetail + endpoint GET /movies/:id | Full | 3 |
| US19 | Integrar react-toastify em todas as ações | Front | 2 |
| US20 | Skeleton loaders nas fileiras e hero | Front | 2 |
| — | Navbar com scroll transparente → sólido | Front | 1 |

---

### Sprint 3 — Busca e Minha Lista (2 semanas) | Total: 15 SP

**Meta:** Usuário pode buscar conteúdo e gerenciar sua lista pessoal.

| US | Tarefa | Dev | SP |
|----|--------|-----|----|
| US11 | Busca na Navbar + endpoint GET /movies?search= | Full | 3 |
| US12 | Filtro por tipo na URL (?type=series) | Full | 2 |
| US13 | Filtro por gênero (?genre=acao) | Full | 3 |
| US14 | Endpoint POST /watchlist/:id + botão no card | Full | 3 |
| US15 | Endpoint DELETE /watchlist/:id | Back | 2 |
| US16 | Página MyList com grid responsivo | Front | 2 |

---

### Sprint 4 — Polimento e Deploy (1 semana) | Total: 8 SP

**Meta:** Projeto estável, documentado e pronto para portfólio.

| Tarefa | SP |
|--------|----|
| Testes manuais de fluxo completo (registro → browse → lista) | 2 |
| Responsividade mobile (breakpoints Bootstrap) | 2 |
| README detalhado com instruções de setup | 2 |
| Ajustes de performance e CSS final | 2 |

---

## Burndown estimado

```
Sprint 1: 20 SP → entrega 18 SP (meta: auth + estrutura) ✓
Sprint 2: 22 SP → entrega 20 SP (meta: catálogo visual) ✓
Sprint 3: 15 SP → entrega 15 SP (meta: busca + lista) ✓
Sprint 4:  8 SP → entrega  8 SP (meta: deploy + polimento) ✓
Total:    65 SP em 7 semanas
```

---

## Convenções do Projeto

### Commits (Conventional Commits)
```
feat: adiciona componente MovieCard com hover
fix: corrige erro de escopo em AuthContext
style: ajusta responsividade do Navbar mobile
refactor: extrai lógica de watchlist para hook
docs: atualiza README com instruções de deploy
```

### Branches
```
main          → produção estável
develop       → integração contínua
feature/US-XX → nova funcionalidade
fix/US-XX     → correção de bug
```

---

## Como Rodar o Projeto

### Pré-requisitos
- Node.js 18+
- MySQL 8+

### Backend
```bash
cd backend
cp .env.example .env
# Preencher .env com suas credenciais MySQL
npm install
node server.js
```

### Banco de dados
```bash
mysql -u root -p < ../database/schema.sql
```

### Frontend
```bash
cd ..
npm install
npm start
```

O app estará em `http://localhost:3000` e a API em `http://localhost:5000`.

# 🎬 NetflixClone

Clone da Netflix desenvolvido como projeto de portfólio, demonstrando habilidades em desenvolvimento full-stack com React.js, Node.js e MySQL.

![NetflixClone](https://img.shields.io/badge/React-18-61DAFB?logo=react) ![Node](https://img.shields.io/badge/Node.js-18-339933?logo=node.js) ![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql) ![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap)

---

## ✨ Funcionalidades

- **Autenticação completa** — cadastro, login e logout com JWT
- **Hero dinâmico** — banner com filme em destaque
- **Catálogo por gênero** — fileiras horizontais com scroll
- **Hover expand** — card expande ao passar o mouse (efeito Netflix)
- **Busca em tempo real** — filtra filmes por título
- **Filtros** — por tipo (filme/série) e gênero
- **Minha Lista** — adicionar e remover filmes
- **Skeleton Loaders** — feedback visual durante carregamento
- **Responsivo** — funciona em mobile, tablet e desktop

---

## 🛠 Stack

| Camada | Tecnologia |
|--------|-----------|
| Frontend | React 18, React Router 6, Bootstrap 5 |
| Estilo | CSS Modules, Bootstrap, animações CSS |
| HTTP | Axios com interceptors JWT |
| Backend | Node.js, Express 4 |
| Banco | MySQL 8 com mysql2 |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Validação | express-validator |

---

## 🚀 Como Rodar

### Pré-requisitos
- Node.js 18+
- MySQL 8+

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/netflixclone.git
cd netflixclone
```

### 2. Configure o banco de dados
```bash
mysql -u root -p < database/schema.sql
```

### 3. Configure o backend
```bash
cd backend
cp .env.example .env
# Edite o .env com suas credenciais MySQL
npm install
npm run dev
```

### 4. Inicie o frontend
```bash
cd ..
npm install
npm start
```

Acesse: **http://localhost:3000**  
API: **http://localhost:5000**

---

## 📁 Estrutura do Projeto

```
netflixclone/
├── src/
│   ├── components/
│   │   ├── Navbar/         # Navbar responsiva com busca
│   │   ├── Hero/           # Banner hero com filme em destaque
│   │   ├── MovieCard/      # Card com efeito hover expand
│   │   ├── MovieRow/       # Fileira horizontal com scroll
│   │   └── Footer/         # Rodapé
│   ├── pages/
│   │   ├── Home.jsx        # Landing page (unauthenticated)
│   │   ├── Login.jsx       # Tela de login
│   │   ├── Register.jsx    # Tela de cadastro
│   │   ├── Browse.jsx      # Catálogo principal
│   │   ├── MyList.jsx      # Minha lista
│   │   └── MovieDetail.jsx # Detalhes do filme
│   ├── context/
│   │   └── AuthContext.jsx # Estado global de autenticação
│   ├── hooks/
│   │   └── useMovies.js    # Custom hooks para filmes
│   └── services/
│       └── api.js          # Axios + serviços da API
├── backend/
│   ├── server.js           # Entry point Express
│   ├── middleware/
│   │   ├── auth.js         # Middleware JWT
│   │   └── db.js           # Pool MySQL
│   └── routes/
│       ├── auth.js         # POST /register, /login
│       ├── movies.js       # GET /movies, /featured, /:id
│       ├── watchlist.js    # GET/POST/DELETE /watchlist
│       └── users.js        # GET/PUT /users/me
├── database/
│   └── schema.sql          # Schema + seeds MySQL
└── docs/
    └── scrum/SCRUM.md      # Documentação Scrum completa
```

---

## 📋 Metodologia Scrum

Este projeto foi planejado seguindo o framework Scrum com 4 sprints de 1-2 semanas cada. Consulte a documentação completa em [`docs/scrum/SCRUM.md`](docs/scrum/SCRUM.md).

| Sprint | Foco | Duração |
|--------|------|---------|
| Sprint 1 | Autenticação + Estrutura | 2 semanas |
| Sprint 2 | Catálogo + UI | 2 semanas |
| Sprint 3 | Busca + Minha Lista | 2 semanas |
| Sprint 4 | Polimento + Deploy | 1 semana |

---

## 📡 Endpoints da API

| Método | Rota | Auth | Descrição |
|--------|------|------|-----------|
| POST | /api/auth/register | ✗ | Cadastrar usuário |
| POST | /api/auth/login | ✗ | Login + retorna JWT |
| GET | /api/movies | ✗ | Listar filmes (aceita ?type, ?genre, ?search) |
| GET | /api/movies/featured | ✗ | Filme em destaque |
| GET | /api/movies/:id | ✗ | Detalhes de um filme |
| GET | /api/watchlist | ✓ | Minha lista |
| POST | /api/watchlist/:id | ✓ | Adicionar à lista |
| DELETE | /api/watchlist/:id | ✓ | Remover da lista |
| GET | /api/users/me | ✓ | Perfil do usuário |

---

## 👨‍💻 Desenvolvido por

Desenvolvido com React.js, Node.js e MySQL como demonstração de habilidades full-stack para portfólio.

> Projeto educacional — não afiliado à Netflix.

# 🎬 Netflix Clone - Projeto de Portfólio

Um clone funcional da Netflix desenvolvido como projeto de portfólio, demonstrando conhecimentos em **Full Stack Development** com React, Node.js e MySQL. A aplicação oferece uma experiência semelhante à Netflix com autenticação de usuários, catálogo de filmes/séries, e gerenciamento de listas pessoais.

---

## 📋 Sumário de Funcionalidades

### **1. Autenticação e Autorização**
- ✅ **Registro de Usuários** - Criação de contas com email e senha
- ✅ **Login** - Autenticação segura com JWT (JSON Web Tokens)
- ✅ **Logout** - Logout seguro com limpeza de sessão
- ✅ **Persistência de Sessão** - Manutenção de login ao recarregar página
- ✅ **Rotas Protegidas** - Apenas usuários autenticados acessam áreas restritas
- ✅ **Segurança de Senha** - Hashing com bcryptjs

### **2. Catálogo de Conteúdo**
- ✅ **Listagem de Filmes e Séries** - Browsing de todo o catálogo
- ✅ **Busca por Gêneros** - Categorias como Ação, Drama, Comédia, etc.
- ✅ **Detalhe do Conteúdo** - Página individual com informações completas
- ✅ **Conteúdo em Destaque** - Seção hero com filmes em destaque
- ✅ **Filtragem Avançada** - Por tipo (filme/série), gênero, classificação
- ✅ **Classificação Etária** - Indicação de faixa etária (L, 10, 12, 14, 16, 18)
- ✅ **Informações do Conteúdo**
  - Título e descrição
  - Ano de lançamento
  - Duração (filmes) / Temporadas (séries)
  - Rating/Nota
  - Trailer e link de vídeo
  - Thumbnail e banner

### **3. Gerenciamento de Listas Pessoais**
- ✅ **Minha Lista** - Adicionar/remover filmes personalizados
- ✅ **Visualizar Favoritos** - Página dedicada com todos os itens salvos
- ✅ **Remoção de Itens** - Gerenciamento dinâmico da lista

### **4. Histórico e Avaliações**
- ✅ **Histórico de Visualização** - Rastreamento de filmes/séries assistidas
- ✅ **Progresso de Assistência** - Registro de quanto foi assistido (0-100%)
- ✅ **Sistema de Avaliações** - Usuários podem avaliar em escala 1-5 estrelas
- ✅ **Rating Social** - Calcula a nota geral dos conteúdos

### **5. Gerenciamento de Perfil**
- ✅ **Planos de Assinatura** - Basic, Standard, Premium
- ✅ **Avatar de Usuário** - Imagem de perfil customizável
- ✅ **Informações do Usuário** - Nome, email, plano atual

### **6. Interface e UX**
- ✅ **Design Responsivo** - Funciona em desktop, tablet e mobile
- ✅ **Tema Black/Dark** - Interface no estilo Netflix
- ✅ **Navbar Funcional** - Navegação com menu principal
- ✅ **Componentes Reutilizáveis**
  - MovieCard (exibição de filme)
  - MovieRow (fileiras de conteúdo)
  - Hero Banner (destaque em home)
  - Footer (rodapé)
- ✅ **Notificações** - Toast notifications com react-toastify
- ✅ **Spinners de Carregamento** - Feedback visual durante requisições

---

## 🛠️ Stack Tecnológico

### **Frontend**
- **React 18.2** - Biblioteca UI com hooks
- **React Router v6** - Roteamento e navegação
- **Bootstrap 5** + **React Bootstrap** - Componentes UI responsivos
- **Axios** - Cliente HTTP para requisições API
- **React Icons** - Ícones vectorizados
- **React Toastify** - Notificações elegantes

### **Backend**
- **Node.js + Express** - Servidor e API REST
- **MySQL 8** - Banco de dados relacional
- **JWT** - Autenticação stateless
- **bcryptjs** - Hashing de senhas
- **CORS** - Controle de cross-origin requests
- **Express Validator** - Validação de dados

### **Database**
- MySQL 8+ com múltiplas tabelas relacionadas
- Suporte a UTF-8 para caracteres especiais

---

## 📊 Estrutura do Banco de Dados

### **Tabelas Principais**

#### **users**
- Dados de usuário (nome, email, senha hash)
- Plano de assinatura (basic/standard/premium)
- Avatar e timestamps

#### **movies**
- Catálogo de filmes e séries
- Metadados (título, descrição, duração, rating, etc.)
- URLs para banner, thumbnail, trailer e vídeo

#### **genres**
- Categorias/gêneros disponíveis
- Nomes e slugs para URL-friendly queries

#### **movie_genres**
- Relação many-to-many entre filmes e gêneros

#### **watchlist**
- Lista de desejos pessoal do usuário
- Relação user_id ↔ movie_id

#### **watch_history**
- Registro de conteúdo assistido
- Progresso de visualização

#### **ratings**
- Avaliações de usuários (1-5 estrelas)
- Uma avaliação única por usuário/filme

---

## 🗂️ Estrutura de Pastas

```
Netflix-Clone/
├── public/                    # Arquivos estáticos
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/                       # Frontend React
│   ├── components/
│   │   ├── Footer/           # Rodapé da aplicação
│   │   ├── Hero/             # Banner hero em destaque
│   │   ├── MovieCard/        # Card individual de filme
│   │   ├── MovieRow/         # Fileira de filmes
│   │   └── Navbar/           # Barra de navegação
│   ├── context/
│   │   └── AuthContext.jsx   # Context de autenticação global
│   ├── hooks/
│   │   └── useMovies.js      # Hook customizado para filmes
│   ├── pages/
│   │   ├── Home.jsx          # Página inicial (pública)
│   │   ├── Login.jsx         # Formulário de login
│   │   ├── Register.jsx      # Formulário de registro
│   │   ├── Browse.jsx        # Catálogo de conteúdo
│   │   ├── MyList.jsx        # Lista de favoritos
│   │   └── MovieDetail.jsx   # Página de detalhe do filme
│   ├── services/
│   │   └── api.js            # Configuração Axios e serviços
│   ├── App.jsx               # Componente raiz
│   ├── index.js              # Entry point
│   └── index.css             # Estilos globais
├── backend/                   # API Node.js
│   ├── middleware/
│   │   ├── auth.js           # Middleware de autenticação JWT
│   │   └── db.js             # Configuração de conexão MySQL
│   ├── routes/
│   │   ├── auth.js           # Rotas de login/register
│   │   ├── movies.js         # Rotas de filmes
│   │   ├── users.js          # Rotas de perfil de usuário
│   │   └── watchlist.js      # Rotas de lista pessoal
│   ├── server.js             # Servidor Express principal
│   └── package.json          # Dependências backend
├── database/
│   └── schema.sql            # Schema MySQL e dados iniciais
├── docs/
│   └── scrum/
│       └── SCRUM.md          # Documentação de scrum/metodologia
├── package.json              # Dependências frontend
├── README.md                 # Este arquivo
```

---

## 🚀 Funcionalidades Detalhadas por Página

### **Home `/`**
- Página de boas-vindas pública
- Hero banner com conteúdo em destaque
- Fileiras de filmes por gênero
- Acesso ao botão de "Assistir Agora" para usuários não logados

### **Login `/login`**
- Formulário com email e senha
- Autenticação contra backend
- Redirecionamento automático para Browse após sucesso
- Validação de campos

### **Register `/register`**
- Formulário de criação de conta
- Validação de email (UNIQUE)
- Confirmação de senha
- Plano padrão atribuído (basic)

### **Browse `/browse`** (Protegido)
- Catálogo completo filtrável
- Grid ou listagem de filmes
- Busca por título, gênero, tipo
- Paginação de resultados

### **Minha Lista `/my-list`** (Protegido)
- Exibição de todos os filmes salvos
- Remoção rápida de itens
- Contagem de filmes salvos

### **Detalhe do Filme `/movie/:id`** (Protegido)
- Informações completas do conteúdo
- Botões: Assistir, Adicionar à Lista, Avaliar
- Trailer e vídeo (se disponível)
- Rating geral e atualizações em tempo real

---

## 🔐 Segurança

- **JWT Tokens** - Autenticação stateless e segura
- **Senha Hash** - bcryptjs com salt
- **CORS** - Apenas domínio front-end pode acessar API
- **Rota Protegida** - Private routes verificam autenticação
- **Interceptor 401** - Redireciona para login se token expirar
- **Validação Backend** - Todos os inputs validados server-side

---

## 🎨 Design e UX

**Paleta de Cores:**
- Fundo: #141414 (cinza bem escuro, como Netflix)
- Primária: Vermelha (Netflix red)
- Texto: Branco/Cinza claro

**Tipografia:**
- Bootstrap 5 com fontes padrão responsivas

**Responsividade:**
- Mobile: < 576px
- Tablet: 576px - 992px  
- Desktop: > 992px

---

## 📝 Casos de Uso Principais

### **Usuário Novo**
1. Acessa a home (`/`)
2. Clica em "Registrar" 
3. Preenche formulário (nome, email, senha)
4. Sistema cria conta com plano "basic"
5. Redireciona para login
6. Faz login com credenciais
7. Sistema gera JWT
8. Redireciona para `/browse`

### **Usuário Autenticado - Navegar Catálogo**
1. Está em `/browse`
2. Filtra por gênero ou busca por título
3. Clica em um filme
4. Abre página de detalhe (`/movie/:id`)
5. Lê sinopse, trailer, rating
6. Decide se adiciona à lista ou assiste

### **Usuário - Adicionar à Lista**
1. Em detalhe do filme, clica "Adicionar à Minha Lista"
2. Requisição POST → `/api/watchlist/:movieId`
3. Sistema insere na tabela watchlist
4. Notificação de sucesso (toast)
5. Usuário vai para `/my-list` para confirmar

### **Usuário - Remover de Lista**
1. Em `/my-list`, clica ícone de remover (X)
2. Requisição DELETE → `/api/watchlist/:movieId`
3. Item é deletado
4. Lista é atualizada dinamicamente

### **Usuário - Avaliar Filme**
1. Em detalhe do filme, clica "Avaliar"
2. Abre modal ou componente com 5 estrelas
3. Seleciona nota (1-5)
4. Sistema registra na tabela ratings
5. Rating geral do filme é recalculado
6. Feedback visual confirma ação

---

## 🔧 Endpoints da API

### **Autenticação**
- `POST /api/auth/register` - Criar conta
- `POST /api/auth/login` - Fazer login

### **Filmes**
- `GET /api/movies` - Listar todos (com filtros, paginação)
- `GET /api/movies/featured` - Conteúdo em destaque
- `GET /api/movies/:id` - Detalhe de um filme
- `GET /api/movies/genres` - Listar gêneros

### **Minha Lista**
- `GET /api/watchlist` - Meus filmes salvos
- `POST /api/watchlist/:movieId` - Adicionar
- `DELETE /api/watchlist/:movieId` - Remover

### **Usuário**
- `GET /api/users/profile` - Dados do perfil
- `PUT /api/users/profile` - Atualizar perfil
- `POST /api/users/rate` - Avaliar filme

### **Saúde**
- `GET /api/health` - Health check do servidor

---

## 📱 Experiência do Usuário (UX Flow)

```
Home Pública 
    ↓
├─→ Login → Browse → Catálogo → Detalhe → Adicionar Lista
├─→ Register → Login → Browse → ...
└─→ Minha Lista (se autenticado)

Cada página contém:
- Navbar (Home, Browse, Minha Lista, Avatar, Logout)
- Conteúdo respectivo
- Footer (informações, créditos)
```

---

## 🎯 Objetivos do Projeto (Portfólio)

✅ Demonstrar Full Stack Development  
✅ Domínio de React e componentes reutilizáveis  
✅ API REST robusta em Node.js/Express  
✅ Banco de dados relacional (MySQL)  
✅ Autenticação segura (JWT)  
✅ Design responsivo e moderno  
✅ Boas práticas de código e arquitetura  
✅ Gerenciamento de estado com Context API  
✅ Validação e tratamento de erros  

---

## 🚀 Como Executar

### **Pré-requisitos**
- Node.js 14+
- MySQL 8+
- npm ou yarn

### **Setup do Banco de Dados**
```sql
mysql -u root -p < database/schema.sql
```

### **Frontend**
```bash
npm install
npm start
```

### **Backend**
```bash
cd backend
npm install
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`

---

## 📄 Licença

Este é um projeto de portfólio para fins educacionais.

---

## 👤 Autor

**Netflix Clone** - Projeto de Portfólio desenvolvido para demonstrar conhecimentos em Full Stack Development


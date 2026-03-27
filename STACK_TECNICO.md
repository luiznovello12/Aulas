# Stack Técnico Recomendado - Sistema de Horarios

## 1. Visão Geral

O MVP será uma aplicação web responsiva (desktop + mobile) com autenticação de dois perfis (Admin e Aluno) e operações críticas de consistência (agendamento, cancelamento, saldo).

---

## 2. Stack Recomendado (Padrão Full-Stack JavaScript/Node.js)

### Frontend - Web

**Tecnologia Recomendada: React.js + TypeScript**

- React 18.x para UI responsiva e dinâmica
- TypeScript para tipagem estática
- Vite como bundler (mais rápido que Create React App)
- Tailwind CSS para estilização rápida
- Axios para chamadas HTTP
- React Router para navegação entre telas
- Zustand ou Context API para gerenciamento de estado
- React Query (TanStack Query) para cache e sincronização de dados do backend

```
Frontend Stack:
├─ React 18.x + TypeScript
├─ Vite 4.x
├─ Tailwind CSS 3.x
├─ React Router 6.x
├─ Axios
├─ React Query (TanStack Query)
├─ Zustand (estado global)
└─ Lucide Icons (ícones)
```

**Alternativas:**
- Vue 3 (mais simples que React)
- Svelte (muito ágil e performático)

---

### Backend - API REST

**Tecnologia Recomendada: Node.js + Express.js + TypeScript**

- Node.js 18 LTS ou superior
- Express.js 4.x para servidor web
- TypeScript para tipagem
- Autenticação JWT com refresh tokens
- Middleware de validação e autenticação
- Logging centralizado

```
Backend Stack:
├─ Node.js 18+
├─ Express.js 4.x
├─ TypeScript
├─ JWT (jsonwebtoken)
├─ Bcrypt (hash de senha)
├─ Joi ou Zod (validação de dados)
├─ Dotenv (variáveis de ambiente)
├─ Cors (cross-origin requests)
├─ Morgan (logging HTTP)
├─ Helmet (segurança headers)
└─ Jest (testes unitários)
```

**Alternativas:**
- NestJS (framework opinado, mais parecido com Spring do Java)
- Fastify (mais performático que Express)

---

### Banco de Dados

**Tecnologia Recomendada: PostgreSQL ou MySQL 8.0+**

Escolha conforme sua preferência:

**Opção 1: PostgreSQL (Recomendado)**
- Mais robusto e com melhor suporte a transações
- Melhor performance em queries complexas
- JSON support nativo
- Migrações mais simples

**Opção 2: MySQL 8.0+**
- Mais popular e com hosting mais barato
- Comunidade maior
- Performance adequada para MVP

```
Database Stack:
├─ PostgreSQL 14+ OU MySQL 8.0+
├─ Prisma ORM (abstração + migrações)
├─ Docker (contêiner para DB local)
└─ DBeaver (client visual para desenvolvimento)
```

**ORM Recomendado: Prisma.js**
- Schema declarativo
- Migrações automáticas
- Type-safe queries
- Excelente DX (developer experience)

**Alternativas ORM:**
- TypeORM (mais tradicional)
- Sequelize (simples mas menos type-safe)

---

### Containerização & Deploy

**Tecnologia Recomendada: Docker + Docker Compose**

```
├─ Docker para contêineres
├─ Docker Compose para ambiente local (frontend + backend + db)
└─ GitHub Actions para CI/CD (build + testes automáticos)
```

---

### Versionamento & Repositório

**Git + GitHub**

- Repositório privado (se necessário) ou público
- Branch main para produção
- Branch develop para desenvolvimento
- Feature branches (feature/us-01-auth, etc)

---

## 3. Arquitetura do Projeto Proposta

### Backend - Estrutura de Pastas

```
backend/
├─ src/
│  ├─ controllers/
│  │  ├─ authController.ts
│  │  ├─ alunoController.ts
│  │  ├─ horarioController.ts
│  │  ├─ agendamentoController.ts
│  │  └─ dashboardController.ts
│  ├─ services/
│  │  ├─ authService.ts
│  │  ├─ alunoService.ts
│  │  ├─ agendamentoService.ts (lógica de validação)
│  │  └─ saldoService.ts
│  ├─ routes/
│  │  ├─ authRoutes.ts
│  │  ├─ adminRoutes.ts
│  │  ├─ alunoRoutes.ts
│  │  └─ index.ts
│  ├─ middleware/
│  │  ├─ authMiddleware.ts
│  │  ├─ errorHandler.ts
│  │  └─ validation.ts
│  ├─ models/
│  │  └─ (schemas Prisma em prisma/schema.prisma)
│  ├─ utils/
│  │  ├─ jwt.ts
│  │  ├─ password.ts
│  │  └─ errorMessages.ts
│  ├─ types/
│  │  └─ index.ts (tipos TypeScript compartilhados)
│  └─ index.ts (entry point)
├─ prisma/
│  ├─ schema.prisma
│  └─ migrations/
├─ tests/
│  ├─ auth.test.ts
│  ├─ agendamento.test.ts
│  └─ saldo.test.ts
├─ .env.example
├─ .env (não commitar)
├─ docker-compose.yml
├─ Dockerfile
├─ package.json
├─ tsconfig.json
└─ jest.config.js
```

### Frontend - Estrutura de Pastas

```
frontend/
├─ src/
│  ├─ components/
│  │  ├─ Auth/
│  │  │  ├─ Login.tsx
│  │  │  └─ Register.tsx
│  │  ├─ Admin/
│  │  │  ├─ CadastroAluno.tsx
│  │  │  ├─ CadastroHorario.tsx
│  │  │  ├─ Dashboard.tsx
│  │  │  └─ RealocarVaga.tsx
│  │  ├─ Aluno/
│  │  │  ├─ ListarHorarios.tsx
│  │  │  ├─ Agendar.tsx
│  │  │  ├─ MinhasAulas.tsx
│  │  │  └─ SaldoAulas.tsx
│  │  └─ Layout/
│  │     ├─ Header.tsx
│  │     ├─ Sidebar.tsx
│  │     └─ Footer.tsx
│  ├─ pages/
│  │  ├─ LoginPage.tsx
│  │  ├─ AdminDashboard.tsx
│  │  ├─ AlunoPainel.tsx
│  │  └─ NotFound.tsx
│  ├─ services/
│  │  ├─ api.ts (configuração Axios)
│  │  ├─ authService.ts (chamadas de auth)
│  │  ├─ alunoService.ts
│  │  └─ adminService.ts
│  ├─ hooks/
│  │  ├─ useAuth.ts
│  │  ├─ useHorarios.ts
│  │  └─ useAgendamento.ts
│  ├─ store/
│  │  └─ authStore.ts (Zustand)
│  ├─ types/
│  │  └─ index.ts
│  ├─ styles/
│  │  └─ globals.css
│  ├─ App.tsx
│  ├─ index.tsx
│  └─ vite-env.d.ts
├─ public/
│  └─ index.html
├─ .env.example
├─ vite.config.ts
├─ tailwind.config.js
├─ package.json
└─ tsconfig.json
```

---

## 4. Requisitos Mínimos de Desenvolvimento

**Máquina do Desenvolvedor:**
- Node.js 18+ instalado
- Docker & Docker Compose (para rodar DB local)
- VSCode com extensões recomendadas
- Git configurado

**Extensões VSCode Recomendadas:**
- ES7+ React/Redux/React-Native snippets
- Thunder Client ou REST Client (testar APIs)
- Prisma
- Docker
- GitLens

---

## 5. Fluxo de Inicialização do Projeto

### Passo 1: Setup Inicial (Escolher Stack)

Você prefere:
- [ ] Node.js + Express + React (recomendado - flexível)
- [ ] Node.js + NestJS + React (mais estruturado)
- [ ] Outra combinação? Qual?

### Passo 2: Criar Repositório

```bash
# Criar pasta do projeto
mkdir sistema-horarios
cd sistema-horarios

# Inicializar git
git init
```

### Passo 3: Backend Setup

```bash
mkdir backend
cd backend
npm init -y
npm install express cors dotenv bcrypt jsonwebtoken joi typescript ts-node @types/node
npm install --save-dev jest @types/jest
# ... adicionar Prisma mais tarde
```

### Passo 4: Frontend Setup

```bash
# Na raiz do projeto
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install
npm install axios zustand react-router-dom @tanstack/react-query lucide-react
npm install --save-dev tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Passo 5: Docker Compose para DB

Criar `docker-compose.yml` na raiz do projeto:

```yaml
version: '3.8'
services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_USER: horarios_user
      POSTGRES_PASSWORD: senha123  # MUDAR em produção
      POSTGRES_DB: horarios_db
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

```bash
# Rodar DB localmente
docker-compose up -d
```

---

## 6. Recomendações de Segurança (MVP)

1. **Senhas:** Hash com bcrypt (rounds 10+)
2. **JWT:** Secret forte (128+ chars), expiração 1h (+ refresh token 7d)
3. **HTTPS:** Obrigatório em produção (Let's Encrypt)
4. **Validação:** Validar todos os inputs no backend (Joi ou Zod)
5. **CORS:** Whitelist de domínios permitidos
6. **Rate Limiting:** Limitar requisições por IP (npm: express-rate-limit)
7. **SQL Injection:** Usar ORM (Prisma) que previne
8. **Variáveis Sensíveis:** Usar .env, nunca commitar

---

## 7. Deploy Recomendado (Fase Posterior)

**Opções gratuitas/baratas para MVP:**

**Backend:**
- Railway.app
- Render.com
- Fly.io
- Heroku (pago)

**Frontend:**
- Vercel (integração com Git automática)
- Netlify

**Banco de Dados:**
- Railway.app (tem PostgreSQL)
- Supabase (PostgreSQL gerenciado)
- Amazon RDS (mais caro)

---

## 8. Próximos Passos

1. Decidir qual stack implementar (recomendo padrão: Express + React + PostgreSQL)
2. Confirmar tecnologias acima ou propor alternativas
3. Criar repositório git
4. Montar ambiente local com Docker Compose
5. Gerar schema Prisma baseado no [MODELO_BANCO_DADOS.md](MODELO_BANCO_DADOS.md)
6. Iniciar Sprint 1 (autenticação admin)

**Quer que eu já crie o skeleton do backend com autenticação pronto?**

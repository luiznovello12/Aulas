# ⚡ Guia Rápido - Primeiros 5 Minutos

## Tl;dr - Comece Agora

```bash
# Terminal Windows (PowerShell ou CMD)
cd c:\Projetos\Aulas\backend
npm install
docker-compose up -d
npm run prisma:migrate
npm run dev
```

Pronto! Servidor rodando em `http://localhost:3001` ✅

---

## Passo a Passo Detalhado

### 1. Abrir Terminal

**Windows (PowerShell)**
```powershell
CD c:\Projetos\Aulas\backend
```

### 2. Instalar Dependências (1-2 min)

```bash
npm install
```

Isso vai baixar ~400 pacotes npm. Aguarde...

### 3. Iniciar Banco (10 seg)

```bash
docker-compose up -d
```

Docker cria container com PostgreSQL rodando em background.

Verificar:
```bash
docker ps
```

Deve mostrar `horarios_db` container.

### 4. Criar Tabelas (5 seg)

```bash
npm run prisma:migrate
```

Cria todas as 8 tabelas no banco automaticamente.

### 5. Rodar Servidor (ONLINE)

```bash
npm run dev
```

Verá:
```
╔════════════════════════════════════════╗
║  Sistema de Horários - Backend         ║
║  Rodando em http://localhost:3001     ║
╚════════════════════════════════════════╝
```

---

## Teste Rápido

### Via cURL (Windows PowerShell)

```powershell
$body = @{
    nome = "Admin Test"
    email = "admin@test.com"
    senha = "teste123"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:3001/auth/register" `
    -Method POST `
    -Headers @{"Content-Type"="application/json"} `
    -Body $body
```

Ou abra [http://localhost:3001/health](http://localhost:3001/health) no navegador.

Deve retornar: `{"status":"ok"}`

---

## Próximas Ações

### Opção A: Explorar a API
1. Abrir [API_EXAMPLES.md](backend/API_EXAMPLES.md)
2. Copiar requisição de register
3. Colar em Postman/Insomnia
4. Enviar

### Opção B: Ver dados visualmente
```bash
npm run prisma:studio
```

Abre [http://localhost:5555](http://localhost:5555) com interface visual

### Opção C: Começar a codificar
Ver `backend/src/` e adicionar novos endpoints seguindo o padrão

---

## Parar o Servidor

- **Windows/Mac/Linux**: `Ctrl + C` no terminal
- Para banco: `docker-compose down`

---

## Resetar (Se Quebrou)

```bash
docker-compose down
docker-compose up -d
rm -r node_modules
npm install
npm run prisma:migrate
npm run dev
```

---

## Estrutura de Pastas Rápida

```
backend/
├─ src/controllers/     → Endpoints HTTP
├─ src/services/        → Lógica de negócio
├─ src/routes/          → Mapeamento de rotas
├─ src/middleware/      → Autenticação + erros
├─ src/types/           → Tipos TypeScript
├─ prisma/              → Banco de dados
└─ package.json         → Dependências
```

---

## Endpoints Prontos Agora

### Sem autenticação
```
POST /auth/register    - Cadastrar admin
POST /auth/login       - Login
```

### Com JWT (Authorization: Bearer <token>)
```
POST   /admin/alunos      - Criar aluno
GET    /admin/alunos      - Listar alunos
GET    /admin/alunos/:id  - Obter um aluno
PUT    /admin/alunos/:id  - Atualizar aluno
DELETE /admin/alunos/:id  - Deletar aluno
```

---

## Documentação Disponível

| Arquivo | Para Quem |
|---------|-----------|
| README.md | Setup completo + troubleshooting |
| API_EXAMPLES.md | Exemplos de requisições |
| IMPLEMENTATION_STATUS.md | Checklist técnico |
| BACKEND_PRONTO.md | Visão geral do projeto |
| ESTRUTURA_COMPLETA.md | Pastas explicadas |
| Este arquivo | Quick start |

---

## Checklist de Sucesso

- [ ] `npm install` rodou sem erros
- [ ] `docker-compose up -d` criou container
- [ ] `npm run prisma:migrate` criou tabelas
- [ ] `npm run dev` servidor online
- [ ] GET `/health` retorna `{"status":"ok"}`
- [ ] POST `/auth/register` retorna token

Se tudo marcado ✅, está 100% funcionando!

---

## Problemas Comuns

| Problema | Solução |
|----------|---------|
| EADDRINUSE | Porta 3001 ocupada. Mude em .env: PORT=3002 |
| connection refused | Docker não está rodando. `docker-compose up -d` |
| Cannot find module | `npm install` de novo |
| Migration failed | `docker-compose down && up -d && migrate` |

---

## Próxima Sprint

Para implementar mais endpoints (US-03 a US-08):

1. Copy pattern de `alunoController.ts`
2. Criar novo controller + service
3. Adicionar rotas
4. Integrar em `src/index.ts`

Tá pronto! 🎉

# Backend - Sistema de Horários

Backend da aplicação de controle de horários de aulas.

## Pré-requisitos

- Node.js 18+
- Docker e Docker Compose (para rodar PostgreSQL)
- Git

## Setup Inicial

### 1. Instalar Dependências

```bash
npm install
```

### 2. Configurar Variáveis de Ambiente

Copie `.env.example` para `.env` e configure:

```bash
cp .env.example .env
```

Edite `.env` com suas variáveis (principalmente JWT_SECRET e DATABASE_URL).

### 3. Iniciar Banco de Dados

```bash
docker-compose up -d
```

Aguarde o containerdo PostgreSQL estar saudável.

### 4. Rodar Migrations do Prisma

```bash
npm run prisma:migrate
```

Isso vai:
- Criar as tabelas no banco
- Gerar o cliente Prisma atualizado

### 5. Iniciar o Servidor

```bash
npm run dev
```

O servidor estará rodando em `http://localhost:3001`

## Endpoints Disponíveis (MVP)

### Autenticação (Público)

**POST /auth/register** - Registrar novo admin
```json
{
  "nome": "João Admin",
  "email": "admin@example.com",
  "senha": "senha123"
}
```

**POST /auth/login** - Login de admin
```json
{
  "email": "admin@example.com",
  "senha": "senha123"
}
```

### Gerenciamento de Alunos (Protegido - Admin)

Todos os endpoints abaixo requerem header:
```
Authorization: Bearer <token_jwt>
```

**POST /admin/alunos** - Criar novo aluno
```json
{
  "nome": "Maria Aluna",
  "email": "maria@example.com",
  "contato": "11999999999",
  "idPlano": 1
}
```

**GET /admin/alunos** - Listar alunos
Query params:
- `page`: número da página (padrão 1)
- `limit`: itens por página (padrão 10)

**GET /admin/alunos/:id** - Obter aluno específico

**PUT /admin/alunos/:id** - Atualizar aluno
```json
{
  "nome": "Maria Silva",
  "email": "maria.silva@example.com",
  "ativo": true
}
```

**DELETE /admin/alunos/:id** - Deletar aluno (soft delete)

## Estrutura de Pastas

```
backend/
├─ src/
│  ├─ controllers/       # Handlers HTTP
│  ├─ services/         # Lógica de negócio
│  ├─ routes/           # Definição de rotas
│  ├─ middleware/       # Autenticação, validação, erros
│  ├─ utils/            # JWT, senha, mensagens
│  ├─ types/            # Tipos TypeScript compartilhados
│  └─ index.ts          # Entry point
├─ prisma/
│  └─ schema.prisma     # Schema do banco de dados
├─ tests/               # Testes unitários e integração
├─ package.json
├─ tsconfig.json
├─ .env.example
├─ docker-compose.yml
└─ jest.config.js
```

## Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev                # Rodar servidor com hot reload
npm run build              # Compilar TypeScript para JavaScript
npm start                  # Rodar servidor compilado

# Testes
npm test                   # Rodar testes uma vez
npm run test:watch        # Rodar testes com watch mode

# Prisma
npm run prisma:migrate    # Rodar migrations (criar/atualizar schema)
npm run prisma:generate   # Gerar cliente Prisma atualizado
npm run prisma:studio     # Abrir Prisma Studio (interface visual)

# Docker
docker-compose up -d      # Iniciar serviços
docker-compose down       # Parar serviços
docker-compose logs -f    # Ver logs
```

## Banco de Dados

### Conectar via CLI

```bash
# Inside the docker container
docker-compose exec postgres psql -U horarios_user -d horarios_db

# Or use DBeaver, pgAdmin, etc
# Connection: localhost:5432
# User: horarios_user
# Password: senha123
# Database: horarios_db
```

### Ver Schema

```bash
npm run prisma:studio
```

Abre uma interface visual em `http://localhost:5555`

## Próximos Passos

1. ✅ Setup básico com autenticação
2. ✅ CRUD de alunos
3. [ ] CRUD de horários (Fase 1)
4. [ ] Agendamento com validações (Fase 1)
5. [ ] Dashboard (Fase 1)
6. [ ] Testes automatizados
7. [ ] Deploy

## Troubleshooting

**Erro: "EADDRINUSE: address already in use :::3001"**
- Mude a PORT no .env ou mate o processo na porta 3001

**Erro: "connection refused" ao banco**
- Certifique que o docker-compose está rodando: `docker-compose ps`
- Aguarde alguns segundos para o PostgreSQL iniciar

**Erro de migrations**
- Delete a pasta `prisma/migrations` e tente novamente:
  ```bash
  npm run prisma:migrate
  ```

## Contribuindo

Siga o padrão de código TypeScript strict do projeto.

## License

ISC

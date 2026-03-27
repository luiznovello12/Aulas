# Exemplos de Requisições HTTP - Sistema de Horários

## Autenticação

### 1. Registrar novo Admin

```http
POST http://localhost:3001/auth/register
Content-Type: application/json

{
  "nome": "João Admin",
  "email": "joao@example.com",
  "senha": "senha123"
}
```

**Resposta esperada:**
```json
{
  "success": true,
  "message": "Admin registrado com sucesso",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "admin": {
      "id": 1,
      "nome": "João Admin",
      "email": "joao@example.com"
    }
  }
}
```

### 2. Login Admin

```http
POST http://localhost:3001/auth/login
Content-Type: application/json

{
  "email": "joao@example.com",
  "senha": "senha123"
}
```

**Resposta esperada:**
```json
{
  "success": true,
  "message": "Login realizado com sucesso",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "admin": {
      "id": 1,
      "nome": "João Admin",
      "email": "joao@example.com"
    }
  }
}
```

---

## Gerenciamento de Alunos

### Headers Requeridos

Todos os endpoints abaixo requerem:
```
Authorization: Bearer <token_retornado_no_login>
```

### 3. Criar Aluno

```http
POST http://localhost:3001/admin/alunos
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "nome": "Maria Silva",
  "email": "maria@example.com",
  "contato": "11999999999",
  "idPlano": 1
}
```

**Resposta esperada:**
```json
{
  "success": true,
  "message": "Aluno criado com sucesso",
  "data": {
    "id": 1,
    "nome": "Maria Silva",
    "email": "maria@example.com",
    "contato": "11999999999",
    "idPlano": 1,
    "ativo": true,
    "createdAt": "2026-03-27T10:30:00.000Z"
  }
}
```

### 4. Listar Alunos

```http
GET http://localhost:3001/admin/alunos?page=1&limit=10
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Resposta esperada:**
```json
{
  "success": true,
  "message": "Alunos listados",
  "data": {
    "data": [
      {
        "id": 1,
        "nome": "Maria Silva",
        "email": "maria@example.com",
        "contato": "11999999999",
        "idPlano": 1,
        "ativo": true,
        "createdAt": "2026-03-27T10:30:00.000Z"
      }
    ],
    "page": 1,
    "limit": 10,
    "total": 1,
    "totalPages": 1
  }
}
```

### 5. Obter Aluno Específico

```http
GET http://localhost:3001/admin/alunos/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 6. Atualizar Aluno

```http
PUT http://localhost:3001/admin/alunos/1
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "nome": "Maria Silva Santos",
  "contato": "11988888888"
}
```

### 7. Deletar Aluno (Soft Delete)

```http
DELETE http://localhost:3001/admin/alunos/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## Testando com cURL

### Registrar Admin

```bash
curl -X POST http://localhost:3001/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João Admin",
    "email": "joao@example.com",
    "senha": "senha123"
  }'
```

### Criar Aluno (usando token)

```bash
curl -X POST http://localhost:3001/admin/alunos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
  -d '{
    "nome": "Maria Silva",
    "email": "maria@example.com",
    "contato": "11999999999",
    "idPlano": 1
  }'
```

---

## Importar em Insomnia/Postman

Você pode copiar essas requisições para Insomnia ou Postman para testar facilmente.

### No Insomnia:
1. Create Collection
2. Add Requests com os exemplos acima
3. Definir variable `base_url = http://localhost:3001`
4. Definir variable `token = <token_do_login>`
5. Usar `{{base_url}}` e `Authorization: Bearer {{token}}`

---

## Status de Implementação (MVP Fase 1)

✅ Setup e estrutura
✅ Autenticação JWT (register/login)
✅ CRUD de alunos
⏳ CRUD de horários
⏳ Agendamento com validações
⏳ Cancelamento
⏳ Dashboard

---

## Próximas Implementações

Histórias de usuário que vão ser implementadas na Sprint 2:
- US-03: Cadastro de Horários
- US-04: Visualizar Horários Disponíveis
- US-05: Agendar Aula
- US-06: Cancelar Aula
- US-07: Realocar vaga

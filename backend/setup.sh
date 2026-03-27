#!/bin/bash

set -euo pipefail

echo "========================================"
echo "  Setup Backend - Sistema de Horarios"
echo "========================================"
echo ""

# Verificar Node.js
if ! command -v node >/dev/null 2>&1; then
    echo "ERRO: Node.js nao esta instalado. Instale Node.js 18+"
    exit 1
fi

echo "OK: Node.js detectado: $(node --version)"

# Verificar Docker e detectar comando compose
if ! command -v docker >/dev/null 2>&1; then
    echo "ERRO: Docker nao esta instalado."
    exit 1
fi

if docker compose version >/dev/null 2>&1; then
    COMPOSE_CMD="docker compose"
elif command -v docker-compose >/dev/null 2>&1; then
    COMPOSE_CMD="docker-compose"
else
    echo "ERRO: Compose nao encontrado (nem docker compose, nem docker-compose)."
    exit 1
fi

echo "OK: Compose detectado: $COMPOSE_CMD"

# Copiar .env
if [ ! -f .env ]; then
    echo "Criando arquivo .env..."
    cp .env.example .env
fi

# Instalar dependencias
echo ""
echo "Instalando dependencias..."
npm install

# Iniciar Docker Compose
echo ""
echo "Iniciando PostgreSQL no Docker..."
$COMPOSE_CMD up -d

# Aguardar PostgreSQL ficar healthy
echo "Aguardando PostgreSQL ficar healthy..."
for i in {1..30}; do
    STATUS=$(docker inspect --format='{{.State.Health.Status}}' horarios_db 2>/dev/null || true)
    if [ "$STATUS" = "healthy" ]; then
        echo "OK: PostgreSQL healthy"
        break
    fi

    if [ "$i" -eq 30 ]; then
        echo "ERRO: PostgreSQL nao ficou healthy a tempo."
        docker ps
        exit 1
    fi

    sleep 2
done

# Gerar Prisma Client
echo ""
echo "Gerando Prisma Client..."
npm run prisma:generate

# Rodar migrations (fallback para db push)
echo ""
echo "Aplicando schema no banco..."
if ! npm run prisma:migrate -- --name init; then
    echo "Aviso: migrate dev falhou. Tentando prisma db push..."
    npx prisma db push
fi

echo ""
echo "========================================"
echo "Setup concluido"
echo "========================================"
echo ""
echo "Para iniciar o servidor:"
echo "  npm run dev"
echo ""
echo "Proximos passos:"
echo "  1. Crie primeiro admin: POST /auth/register"
echo "  2. Faça login: POST /auth/login"
echo "  3. Teste rotas protegidas em /admin/alunos"

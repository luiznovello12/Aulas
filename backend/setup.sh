#!/bin/bash

# Script para setup inicial do projeto

echo "════════════════════════════════════════"
echo "  Setup Backend - Sistema de Horários"
echo "════════════════════════════════════════"
echo ""

# Verificar Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado. Por favor instale Node.js 18+"
    exit 1
fi

echo "✅ Node.js deteccionado: $(node --version)"

# Verificar Docker
if ! command -v docker &> /dev/null; then
    echo "⚠️  Docker não está instalado. Você precisará rodar o banco manualmente."
    echo "   docker-compose up -d"
fi

# Instalar dependências
echo ""
echo "📦 Instalando dependências..."
npm install

# Copiar .env
if [ ! -f .env ]; then
    echo "📝 Criando arquivo .env..."
    cp .env.example .env
    echo "⚠️  Edite o arquivo .env com suas configurações!"
fi

# Iniciar Docker Compose
echo ""
echo "🐳 Iniciando PostgreSQL no Docker..."
docker-compose up -d

# Aguardar PostgreSQL estar pronto
echo "⏳ Aguardando PostgreSQL estar pronto..."
sleep 10

# Rodar migrations
echo ""
echo "🗄️  Rodando migrations do Prisma..."
npm run prisma:migrate -- --name initial

# Gerar Prisma Client
echo ""
echo "🔧 Gerando Prisma Client..."
npm run prisma:generate

echo ""
echo "════════════════════════════════════════"
echo "✅ Setup concluído!"
echo "════════════════════════════════════════"
echo ""
echo "🚀 Para iniciar o servidor:"
echo "   npm run dev"
echo ""
echo "📝 Próximos passos:"
echo "   1. Edite .env conforme necessário"
echo "   2. Crie primeiro admin: POST /auth/register"
echo "   3. Comece a usar a API"
echo ""
echo "📚 Documentação: veja README.md"

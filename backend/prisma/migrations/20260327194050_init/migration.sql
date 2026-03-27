-- CreateTable
CREATE TABLE "administrador" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "senha_hash" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'ativo',
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "administrador_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "plano" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "qtd_aulas" INTEGER NOT NULL,
    "periodo_dias" INTEGER NOT NULL DEFAULT 30,
    "descricao" TEXT,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "plano_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "aluno" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "contato" TEXT,
    "id_plano" INTEGER NOT NULL,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "aluno_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "saldo" (
    "id" SERIAL NOT NULL,
    "id_aluno" INTEGER NOT NULL,
    "id_plano" INTEGER NOT NULL,
    "aulas_total" INTEGER NOT NULL,
    "aulas_usadas" INTEGER NOT NULL DEFAULT 0,
    "periodo_inicio" TIMESTAMP(3) NOT NULL,
    "periodo_fim" TIMESTAMP(3) NOT NULL,
    "data_reset" TIMESTAMP(3),
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "saldo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "horario" (
    "id" SERIAL NOT NULL,
    "data" TIMESTAMP(3) NOT NULL,
    "hora_inicio" TIMESTAMP(3) NOT NULL,
    "duracao_minutos" INTEGER NOT NULL DEFAULT 60,
    "capacidade" INTEGER NOT NULL,
    "ocupacao" INTEGER NOT NULL DEFAULT 0,
    "vagas_restantes" INTEGER NOT NULL DEFAULT 0,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "id_criado_por" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "horario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "agendamento" (
    "id" SERIAL NOT NULL,
    "id_aluno" INTEGER NOT NULL,
    "id_horario" INTEGER NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'agendado',
    "id_criado_por" INTEGER NOT NULL,
    "tipo_criador" TEXT NOT NULL DEFAULT 'aluno',
    "observacoes" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "agendamento_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cancelamento" (
    "id" SERIAL NOT NULL,
    "id_agendamento" INTEGER NOT NULL,
    "id_aluno" INTEGER NOT NULL,
    "motivo" TEXT,
    "cancelado_por" INTEGER NOT NULL,
    "tipo_cancelador" TEXT NOT NULL DEFAULT 'aluno',
    "aula_desconta" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "cancelamento_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "administrador_email_key" ON "administrador"("email");

-- CreateIndex
CREATE UNIQUE INDEX "aluno_email_key" ON "aluno"("email");

-- CreateIndex
CREATE INDEX "aluno_id_plano_idx" ON "aluno"("id_plano");

-- CreateIndex
CREATE INDEX "saldo_id_aluno_idx" ON "saldo"("id_aluno");

-- CreateIndex
CREATE UNIQUE INDEX "saldo_id_aluno_periodo_inicio_key" ON "saldo"("id_aluno", "periodo_inicio");

-- CreateIndex
CREATE INDEX "horario_data_idx" ON "horario"("data");

-- CreateIndex
CREATE INDEX "horario_vagas_restantes_idx" ON "horario"("vagas_restantes");

-- CreateIndex
CREATE UNIQUE INDEX "horario_data_hora_inicio_key" ON "horario"("data", "hora_inicio");

-- CreateIndex
CREATE INDEX "agendamento_status_idx" ON "agendamento"("status");

-- CreateIndex
CREATE INDEX "agendamento_id_aluno_idx" ON "agendamento"("id_aluno");

-- CreateIndex
CREATE INDEX "agendamento_id_horario_idx" ON "agendamento"("id_horario");

-- CreateIndex
CREATE UNIQUE INDEX "agendamento_id_aluno_id_horario_key" ON "agendamento"("id_aluno", "id_horario");

-- CreateIndex
CREATE INDEX "cancelamento_id_aluno_idx" ON "cancelamento"("id_aluno");

-- CreateIndex
CREATE INDEX "cancelamento_created_at_idx" ON "cancelamento"("created_at");

-- AddForeignKey
ALTER TABLE "aluno" ADD CONSTRAINT "aluno_id_plano_fkey" FOREIGN KEY ("id_plano") REFERENCES "plano"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "saldo" ADD CONSTRAINT "saldo_id_aluno_fkey" FOREIGN KEY ("id_aluno") REFERENCES "aluno"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "saldo" ADD CONSTRAINT "saldo_id_plano_fkey" FOREIGN KEY ("id_plano") REFERENCES "plano"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "horario" ADD CONSTRAINT "horario_id_criado_por_fkey" FOREIGN KEY ("id_criado_por") REFERENCES "administrador"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "agendamento" ADD CONSTRAINT "agendamento_id_aluno_fkey" FOREIGN KEY ("id_aluno") REFERENCES "aluno"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "agendamento" ADD CONSTRAINT "agendamento_id_horario_fkey" FOREIGN KEY ("id_horario") REFERENCES "horario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "agendamento" ADD CONSTRAINT "agendamento_id_criado_por_fkey" FOREIGN KEY ("id_criado_por") REFERENCES "administrador"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cancelamento" ADD CONSTRAINT "cancelamento_id_agendamento_fkey" FOREIGN KEY ("id_agendamento") REFERENCES "agendamento"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cancelamento" ADD CONSTRAINT "cancelamento_id_aluno_fkey" FOREIGN KEY ("id_aluno") REFERENCES "aluno"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cancelamento" ADD CONSTRAINT "cancelamento_cancelado_por_fkey" FOREIGN KEY ("cancelado_por") REFERENCES "administrador"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

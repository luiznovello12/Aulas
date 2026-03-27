-- Script SQL para popular dados iniciais no banco
-- Executar após as migrations do Prisma

-- Criar planos padrão
INSERT INTO plano (nome, qtd_aulas, periodo_dias, descricao, ativo, created_at) VALUES
('Básico', 4, 30, 'Plano com 4 aulas por mês', true, NOW()),
('Intermediário', 8, 30, 'Plano com 8 aulas por mês', true, NOW()),
('Premium', 12, 30, 'Plano com 12 aulas por mês', true, NOW()),
('Essencial', 2, 30, 'Plano com 2 aulas por mês', true, NOW());

-- Para criar primeiro admin, use:
-- POST /auth/register com:
-- {
--   "nome": "Admin Master",
--   "email": "admin@horarios.com",
--   "senha": "senha123"
-- }

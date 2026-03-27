import { Router, Request, Response, NextFunction } from 'express';
import { AlunoController } from '../controllers/alunoController';
import { adminOnlyMiddleware } from '../middleware/authMiddleware';

const router = Router();
const alunoController = new AlunoController();

// Todas as rotas de aluno requerem admin autenticado
router.use(adminOnlyMiddleware);

// POST /admin/alunos - Criar novo aluno
router.post(
  '/',
  (req: Request, res: Response, next: NextFunction) =>
    alunoController.criar(req, res, next)
);

// GET /admin/alunos - Listar alunos
router.get(
  '/',
  (req: Request, res: Response, next: NextFunction) =>
    alunoController.listar(req, res, next)
);

// GET /admin/alunos/:id - Obter aluno específico
router.get(
  '/:id',
  (req: Request, res: Response, next: NextFunction) =>
    alunoController.obterPorId(req, res, next)
);

// PUT /admin/alunos/:id - Atualizar aluno
router.put(
  '/:id',
  (req: Request, res: Response, next: NextFunction) =>
    alunoController.atualizar(req, res, next)
);

// DELETE /admin/alunos/:id - Deletar aluno
router.delete(
  '/:id',
  (req: Request, res: Response, next: NextFunction) =>
    alunoController.deletar(req, res, next)
);

export default router;

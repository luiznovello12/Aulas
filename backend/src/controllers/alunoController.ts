import { Request, Response, NextFunction } from 'express';
import { AlunoService } from '../services/alunoService';
import Joi from 'joi';
import { success, error } from '../utils/errorMessages';

const alunoService = new AlunoService();

const createSchema = Joi.object({
  nome: Joi.string().required(),
  email: Joi.string().email().required(),
  contato: Joi.string().optional(),
  idPlano: Joi.number().integer().required(),
});

const updateSchema = Joi.object({
  nome: Joi.string().optional(),
  email: Joi.string().email().optional(),
  contato: Joi.string().optional(),
  idPlano: Joi.number().integer().optional(),
  ativo: Joi.boolean().optional(),
});

export class AlunoController {
  async criar(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const { error: validationError } = createSchema.validate(req.body);
      if (validationError) {
        res.status(400).json(error('Dados inválidos'));
        return;
      }

      const adminId = req.admin?.id || 0;
      const result = await alunoService.criar(req.body, adminId);
      res.status(201).json(success('Aluno criado com sucesso', result));
    } catch (err) {
      next(err);
    }
  }

  async listar(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;

      const result = await alunoService.listar(page, limit);
      res.status(200).json(success('Alunos listados', result));
    } catch (err) {
      next(err);
    }
  }

  async obterPorId(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const { id } = req.params;
      const result = await alunoService.obterPorId(Number(id));
      res.status(200).json(success('Aluno encontrado', result));
    } catch (err) {
      next(err);
    }
  }

  async atualizar(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const { error: validationError } = updateSchema.validate(req.body);
      if (validationError) {
        res.status(400).json(error('Dados inválidos'));
        return;
      }

      const { id } = req.params;
      const result = await alunoService.atualizar(Number(id), req.body);
      res.status(200).json(success('Aluno atualizado com sucesso', result));
    } catch (err) {
      next(err);
    }
  }

  async deletar(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const { id } = req.params;
      await alunoService.deletar(Number(id));
      res.status(200).json(success('Aluno deletado com sucesso'));
    } catch (err) {
      next(err);
    }
  }
}

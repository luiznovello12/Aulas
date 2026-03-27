import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/authService';
import Joi from 'joi';
import { success, error } from '../utils/errorMessages';

const authService = new AuthService();

const registerSchema = Joi.object({
  nome: Joi.string().required(),
  email: Joi.string().email().required(),
  senha: Joi.string().min(6).required(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  senha: Joi.string().required(),
});

export class AuthController {
  async register(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const { error: validationError } = registerSchema.validate(req.body);
      if (validationError) {
        res.status(400).json(error('Dados inválidos'));
        return;
      }

      const result = await authService.registerAdmin(req.body);
      res.status(201).json(success('Admin registrado com sucesso', result));
    } catch (err) {
      next(err);
    }
  }

  async login(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const { error: validationError } = loginSchema.validate(req.body);
      if (validationError) {
        res.status(400).json(error('Email ou senha inválidos'));
        return;
      }

      const result = await authService.loginAdmin(req.body);
      res.status(200).json(success('Login realizado com sucesso', result));
    } catch (err) {
      next(err);
    }
  }
}

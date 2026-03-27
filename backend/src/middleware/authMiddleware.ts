import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';
import { AppError } from '../types';

declare global {
  namespace Express {
    interface Request {
      admin?: {
        id: number;
        email: string;
        tipo: 'admin' | 'aluno';
      };
    }
  }
}

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      throw new AppError('Token não fornecido', 401);
    }

    const payload = verifyToken(token);
    req.admin = payload;
    next();
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Erro de autenticação';
    res.status(401).json({ success: false, message });
  }
};

export const adminOnlyMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  if (req.admin?.tipo !== 'admin') {
    res.status(403).json({ success: false, message: 'Apenas administradores podem acessar' });
    return;
  }
  next();
};

import { Request, Response, NextFunction } from 'express';
import { AppError } from '../types';
import Joi from 'joi';

export const validateRequest = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const { error, value } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      const errors: Record<string, string> = {};
      error.details.forEach((detail) => {
        if (detail.path[0]) {
          errors[String(detail.path[0])] = detail.message;
        }
      });

      throw new AppError('Validação de dados falhou', 400, errors);
    }

    req.body = value;
    next();
  };
};
